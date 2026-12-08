import { useRef, useState } from 'react'
import { ChevronDown, Send } from 'lucide-react'
import { cabinet } from '../contactConfig'
import { expertises } from '../expertises'
import { appointmentTopic } from '../pages'
import ContactDetails from './ContactDetails'
import { Eyebrow } from './Primitives'

export const contactTopics = [appointmentTopic, ...expertises.map(({ title }) => title), 'Autre demande']

export default function Contact({ isPage, subject, setSubject, onPrivacy }) {
  const Heading = isPage ? 'h1' : 'h2'
  const FormHeading = isPage ? 'h2' : 'h3'
  const [status, setStatus] = useState('idle')
  const sending = useRef(false)
  const endpoint = cabinet.contactEndpoint

  async function sendMessage(event) {
    event.preventDefault()
    if (!endpoint || sending.current) return

    const form = event.currentTarget
    const data = new FormData(form)
    const name = data.get('name').trim()
    const phone = data.get('phone').trim()
    const message = data.get('message').trim()
    const checks = [
      ['name', Boolean(name), 'Indiquez votre nom complet.'],
      ['phone', /^\+?[\d\s().-]+$/.test(phone) && /^\d{6,15}$/.test(phone.replace(/\D/g, '')), 'Indiquez un numéro de téléphone valide.'],
      ['message', Boolean(message), 'Indiquez votre message.'],
    ]
    for (const [field, valid, error] of checks) {
      form.elements[field].setCustomValidity(valid ? '' : error)
    }
    if (!form.reportValidity() || data.get('consent') !== 'on') return

    sending.current = true
    setStatus('sending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email: data.get('email').trim(),
          subject: data.get('subject'),
          message,
          consent: true,
        }),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || (await response.json())?.accepted !== true) {
        setStatus('error')
        return
      }

      form.reset()
      setSubject('')
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  return (
    <section className="contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact-decoration" aria-hidden="true">
        <img src="/images/casablanca.webp" alt="" width="710" height="342" loading="lazy" decoding="async" fetchPriority="low" />
      </div>
      <div className="shell contact-grid">
        <div className="contact-copy">
          <Eyebrow align="start">Contact</Eyebrow>
          <Heading id="contact-title">Écrivez au cabinet</Heading>
          <ContactDetails />
        </div>
        <form
          className="contact-form"
          aria-labelledby="contact-form-title"
          aria-describedby={endpoint ? undefined : 'contact-pending'}
          onSubmit={sendMessage}
          onChange={(event) => {
            event.target.setCustomValidity?.('')
            if (status === 'error' || status === 'success') setStatus('idle')
          }}
        >
          <FormHeading id="contact-form-title" tabIndex={-1}>Votre demande</FormHeading>
          {!endpoint && <p className="contact-pending" id="contact-pending">L’envoi en ligne est en attente de configuration. Les informations saisies ne sont pas transmises.</p>}
          <fieldset className="contact-fields" disabled={status === 'sending'} aria-busy={status === 'sending'}>
            <label className="field">
              <span>Nom complet</span>
              <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
            </label>
            <label className="field">
              <span>Téléphone</span>
              <input name="phone" type="tel" autoComplete="tel" required maxLength={40} />
            </label>
            <label className="field">
              <span>Adresse email</span>
              <input name="email" type="email" autoComplete="email" required maxLength={160} />
            </label>
            <label className="field select-field">
              <span>Domaine juridique</span>
              <select name="subject" required value={subject} onChange={(event) => setSubject(event.target.value)}>
                <option value="" disabled>Sélectionner un motif</option>
                {contactTopics.map((topic) => <option key={topic}>{topic}</option>)}
              </select>
              <ChevronDown aria-hidden="true" />
            </label>
            <label className="field field-wide">
              <span>Message</span>
              <textarea name="message" required maxLength={3000} rows={4} />
            </label>
            <div className="field-wide contact-privacy">
              <label className="consent">
                <input name="consent" type="checkbox" required aria-describedby="contact-privacy-note" />
                <span>J’accepte que le cabinet utilise mes coordonnées et mon message pour traiter ma demande.</span>
              </label>
              <button id="contact-privacy-note" type="button" className="privacy-link" onClick={onPrivacy}>Politique de confidentialité</button>
            </div>
          </fieldset>
          <button className="action action-gold" type="submit" disabled={!endpoint || status === 'sending'}>
            <Send aria-hidden="true" />{status === 'sending' ? 'Envoi en cours…' : 'Envoyer la demande'}
          </button>
          <p className="form-status" role="status">{status === 'sending' ? 'Transmission au service de contact…' : status === 'success' ? 'Le service de contact a confirmé la réception de votre demande.' : ''}</p>
          {status === 'error' && <p className="form-error" role="alert">Le service n’a pas confirmé la réception. Vous pouvez réessayer ou utiliser les coordonnées du cabinet.</p>}
        </form>
      </div>
    </section>
  )
}
