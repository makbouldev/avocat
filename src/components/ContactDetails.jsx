import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { cabinet } from '../contactConfig'

const details = [
  { label: 'Adresse', icon: MapPin, value: cabinet.address || cabinet.location },
  { label: 'Téléphone', icon: Phone, value: cabinet.phone, href: cabinet.phoneLink },
  { label: 'Adresse email', icon: Mail, value: cabinet.email, href: cabinet.emailLink },
  { label: 'Horaires', icon: Clock3, value: cabinet.hours },
  { label: 'WhatsApp', icon: MessageCircle, value: 'Écrire sur WhatsApp', href: cabinet.whatsappLink },
]

export default function ContactDetails({ compact = false }) {
  const visible = details.filter(({ label, value, href }) =>
    label === 'WhatsApp' ? Boolean(href) : !compact || Boolean(value),
  )

  return (
    <dl className={compact ? 'contact-details contact-details-compact' : 'contact-details'}>
      {visible.map(({ label, icon: Icon, value, href }) => (
        <div key={label}>
          <dt><Icon aria-hidden="true" strokeWidth={1.55} /><span>{label}</span></dt>
          <dd>{href ? <a href={href}>{value}</a> : value || 'À confirmer'}</dd>
        </div>
      ))}
    </dl>
  )
}
