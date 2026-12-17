import { about } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function About() {
  const { t } = useLang()
  const pending = t({ ms: 'Kenyataan rasmi akan dikemas kini.', en: 'Official statement to be confirmed.' })

  return (
    <section className="section white" id="about">
      <div className="container about-grid">
        <div>
          <div className="section-head">
            <div className="kicker">{t({ ms: 'Kenali kami', en: 'Get to know us' })}</div>
            <h2>{t({ ms: 'Tentang PESONA', en: 'About PESONA' })}</h2>
            <p>{t(about.definition)}</p>
          </div>

          <dl className="about-facts">
            <div>
              <dt>{t({ ms: 'Nama Pertubuhan', en: 'Organisation name' })}</dt>
              <dd>{about.fullName}</dd>
            </div>
            <div>
              <dt>{t({ ms: 'Singkatan', en: 'Abbreviation' })}</dt>
              <dd>{about.shortName}</dd>
            </div>
            <div>
              <dt>{t({ ms: 'Bertaraf', en: 'Status' })}</dt>
              <dd>{t(about.status)}</dd>
            </div>
          </dl>
        </div>

        <div>
          <div className="about-panel">
            <h3>{t({ ms: 'Maksud nama PESONA', en: 'The meaning of PESONA' })}</h3>
            <p>
              {t({
                ms: 'Setiap perkataan dalam nama persatuan membawa makna dan peranan tersendiri.',
                en: 'Each word in the association’s name carries its own meaning and role.',
              })}
            </p>
          </div>
          <div className="pillars name-pillars">
            {about.nameMeaning.map((item) => (
              <div className="pillar" key={item.word}>
                <b>{item.word}</b>
                <span>{t(item.meaning)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container pillars vm-pillars">
        <div className="pillar">
          <b>{t({ ms: 'Visi', en: 'Vision' })}</b>
          <span>{about.vision ? t(about.vision) : pending}</span>
        </div>
        <div className="pillar">
          <b>{t({ ms: 'Misi', en: 'Mission' })}</b>
          <span>{about.mission ? t(about.mission) : pending}</span>
        </div>
      </div>
    </section>
  )
}
