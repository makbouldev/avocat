import { Phone } from 'lucide-react'
import { callBand } from '../content'
import { Action } from './Primitives'

export default function CallBand() {
  const { label, title, description, phone, phoneLink, callLabel } = callBand

  return (
    <section className="call-band" aria-labelledby="call-band-title">
      <div className="shell call-band-inner">
        <div className="call-band-copy">
          <p className="call-band-label">{label}</p>
          <h2 id="call-band-title">{title}</h2>
          <p className="call-band-description">{description}</p>
        </div>
        <div className="call-band-actions">
          {phoneLink && (
            <a className="call-band-number" href={phoneLink}>
              <Phone aria-hidden="true" strokeWidth={1.6} />
              <span>{phone}</span>
            </a>
          )}
          <Action variant="gold" href={phoneLink || undefined}>
            <Phone aria-hidden="true" />{callLabel}
          </Action>
        </div>
      </div>
    </section>
  )
}
