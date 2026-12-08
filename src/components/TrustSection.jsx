import { MessageCircle } from 'lucide-react'
import { trustSection } from '../content'
import { contactPage } from '../pages'
import { Action, AppointmentAction } from './Primitives'

export default function TrustSection() {
  const { commitments, title, description, contactLabel } = trustSection

  return (
    <section className="trust-section" aria-labelledby="trust-title">
      <div className="shell">
        <ul className="trust-commitments">
          {commitments.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon strokeWidth={1.45} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <div className="trust-conversion">
          <div className="trust-copy">
            <h2 id="trust-title">{title}</h2>
            <p>{description}</p>
          </div>
          <div className="contact-actions trust-actions">
            <AppointmentAction />
            <Action href={contactPage.href}>
              <MessageCircle aria-hidden="true" />{contactLabel}
            </Action>
          </div>
        </div>
      </div>
    </section>
  )
}
