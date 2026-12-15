import { excoPortfolios } from '../data/content.js'
import LeaderCard from './LeaderCard.jsx'

export default function Exco() {
  return (
    <section className="section white" id="exco">
      <div className="container">
        <div className="leadership-top">
          <div className="section-head" style={{ margin: 0 }}>
            <div className="kicker">Portfolios in action</div>
            <h2>EXCO</h2>
            <p>The Executive Committee (EXCO) leads PESONA&apos;s 18 portfolios and programmes.</p>
          </div>
          <span className="status">18 EXCO portfolios</span>
        </div>
        <div className="leader-grid">
          {excoPortfolios.map((leader) => (
            <LeaderCard key={leader.position} leader={leader} />
          ))}
        </div>
        <p className="fine">
          Portfolio names, profile photos and names are placeholders until official details are supplied.
        </p>
      </div>
    </section>
  )
}
