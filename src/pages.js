import { expertises } from './expertises.js'

export const pages = [
  {
    id: 'home',
    label: 'Accueil',
    href: '/',
    title: 'Cabinet El Amrani | Avocat à Casablanca',
    description: 'Cabinet El Amrani à Casablanca. Conseil juridique et accompagnement en droit des affaires, immobilier, famille, travail et contentieux.',
  },
  {
    id: 'cabinet',
    label: 'Le cabinet',
    href: '/le-cabinet/',
    title: 'Le cabinet | Cabinet El Amrani à Casablanca',
    description: 'Découvrez le Cabinet El Amrani à Casablanca, son approche du conseil juridique et ses engagements envers les particuliers et les entreprises.',
  },
  {
    id: 'expertises',
    label: 'Expertises',
    href: '/expertises/',
    title: 'Expertises juridiques | Cabinet El Amrani à Casablanca',
    description: 'Découvrez les domaines d’intervention du Cabinet El Amrani à Casablanca en droit des affaires, immobilier, famille, travail, contentieux et conseil juridique.',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '/contact/',
    title: 'Contact et rendez-vous | Cabinet El Amrani à Casablanca',
    description: 'Consultez les coordonnées du Cabinet El Amrani à Casablanca et accédez au formulaire de contact pour préparer votre demande de rendez-vous.',
  },
]

export const expertiseIndex = pages.find((page) => page.id === 'expertises')
export const publicPages = [
  ...pages,
  ...expertises.map((expertise) => ({
    id: expertise.slug,
    href: expertise.href,
    parent: expertiseIndex.href,
    title: expertise.title + ' à Casablanca | Cabinet El Amrani',
    description: expertise.detail,
    expertise,
  })),
]

export const contactPage = pages.find((page) => page.id === 'contact')
export const appointmentTopic = 'Prise de rendez-vous'

export function getPage(path) {
  const pathname = path.replace(/\/index\.html$/, '/')
  const href = pathname.endsWith('/') ? pathname : pathname + '/'
  return publicPages.find((page) => page.href === href) || pages[0]
}

export function contactFormHref(subject) {
  const query = subject ? '?motif=' + encodeURIComponent(subject) : ''
  return contactPage.href + query + '#contact-form-title'
}
