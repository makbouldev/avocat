import { processSection } from '../content'
import { Eyebrow } from './Primitives'

export default function ProcessSection() {
  const { label, title, description, steps } = processSection

  return (
    <section className="process-section" aria-labelledby="process-title">
      <div className="shell">
        <div className="section-head">
          <Eyebrow>{label}</Eyebrow>
          <h2 id="process-title">{title}</h2>
          <p className="section-lead">{description}</p>
        </div>
        <ol className="process-grid">
          {steps.map(({ icon: Icon, title, body }, index) => (
            <li key={title} className="process-step">
              <span className="process-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className="process-icon"><Icon strokeWidth={1.4} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
