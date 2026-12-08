import { ArrowRight } from 'lucide-react'
import { expertiseSection } from '../content'
import { expertises } from '../expertises'
import ExpertiseIcon from './ExpertiseIcon'
import { Eyebrow } from './Primitives'

export default function ExpertiseSection({ isPage }) {
  const Heading = isPage ? 'h1' : 'h2'
  const CardHeading = isPage ? 'h2' : 'h3'

  return (
    <section className="expertise-section" id="expertises" tabIndex={-1} aria-labelledby="expertise-title">
      <div className="shell">
        <Eyebrow>{expertiseSection.label}</Eyebrow>
        <Heading id="expertise-title">{expertiseSection.title}</Heading>
        <ul className="expertise-grid">
          {expertises.map(({ slug, title, icon, href, description }) => (
            <li key={slug}>
              <article className="expertise-card">
                <ExpertiseIcon name={icon} className="expertise-icon" />
                <CardHeading className="expertise-title">
                  <a href={href} aria-describedby={'description-' + slug}>{title}</a>
                </CardHeading>
                <p className="expertise-description" id={'description-' + slug}>{description}</p>
                <ArrowRight className="expertise-arrow" aria-hidden="true" strokeWidth={1.5} />
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
