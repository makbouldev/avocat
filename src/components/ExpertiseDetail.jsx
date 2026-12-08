import { ArrowLeft, MessageCircle } from 'lucide-react'
import { contactFormHref, expertiseIndex } from '../pages'
import ExpertiseIcon from './ExpertiseIcon'
import { Action, AppointmentAction } from './Primitives'

export default function ExpertiseDetail({ expertise }) {
  const { icon, title, detail, topics } = expertise

  return (
    <>
      <section className="expertise-detail-hero" aria-labelledby="expertise-detail-title">
        <div className="shell">
          <a className="expertise-back" href={expertiseIndex.href}>
            <ArrowLeft aria-hidden="true" size={17} /> Toutes les expertises
          </a>
          <div className="expertise-detail-copy">
            <ExpertiseIcon name={icon} className="expertise-detail-icon" strokeWidth={1.35} />
            <h1 id="expertise-detail-title">{title}</h1>
            <p>{detail}</p>
            <div className="contact-actions expertise-detail-actions">
              <AppointmentAction />
              <Action href={contactFormHref(title)}>
                <MessageCircle aria-hidden="true" />Contacter le cabinet
              </Action>
            </div>
          </div>
        </div>
      </section>
      <section className="expertise-detail-body" aria-labelledby="expertise-detail-topics">
        <div className="shell expertise-detail-grid">
          <h2 id="expertise-detail-topics">Comment le cabinet vous accompagne</h2>
          <ul className="expertise-topics">
            {topics.map((topic) => (
              <li key={topic.title}>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
