import { ArrowRight } from 'lucide-react'
import { cabinetSection } from '../content'
import { Eyebrow } from './Primitives'

export default function CabinetSection({ isPage, onDiscover }) {
  const Heading = isPage ? 'h1' : 'h2'
  const { label, title, description, image, values, action } = cabinetSection

  return (
    <section className="about-section" id="a-propos" tabIndex={-1} aria-labelledby="about-title">
      <div className="shell about-grid">
        <img className="office-image" src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" fetchPriority="low" />
        <div className="about-copy">
          <Eyebrow align="left">{label}</Eyebrow>
          <Heading id="about-title">{title}</Heading>
          <p className="about-description">{description}</p>
          <ul className="values">
            {values.map(({ icon: Icon, title }) => (
              <li key={title}>
                <Icon strokeWidth={1.45} aria-hidden="true" />
                <span>{title}</span>
              </li>
            ))}
          </ul>
          <button className="action action-outline cabinet-action" type="button" aria-haspopup="dialog" onClick={onDiscover}>
            {action}<ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
