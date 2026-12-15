import logo from '../assets/pesona-logo.webp'
import badge from '../assets/pesona-badge.webp'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <img className="hero-badge" src={badge} alt="PESONA, Persatuan Solusi Niaga Sabah" />
          <div className="eyebrow">A collective voice. A shared purpose.</div>
          <h1>
            Building a stronger <em>community,</em> together.
          </h1>
          <p>
            Welcome to PESONA. A home for connection, collaboration and meaningful action.
            Discover our people, programmes and the work we do together.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#about">Discover PESONA</a>
            <a className="btn outline" href="#membership">Explore Membership</a>
          </div>
          <div className="hero-foot">
            <span>✦ ESTABLISHED 2026</span>
            <span>✦ MEMBER-LED COMMUNITY</span>
            <span>✦ SABAH, MALAYSIA</span>
          </div>
        </div>
        <div className="hero-seal">
          <img src={logo} alt="PESONA shield emblem" />
        </div>
      </div>
    </section>
  )
}
