import { useState } from 'react'
import Modal from './Modal.jsx'
import { adminAreas } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function AdminModal({ onClose }) {
  const [showPreview, setShowPreview] = useState(false)
  const { t } = useLang()

  return (
    <Modal onClose={onClose} labelledBy="admin-title">
      <div className="admin-tag">{t({ ms: 'Akses terhad', en: 'Restricted access' })}</div>
      <h3 id="admin-title">{t({ ms: 'Panel Admin MT', en: 'MT Admin Panel' })}</h3>
      <p style={{ fontSize: 12, color: '#66717e' }}>
        {t({
          ms: 'Skrin akses prototaip. Pelaksanaan sebenar memerlukan pengesahan yang selamat dan kebenaran berasaskan peranan.',
          en: 'Prototype access screen. A real deployment requires secure authentication and role-based permissions.',
        })}
      </p>
      <form onSubmit={(e) => { e.preventDefault(); setShowPreview(true) }}>
        <div className="field">
          <label htmlFor="a-email">{t({ ms: 'E-mel admin', en: 'Admin email' })}</label>
          <input
            id="a-email"
            type="email"
            required
            placeholder={t({ ms: 'E-mel pentadbir MT', en: 'MT administrator email' })}
            autoComplete="username"
          />
        </div>
        <div className="field">
          <label htmlFor="a-password">{t({ ms: 'Kata laluan', en: 'Password' })}</label>
          <input
            id="a-password"
            type="password"
            required
            placeholder={t({ ms: 'Kata laluan', en: 'Password' })}
            autoComplete="current-password"
          />
        </div>
        <button className="btn dark" type="submit">{t({ ms: 'Log masuk', en: 'Sign in' })}</button>
      </form>
      {showPreview && (
        <div className="admin-panel show">
          <h3>{t({ ms: 'Pratonton papan pemuka admin', en: 'Admin dashboard preview' })}</h3>
          <div className="cards">
            {adminAreas.map((area) => (
              <div className="card" key={area.title.en}>
                <h3>{t(area.title)}</h3>
                <p>{t(area.text)}</p>
              </div>
            ))}
          </div>
          <p className="fine">
            {t({
              ms: 'Demo sahaja — panel ini tidak mengesahkan pengguna atau memproses rekod ahli.',
              en: 'Demo only — this panel does not authenticate users or process member records.',
            })}
          </p>
        </div>
      )}
    </Modal>
  )
}
