import { useEffect, useState } from 'react'
import useTheme from '../hooks/useTheme'
import useActiveSection from '../hooks/useActiveSection'
import { profile } from '../data'
import { LANGUAGES, useLanguage } from '../language'
import { scrollToSection } from '../scrollToSection'
import Symbol from './Symbol'

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const links = t.sections
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const active = useActiveSection(links)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (event, href) => {
    scrollToSection(event, href)
    setOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar__inner">
        <a
          href="#top"
          className="navbar__brand"
          aria-label={profile.name}
          onClick={(e) => handleNavClick(e, '#top')}
        >
          <Symbol className="navbar__symbol" />
        </a>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? 'is-active' : ''}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="lang-switch" role="group" aria-label={t.ui.language}>
          {LANGUAGES.map(({ code, label, name, path }) => (
            <a
              key={code}
              href={path}
              lang={code}
              hrefLang={code}
              title={name}
              aria-label={name}
              aria-current={language === code ? 'true' : undefined}
              onClick={(event) => {
                // Leave "open in a new tab" and similar to the browser.
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                setLanguage(code)
              }}
            >
              {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="theme-switch"
          role="switch"
          aria-checked={theme === 'dark'}
          aria-label={t.ui.toggleTheme}
          onClick={toggleTheme}
        >
          <span className="theme-switch__track">
            <span className="theme-switch__thumb" />
          </span>
        </button>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={t.ui.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
