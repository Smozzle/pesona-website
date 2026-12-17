import logo from '../assets/pesona-logo.webp'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Footer({ onAdminClick }) {
  const { t } = useLang()

  return (
    <footer className="footer">
      <div className="container footerin">
        <div className="footer-brand">
          <img src={logo} alt="" />
          <div>
            <b>PESONA</b>
            <br />
            <small>PERSATUAN SOLUSI NIAGA SABAH · {t({ ms: 'DITUBUHKAN 2026', en: 'EST. 2026' })}</small>
          </div>
        </div>
        <small>{t({ ms: '© 2026 PESONA. Draf laman web untuk semakan.', en: '© 2026 PESONA. Website draft for review.' })}</small>
        <button
          type="button"
          className="btn outline"
          style={{ color: '#f1d48a', borderColor: '#d8ad50' }}
          onClick={onAdminClick}
        >
          {t({ ms: 'Admin MT', en: 'MT Admin' })}
        </button>
      </div>
    </footer>
  )
}
