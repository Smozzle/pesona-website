import { useState } from 'react'
import logo from '../assets/pesona-logo.webp'
import { navLinks } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container navin">
        <a className="brand" href="#home">
          <img src={logo} alt="PESONA emblem" />
          <span>
            <strong>PESONA</strong>
            <small>Persatuan Solusi Niaga Sabah</small>
          </span>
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
