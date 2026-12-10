import { ContactActions, Eyebrow } from './Primitives'

const suppliedPortrait = Object.values(import.meta.glob(
  '/public/images/avocat{,e}.{jpg,jpeg,png,webp,avif}',
  { eager: true, query: '?url', import: 'default' },
))[0]

export default function Hero({ onCall }) {
  return (
    <section className="hero" id="accueil" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-visual">
        <img
          className={suppliedPortrait ? undefined : 'hero-image-wide'}
          src={suppliedPortrait || '/images/bureau-juridique.webp'}
          alt={suppliedPortrait
            ? 'Portrait de Maître Sanae, avocate à Casablanca'
            : 'Bureau d’avocate : balance de justice et ouvrages juridiques'}
          width={suppliedPortrait ? 1024 : 1536}
          height={suppliedPortrait ? 1024 : 684}
          fetchPriority="high"
        />
      </div>
      <div className="shell hero-content">
        <div className="hero-copy">
          <Eyebrow align="hero">Cabinet d’avocate à Casablanca</Eyebrow>
          <h1 id="hero-title">
            Votre partenaire<br className="hero-line-break" /> juridique <span>de confiance</span>
          </h1>
          <p className="hero-description">Un accompagnement juridique sur mesure, rigoureux et confidentiel, au service des particuliers et des entreprises.</p>
          <ContactActions onCall={onCall} />
        </div>
      </div>
    </section>
  )
}
