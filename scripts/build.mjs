import { access, mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { build, loadEnv } from 'vite'
import { publicPages } from '../src/pages.js'

const { values } = parseArgs({
  options: {
    outDir: { type: 'string', default: 'dist' },
    mode: { type: 'string', default: 'production' },
    configLoader: { type: 'string', default: 'native' },
  },
})

const root = process.cwd()
const outDir = resolve(root, values.outDir)
const env = loadEnv(values.mode, root, '')
const buildOptions = { root, mode: values.mode, configLoader: values.configLoader }
const escapeMarkup = (value) => value.replace(/[&"<>]/g, (character) => ({
  '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;',
}[character]))

function getCanonical(value) {
  if (!value) return null

  const url = new URL(value)
  if (
    url.protocol !== 'https:' || !url.hostname.includes('.') ||
    url.pathname !== '/' || url.search || url.hash || url.username || url.password
  ) {
    throw new Error('SITE_URL doit être l’adresse HTTPS officielle de la page d’accueil, sans chemin ni paramètres.')
  }
  return url
}

const vercelProductionDomain = env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
const canonical = getCanonical(env.SITE_URL?.trim() || (vercelProductionDomain && 'https://' + vercelProductionDomain))

async function renderMetadata(cabinet, page) {
  const metadata = []

  if (canonical) {
    const customImage = env.SITE_OG_IMAGE?.trim()
    const imagePath = customImage || '/images/bureau-juridique.webp'
    const image = new URL(imagePath, canonical)
    if (!/^\/[\w./-]+\.(?:webp|avif|png|jpe?g)$/i.test(imagePath) || image.origin !== canonical.origin) {
      throw new Error('SITE_OG_IMAGE doit désigner une image locale dans public/, par exemple /images/bureau-juridique.webp.')
    }
    await access(join(outDir, image.pathname.slice(1)))

    const address = escapeMarkup(new URL(page.href, canonical).href)
    const imageAlt = env.SITE_OG_IMAGE_ALT?.trim() || (customImage ? '' : 'Balance de justice et ouvrages juridiques dans un bureau')
    metadata.push(
      '<link rel="canonical" href="' + address + '">',
      '<meta property="og:url" content="' + address + '">',
      '<meta property="og:image" content="' + escapeMarkup(image.href) + '">',
    )
    if (imageAlt) metadata.push('<meta property="og:image:alt" content="' + escapeMarkup(imageAlt) + '">')
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Cabinet El Amrani',
    description: 'Cabinet d’avocat à Casablanca au service des particuliers et des entreprises.',
    ...(canonical && { '@id': new URL('#cabinet', canonical).href, url: canonical.href }),
    address: {
      '@type': 'PostalAddress',
      addressLocality: cabinet.city,
      addressCountry: cabinet.countryCode,
      ...(cabinet.address && { streetAddress: cabinet.address }),
    },
    ...(cabinet.phoneLink && { telephone: cabinet.phone }),
    ...(cabinet.emailLink && { email: cabinet.email }),
  }

  const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c')
  metadata.push('<script type="application/ld+json">' + json + '</script>')
  return metadata.join('\n    ')
}

await build({ ...buildOptions, build: { outDir } })
const cache = join(root, 'node_modules', '.cache')
await mkdir(cache, { recursive: true })
const verifiedCache = await realpath(cache)
const ssrDir = await mkdtemp(join(verifiedCache, 'avocat-ssr-'))

try {
  await build({
    ...buildOptions,
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: ssrDir,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
    },
  })

  const { render, cabinet } = await import(pathToFileURL(join(ssrDir, 'entry-server.mjs')).href)
  const fontPreloads = (await readdir(join(outDir, 'assets')))
    .filter((file) => /^(?:jost-latin-wght-normal|marcellus-latin-400-normal)-.*\.woff2$/.test(file))
    .map((file) => '<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/' + file + '">')
  const template = await readFile(join(outDir, 'index.html'), 'utf8')
  if (!template.includes('<!-- seo-head -->') || !template.includes('<div id="root"></div>')) {
    throw new Error('Le gabarit index.html doit contenir les points d’insertion du pré-rendu.')
  }

  for (const page of publicPages) {
    const directory = join(outDir, page.href.slice(1))
    const htmlPath = join(directory, 'index.html')
    const markup = render(page)
    const imagePreloads = markup.match(/^(?:<link rel="preload"[^>]*>)+/)?.[0] || ''
    const metadata = await renderMetadata(cabinet, page)
    const title = escapeMarkup(page.title)
    const description = escapeMarkup(page.description)
    const html = template
      .replace(/<title>[^<]*<\/title>/, () => '<title>' + title + '</title>')
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/, (_, start) => start + description)
      .replace(/(<meta property="og:description" content=")[^"]*/, (_, start) => start + description)
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + title)
      .replace('<!-- seo-head -->', () => [imagePreloads, ...fontPreloads, metadata].filter(Boolean).join('\n    '))
      .replace('<div id="root"></div>', () => '<div id="root" data-page="' + page.id + '">' + markup.slice(imagePreloads.length) + '</div>')
    await mkdir(directory, { recursive: true })
    await writeFile(htmlPath, html)
    console.log(page.href + ' pré-rendu dans ' + relative(root, htmlPath))
  }

  const sitemap = canonical ? new URL('/sitemap.xml', canonical).href : ''
  await writeFile(join(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (sitemap ? '\nSitemap: ' + sitemap + '\n' : ''))
  if (canonical) {
    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      publicPages.map(({ href }) => '  <url><loc>' + escapeMarkup(new URL(href, canonical).href) + '</loc></url>').join('\n') + '\n</urlset>\n'
    await writeFile(join(outDir, 'sitemap.xml'), xml)
  } else {
    await rm(join(outDir, 'sitemap.xml'), { force: true })
    console.log('SITE_URL absent : URL canonique et sitemap de production en attente.')
  }

} finally {
  const entry = relative(verifiedCache, ssrDir)
  if (/^avocat-ssr-[a-z\d]+$/i.test(entry)) {
    await rm(ssrDir, { recursive: true, force: true })
  }
}
