import { Plus } from 'lucide-react'
import { faqSection } from '../content'
import { Eyebrow } from './Primitives'

export default function FaqSection() {
  const { label, title, description, items } = faqSection

  return (
    <section className="faq-section" id="faq" tabIndex={-1} aria-labelledby="faq-title">
      <div className="shell">
        <div className="section-head">
          <Eyebrow>{label}</Eyebrow>
          <h2 id="faq-title">{title}</h2>
          <p className="section-lead">{description}</p>
        </div>
        <div className="faq-list">
          {items.map(({ q, a }) => (
            <details key={q} className="faq-item" name="faq">
              <summary>
                <span>{q}</span>
                <Plus className="faq-marker" aria-hidden="true" strokeWidth={1.6} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
