import { useState } from 'react'
import badge from '../assets/pesona-badge.webp'
import { navLinks } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container navin">
        <a className="brand" href="#home" aria-label="PESONA home">
          <img className="brand-badge" src={badge} alt="PESONA, Persatuan Solusi Niaga Sabah" />
        </a>
        <nav className={`links${open ? ' open' : ''}`} id="navlinks">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn" href="#membership">Become a Member</a>
        <button
          className="menu"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="navlinks"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>
    </header>
  )
}
