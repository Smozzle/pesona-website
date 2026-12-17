import { useLang } from '../i18n/LanguageContext.jsx'

export default function Branches() {
  const { t } = useLang()

  return (
    <section className="section" id="branches">
      <div className="container">
        <div className="section-head">
          <div className="kicker">{t({ ms: 'Berkembang bersama', en: 'Growing together' })}</div>
          <h2>{t({ ms: 'Cawangan kami', en: 'Our branches' })}</h2>
          <p>
            {t({
              ms: 'Maklumat lokasi cawangan dan pendaftaran akan diterbitkan setelah disahkan.',
              en: 'Information about branch locations and registration will be published when confirmed.',
            })}
          </p>
        </div>
        <div className="branch">
          <div>
            <h3>{t({ ms: 'Maklumat cawangan akan datang', en: 'Branch information is coming soon' })}</h3>
            <p>
              {t({
                ms: 'Penubuhan cawangan sedang menunggu keputusan Jabatan Pendaftaran Pertubuhan (JPPM).',
                en: 'Branch establishment is currently pending the decision from the Registrar of Societies (ROS).',
              })}
            </p>
          </div>
          <span className="status">{t({ ms: 'KIV · Menunggu keputusan JPPM', en: 'KIV · Pending ROS decision' })}</span>
        </div>
      </div>
    </section>
  )
}
