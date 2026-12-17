import { useState } from 'react'
import Modal from './Modal.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function RsvpModal({ eventName, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const { t } = useLang()

  return (
    <Modal onClose={onClose} labelledBy="rsvp-title">
      <div className="admin-tag">{t({ ms: 'RSVP Acara · Prototaip', en: 'Event RSVP · Prototype' })}</div>
      <h3 id="rsvp-title">{t(eventName)}</h3>
      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
        <div className="field">
          <label htmlFor="r-name">{t({ ms: 'Nama anda', en: 'Your name' })}</label>
          <input id="r-name" required placeholder={t({ ms: 'Nama penuh', en: 'Full name' })} autoFocus />
        </div>
        <div className="field">
          <label htmlFor="r-email">{t({ ms: 'Alamat e-mel', en: 'Email address' })}</label>
          <input id="r-email" type="email" required placeholder={t({ ms: 'anda@contoh.com', en: 'you@example.com' })} />
        </div>
        <button className="btn dark" type="submit">{t({ ms: 'Hantar RSVP', en: 'Submit RSVP' })}</button>
        {submitted && (
          <div className="toast show" role="status">
            {t({
              ms: 'Terima kasih. Ini hanya RSVP demo; tiada butiran dihantar atau disimpan.',
              en: 'Thank you. This is a demo RSVP only; no details have been sent or saved.',
            })}
          </div>
        )}
      </form>
    </Modal>
  )
}
