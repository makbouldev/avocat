import { MessageCircle, Phone } from 'lucide-react'
import { cabinet } from '../contactConfig'
import { Action, AppointmentAction } from './Primitives'

export default function FloatingContactActions({ onAppointment }) {
  return (
    <>
      <aside className="mobile-contact-bar" aria-label="Accès rapide au cabinet">
        <div className="shell mobile-contact-inner">
          {cabinet.phoneLink
            ? <Action href={cabinet.phoneLink}><Phone aria-hidden="true" />Appeler</Action>
            : <button type="button" className="action action-outline" disabled aria-label="Appeler, numéro indisponible"><Phone aria-hidden="true" />Appeler</button>}
          <AppointmentAction onClick={onAppointment} />
        </div>
      </aside>
      {cabinet.whatsappLink && (
        <a className="desktop-whatsapp" href={cabinet.whatsappLink} aria-label="Contacter le cabinet sur WhatsApp" title="WhatsApp">
          <MessageCircle aria-hidden="true" strokeWidth={1.65} />
        </a>
      )}
    </>
  )
}
