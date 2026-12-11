import { useEffect, useRef } from 'react'
import { CalendarDays, Phone, X } from 'lucide-react'
import { cabinet } from '../contactConfig'
import { appointmentTopic, contactFormHref } from '../pages'

export function Action({ children, href, onClick, variant = 'outline', className = '' }) {
  const classes = ['action', 'action-' + variant, className].filter(Boolean).join(' ')
  if (href) return <a className={classes} href={href} onClick={onClick}>{children}</a>
  return <button className={classes} type={onClick ? 'button' : 'submit'} onClick={onClick}>{children}</button>
}

export function AppointmentAction({ onClick, className }) {
  return (
    <Action href={contactFormHref(appointmentTopic)} variant="gold" className={className} onClick={onClick}>
      <CalendarDays aria-hidden="true" />Prendre rendez-vous
    </Action>
  )
}

export function ContactActions({ onCall }) {
  return (
    <div className="contact-actions">
      <AppointmentAction />
      <Action href={cabinet.phoneLink || undefined} onClick={cabinet.phoneLink ? undefined : onCall}>
        <Phone aria-hidden="true" />{cabinet.phoneLink ? 'Appeler le ' + cabinet.phone : 'Appeler maintenant'}
      </Action>
    </div>
  )
}

export function Eyebrow({ children, align = 'center' }) {
  return <p className={'eyebrow eyebrow-' + align}>{children}</p>
}

export function InfoDialog({ panel, onClose, onContact }) {
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    if (panel && !element.open) element.showModal()
    if (!panel && element.open) element.close()
  }, [panel])

  return (
    <dialog className="info-dialog" ref={dialog} aria-labelledby="dialog-title" onClose={onClose} onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      {panel && (
        <div className="dialog-content">
          <button className="dialog-close" type="button" aria-label="Fermer" onClick={onClose}><X aria-hidden="true" /></button>
          <h2 id="dialog-title">{panel.title}</h2>
          <p>{panel.body}</p>
          {panel.contact && <Action variant="gold" href={contactFormHref(panel.subject)} onClick={(event) => onContact(event, panel.subject)}>Contacter le cabinet</Action>}
        </div>
      )}
    </dialog>
  )
}
