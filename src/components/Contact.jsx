import { officialEmail } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Contact() {
  const { t } = useLang()

  return (
    <section className="section white" id="contact">
      <div className="container">
        <div className="section-head">
          <div className="kicker">{t({ ms: 'Hubungi kami', en: 'Get in touch' })}</div>
          <h2>{t({ ms: 'Hubungi PESONA', en: 'Contact PESONA' })}</h2>
          <p>
            {t({
              ms: 'Untuk pertanyaan rasmi, soalan keahlian dan peluang kerjasama.',
              en: 'For official enquiries, membership questions and collaboration opportunities.',
            })}
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-card">
            <h3>{t({ ms: 'E-mel rasmi', en: 'Official email' })}</h3>
            <p>
              {t({
                ms: 'Akaun e-mel khas PESONA akan diwujudkan dan dipautkan di sini.',
                en: 'A dedicated PESONA email account will be created and linked here.',
              })}
            </p>
            <a href={`mailto:${officialEmail}`}>{officialEmail}</a>
            <p className="fine">
              {t({
                ms: 'Gantikan alamat contoh ini dengan e-mel rasmi PESONA sebelum dilancarkan.',
                en: 'Replace this example address with the official PESONA email before launch.',
              })}
            </p>
          </div>
          <div className="contact-card">
            <h3>{t({ ms: 'Ikuti kami', en: 'Connect with us' })}</h3>
            <p>
              {t({
                ms: 'Pautan media sosial rasmi akan ditambah di sini apabila akaun persatuan sudah sedia.',
                en: 'Official social media links can be added here when the association’s accounts are ready.',
              })}
            </p>
            <a href="#contact">{t({ ms: 'Pautan media sosial · Akan datang', en: 'Social media links · Coming soon' })}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
