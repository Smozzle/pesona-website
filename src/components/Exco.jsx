import { excoClusters } from '../data/content.js'
import LeaderCard from './LeaderCard.jsx'

export default function Exco() {
  return (
    <section className="section white" id="exco">
      <div className="container">
        <div className="leadership-top">
          <div className="section-head" style={{ margin: 0 }}>
            <div className="kicker">Portfolios in action</div>
            <h2>EXCO</h2>
            <p>The Executive Committee (EXCO) leads PESONA&apos;s 18 portfolios across four clusters.</p>
          </div>
          <span className="status">4 clusters · 18 portfolios</span>
        </div>
        {excoClusters.map((cluster) => (
          <div className="cluster" key={cluster.id}>
            <div className="cluster-head">
              <span className="cluster-tag">Kluster {cluster.id}</span>
              <h3>{cluster.title}</h3>
              <span className="cluster-count">{cluster.portfolios.length} portfolios</span>
            </div>
            <div className="leader-grid">
              {cluster.portfolios.map((leader) => (
                <LeaderCard key={leader.position} leader={leader} />
              ))}
            </div>
          </div>
        ))}
        <p className="fine">Profile photos and names are placeholders until official details are supplied.</p>
      </div>
    </section>
  )
}
