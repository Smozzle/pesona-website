import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Membership() {
  const [submitted, setSubmitted] = useState(false)
  const { t } = useLang()

  const handleSubmit = (e) => {
    e.preventDefault()
    // Prototype only: nothing is sent or stored. Connect to the secure backend before launch.
    setSubmitted(true)
  }

  return (
    <section className="section join" id="membership">
      <div className="container">
        <div className="section-head">
          <div className="kicker">{t({ ms: 'Sertai PESONA', en: 'Be part of PESONA' })}</div>
          <h2>{t({ ms: 'Permohonan keahlian', en: 'Membership application' })}</h2>
          <p>
            {t({
              ms: 'Ambil langkah pertama untuk menjadi ahli. Permohonan tertakluk kepada semakan dan kelulusan MT.',
              en: 'Take the first step to becoming a member. Applications are subject to review and approval by the MT.',
            })}
          </p>
        </div>
        <div className="join-grid">
          <aside className="join-note">
            <h3>{t({ ms: 'Maklumat keahlian', en: 'Membership information' })}</h3>
            <p>{t({ ms: 'Sebelum memohon, sila ambil perhatian:', en: 'Before applying, please take note:' })}</p>
            <ul>
              <li>{t({ ms: 'Pendaftaran dalam talian tertakluk kepada kelulusan MT.', en: 'Online sign-up is subject to MT approval.' })}</li>
              <li>
                {t({
                  ms: 'Yuran keahlian dan cara pembayaran akan diterbitkan setelah disahkan.',
                  en: 'Membership fee and payment instructions will be published once confirmed.',
                })}
              </li>
              <li>
                {t({
                  ms: 'Pemohon perlu mengisytiharkan bahawa mereka tiada rekod jenayah.',
                  en: 'Applicants must declare that they have no criminal record.',
                })}
              </li>
              <li>
                {t({
                  ms: 'Penghantaran borang demo ini tidak menjadikan anda ahli secara rasmi.',
                  en: 'Submission of this demo form does not create an official membership.',
                })}
              </li>
            </ul>
            <p>
              <b>{t({ ms: 'Yuran keahlian:', en: 'Membership fee:' })}</b>{' '}
              {t({ ms: 'Akan disahkan oleh PESONA.', en: 'To be confirmed by PESONA.' })}
            </p>
          </aside>

          <form className="formbox" onSubmit={handleSubmit}>
            <h3>{t({ ms: 'Mohon untuk menyertai', en: 'Apply to join' })}</h3>
            <div className="formgrid">
              <div className="field">
                <label htmlFor="m-name">{t({ ms: 'Nama penuh', en: 'Full name' })}</label>
                <input
                  id="m-name"
                  name="fullName"
                  required
                  placeholder={t({ ms: 'Seperti dalam kad pengenalan', en: 'As per identification' })}
                />
              </div>
              <div className="field">
                <label htmlFor="m-email">{t({ ms: 'Alamat e-mel', en: 'Email address' })}</label>
                <input id="m-email" name="email" type="email" required placeholder={t({ ms: 'anda@contoh.com', en: 'you@example.com' })} />
              </div>
              <div className="field">
                <label htmlFor="m-phone">{t({ ms: 'Nombor telefon', en: 'Phone number' })}</label>
                <input id="m-phone" name="phone" type="tel" required placeholder={t({ ms: 'cth. 01X-XXXXXXX', en: 'e.g. 01X-XXXXXXX' })} />
              </div>
              <div className="field">
                <label htmlFor="m-district">{t({ ms: 'Kawasan / Daerah', en: 'Area / District' })}</label>
                <input id="m-district" name="district" required placeholder={t({ ms: 'Daerah anda', en: 'Your district' })} />
              </div>
              <div className="field full">
                <label htmlFor="m-reason">
                  {t({ ms: 'Mengapa anda ingin menyertai? (Pilihan)', en: 'Why would you like to join? (Optional)' })}
                </label>
                <textarea
                  id="m-reason"
                  name="reason"
                  rows="3"
                  placeholder={t({ ms: 'Ceritakan sedikit tentang minat anda...', en: 'Tell us a little about your interest...' })}
                />
              </div>
            </div>
            <label className="check">
              <input type="checkbox" name="declaration" required />
              <span>
                {t({
                  ms: 'Saya mengaku bahawa saya tiada rekod jenayah dan maklumat yang diberikan adalah benar dan tepat.',
                  en: 'I declare that I have no criminal record and that the information provided is true and accurate.',
                })}
              </span>
            </label>
            <label className="check">
              <input type="checkbox" name="acknowledgement" required />
              <span>
                {t({
                  ms: 'Saya faham bahawa permohonan ini tertakluk kepada semakan dan kelulusan Majlis Tertinggi PESONA.',
                  en: 'I understand that this application is subject to review and approval by the PESONA Supreme Council (MT).',
                })}
              </span>
            </label>
            <button className="btn dark" type="submit">
              {submitted
                ? t({ ms: 'Demo dihantar', en: 'Demo submitted' })
                : t({ ms: 'Hantar permohonan', en: 'Submit application' })}
            </button>
            {submitted && (
              <div className="toast show" role="status">
                {t({
                  ms: 'Penghantaran demo diterima. Tiada maklumat dihantar atau disimpan. Sambungkan borang ini kepada sistem keahlian rasmi sebelum dilancarkan.',
                  en: 'Demo submission received. No information has been sent or stored. Connect this form to the official membership system before launch.',
                })}
              </div>
            )}
            <p className="fine">
              {t({
                ms: 'Prototaip sahaja: sambungkan kepada sistem backend yang selamat, notis privasi dan proses pembayaran sebelum menerima permohonan sebenar.',
                en: 'Prototype only: connect to a secure backend, privacy notice and payment process before accepting real applications.',
              })}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
