import logo from '../assets/pesona-logo.webp'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Hero() {
  const { lang, t } = useLang()

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">{t({ ms: 'Satu suara. Satu matlamat.', en: 'A collective voice. A shared purpose.' })}</div>
          {lang === 'ms' ? (
            <h1>
              Membina <em>komuniti</em> yang lebih kukuh, bersama.
            </h1>
          ) : (
            <h1>
              Building a stronger <em>community,</em> together.
            </h1>
          )}
          <p>
            {t({
              ms: 'Selamat datang ke PESONA. Wadah untuk berhubung, bekerjasama dan bertindak secara bermakna. Kenali warga, program dan usaha kami bersama.',
              en: 'Welcome to PESONA. A home for connection, collaboration and meaningful action. Discover our people, programmes and the work we do together.',
            })}
          </p>
          <div className="hero-actions">
            <a className="btn" href="#about">{t({ ms: 'Kenali PESONA', en: 'Discover PESONA' })}</a>
            <a className="btn outline" href="#membership">{t({ ms: 'Maklumat Keahlian', en: 'Explore Membership' })}</a>
          </div>
        </div>
        <div className="hero-seal">
          <img src={logo} alt={t({ ms: 'Lambang perisai PESONA', en: 'PESONA shield emblem' })} />
        </div>
      </div>
    </section>
  )
}
