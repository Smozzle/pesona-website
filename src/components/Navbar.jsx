import { useState } from 'react'
import badge from '../assets/pesona-badge.webp'
import { navLinks } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'

export default function Navbar({ currentPage }) {
  const [open, setOpen] = useState(false)
  const { t } = useLang()

  return (
    <header className="nav">
      <div className="container navin">
        <a className="brand" href="#home" aria-label={t({ ms: 'Laman utama PESONA', en: 'PESONA home' })}>
          <img className="brand-badge" src={badge} alt="PESONA, Persatuan Solusi Niaga Sabah" />
        </a>
        <nav className={`links${open ? ' open' : ''}`} id="navlinks">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={link.href === `#${currentPage}` ? 'active' : undefined}
              aria-current={link.href === `#${currentPage}` ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {t(link.label)}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <LanguageSwitch />
          <a className="btn" href="#membership">{t({ ms: 'Sertai Kami', en: 'Become a Member' })}</a>
          <button
            className="menu"
            aria-label={open ? t({ ms: 'Tutup menu', en: 'Close navigation' }) : t({ ms: 'Buka menu', en: 'Open navigation' })}
            aria-expanded={open}
            aria-controls="navlinks"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  )
}
