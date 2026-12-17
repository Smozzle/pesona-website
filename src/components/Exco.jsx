import { excoClusters } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import LeaderCard from './LeaderCard.jsx'

export default function Exco() {
  const { t } = useLang()

  return (
    <section className="section white" id="exco">
      <div className="container">
        <div className="leadership-top">
          <div className="section-head" style={{ margin: 0 }}>
            <div className="kicker">{t({ ms: 'Portfolio dalam tindakan', en: 'Portfolios in action' })}</div>
            <h2>EXCO</h2>
            <p>
              {t({
                ms: 'Jawatankuasa Eksekutif (EXCO) menerajui 18 portfolio PESONA dalam empat kluster.',
                en: 'The Executive Committee (EXCO) leads PESONA’s 18 portfolios across four clusters.',
              })}
            </p>
          </div>
          <span className="status">{t({ ms: '4 kluster · 18 portfolio', en: '4 clusters · 18 portfolios' })}</span>
        </div>
        {excoClusters.map((cluster) => (
          <div className="cluster" key={cluster.id}>
            <div className="cluster-head">
              <span className="cluster-tag">{t({ ms: 'Kluster', en: 'Cluster' })} {cluster.id}</span>
              <h3>{t(cluster.title)}</h3>
              <span className="cluster-count">
                {cluster.portfolios.length} {t({ ms: 'portfolio', en: 'portfolios' })}
              </span>
            </div>
            <div className="leader-grid">
              {cluster.portfolios.map((leader) => (
                <LeaderCard key={leader.id} leader={leader} />
              ))}
            </div>
          </div>
        ))}
        <p className="fine">
          {t({
            ms: 'Foto profil dan nama adalah sementara sehingga butiran rasmi diterima.',
            en: 'Profile photos and names are placeholders until official details are supplied.',
          })}
        </p>
      </div>
    </section>
  )
}
