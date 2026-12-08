import { useEffect, useState } from 'react'
import CabinetSection from './components/CabinetSection'
import Contact, { contactTopics } from './components/Contact'
import ExpertiseDetail from './components/ExpertiseDetail'
import ExpertiseSection from './components/ExpertiseSection'
import Hero from './components/Hero'
import FloatingContactActions from './components/FloatingContactActions'
import { InfoDialog } from './components/Primitives'
import { Footer, Header } from './components/SiteLayout'
import Testimonials from './components/Testimonials'
import TrustSection from './components/TrustSection'
import WhyChooseSection from './components/WhyChooseSection'
import ProcessSection from './components/ProcessSection'
import CallBand from './components/CallBand'
import FaqSection from './components/FaqSection'
import { cabinetSection, panels } from './content'
import { appointmentTopic, contactFormHref } from './pages'

function focusContactForm() {
  const firstField = document.getElementById('contact-name')
  firstField?.focus({ preventScroll: true })
  firstField?.scrollIntoView({ block: 'center' })
}

export default function App({ page }) {
  const [panel, setPanel] = useState(null)
  const [subject, setSubject] = useState('')
  const isHome = page.id === 'home'
  const isContact = page.id === 'contact'

  useEffect(() => {
    if (!isContact) return

    const requestedTopic = new URLSearchParams(window.location.search).get('motif')
    if (contactTopics.includes(requestedTopic)) setSubject(requestedTopic)
    if (window.location.hash === '#contact-form-title') {
      const frame = requestAnimationFrame(focusContactForm)
      return () => cancelAnimationFrame(frame)
    }
  }, [isContact])

  function openPanel(key) {
    setPanel(panels[key])
  }

  function prepareContact(event, topic) {
    if (!isContact || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    if (topic) setSubject(topic)
    setPanel(null)
    window.history.replaceState(null, '', contactFormHref(topic))
    requestAnimationFrame(focusContactForm)
  }

  const onAppointment = (event) => prepareContact(event, appointmentTopic)

  return (
    <div className="site-viewport">
      <div className="site-page">
        <Header page={page} onAppointment={onAppointment} />
        <main id="contenu" tabIndex={-1}>
          {isHome && <Hero onCall={() => openPanel('call')} />}
          {(isHome || page.id === 'expertises') && (
            <ExpertiseSection isPage={!isHome} />
          )}
          {(isHome || page.id === 'cabinet') && (
            <CabinetSection isPage={!isHome} onDiscover={() => setPanel(cabinetSection.panel)} />
          )}
          {isHome && <WhyChooseSection />}
          {isHome && <ProcessSection />}
          {isHome && <CallBand />}
          {page.expertise && <ExpertiseDetail expertise={page.expertise} />}
          {isHome && <Testimonials />}
          {isHome && <FaqSection />}
          {!isContact && !page.expertise && <TrustSection />}
          {(isHome || isContact) && (
            <Contact isPage={isContact} subject={subject} setSubject={setSubject} onPrivacy={() => openPanel('privacy')} />
          )}
        </main>
        <Footer onPanel={openPanel} />
      </div>
      <FloatingContactActions onAppointment={onAppointment} />
      <InfoDialog panel={panel} onClose={() => setPanel(null)} onContact={prepareContact} />
    </div>
  )
}
