import { whyChooseSection } from '../content'
import { Eyebrow } from './Primitives'

export default function WhyChooseSection() {
  const { label, title, description, reasons } = whyChooseSection

  return (
    <section className="why-section" aria-labelledby="why-title">
      <div className="shell">
        <div className="section-head">
          <Eyebrow>{label}</Eyebrow>
          <h2 id="why-title">{title}</h2>
          <p className="section-lead">{description}</p>
        </div>
        <ul className="why-grid">
          {reasons.map(({ icon: Icon, title, body }) => (
            <li key={title} className="why-card">
              <span className="why-icon"><Icon strokeWidth={1.4} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
