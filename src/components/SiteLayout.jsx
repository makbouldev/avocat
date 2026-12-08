import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../content'
import { pages } from '../pages'
import { AppointmentAction } from './Primitives'
import ContactDetails from './ContactDetails'

function Brand({ onClick }) {
  return (
    <a className="brand" href="/" onClick={onClick}>
      <img src="/monogramme.svg" alt="" width="51" height="45" />
      <span className="brand-wordmark">
        <span>Cabinet</span>
        <strong>El Amrani</strong>
        <small>Avocat à Casablanca</small>
      </span>
    </a>
  )
}

export function Header({ page, onAppointment }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const scrollContainer = header.current.closest('.site-page')

    function syncScroll() {
      setScrolled(Math.max(window.scrollY, scrollContainer.scrollTop) > 8)
    }

    const desktop = window.matchMedia('(min-width: 901px)')
    function closeOnDesktop() {
      if (desktop.matches) setMenuOpen(false)
    }

    if (window.location.hash) syncScroll()
    desktop.addEventListener('change', closeOnDesktop)
    window.addEventListener('scroll', syncScroll, { passive: true })
    scrollContainer.addEventListener('scroll', syncScroll, { passive: true })
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      window.removeEventListener('scroll', syncScroll)
      scrollContainer.removeEventListener('scroll', syncScroll)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header" ref={header} data-scrolled={scrolled} onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        closeMenu()
        toggle.current?.focus()
      }
    }}>
      <a className="skip-link" href="#contenu" onClick={closeMenu}>Aller au contenu</a>
      <div className="shell header-inner">
        <Brand onClick={closeMenu} />
        <button className="mobile-toggle" ref={toggle} type="button" aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav className="main-nav" id="navigation" aria-label="Navigation principale" data-expanded={menuOpen}>
          {pages.map(({ label, href }) => (
            <a className="nav-link" key={href} href={href} aria-current={page.href === href ? 'page' : page.parent === href ? 'location' : undefined} onClick={closeMenu}>{label}</a>
          ))}
          <AppointmentAction className="nav-appointment" onClick={(event) => {
            closeMenu()
            onAppointment(event)
          }} />
        </nav>
      </div>
    </header>
  )
}

export function Footer({ onPanel }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Conseil et accompagnement juridiques pour particuliers et entreprises à Casablanca.</p>
          </div>
          <nav aria-label="Navigation de pied de page">
            {navigation.map((item) => item.href
              ? <a key={item.title} href={item.href}>{item.title}</a>
              : <button type="button" key={item.title} onClick={() => onPanel(item.panel)}>{item.title}</button>)}
          </nav>
          <ContactDetails compact />
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Cabinet El Amrani. Tous droits réservés.</p>
          <div>
            <button type="button" onClick={() => onPanel('legal')}>Mentions légales</button>
            <button type="button" onClick={() => onPanel('privacy')}>Politique de confidentialité</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
