import { mtLeaders } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import LeaderCard from './LeaderCard.jsx'

export default function Leadership() {
  const { t } = useLang()

  return (
    <section className="section" id="leadership">
      <div className="container">
        <div className="leadership-top">
          <div className="section-head" style={{ margin: 0 }}>
            <div className="kicker">{t({ ms: 'Barisan di sebalik PESONA', en: 'The people behind PESONA' })}</div>
            <h2>{t({ ms: 'Kepimpinan', en: 'Leadership' })}</h2>
            <p>
              {t({
                ms: 'Kenali Majlis Tertinggi (MT), barisan kepimpinan yang menerajui persatuan.',
                en: 'Meet the Supreme Council (MT), the leadership council guiding the association.',
              })}
            </p>
          </div>
          <span className="status">{t({ ms: `${mtLeaders.length} jawatan MT`, en: `${mtLeaders.length} MT positions` })}</span>
        </div>
        <div className="leader-grid mt-grid">
          {mtLeaders.map((leader) => (
            <LeaderCard key={leader.id} leader={leader} />
          ))}
        </div>
        <p className="fine">
          {t({ ms: 'Foto profil akan ditambah setelah diterima.', en: 'Profile photos will be added once supplied.' })}
        </p>
      </div>
    </section>
  )
}
