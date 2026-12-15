import { mtLeaders } from '../data/content.js'
import LeaderCard from './LeaderCard.jsx'

export default function Leadership() {
  return (
    <section className="section" id="leadership">
      <div className="container">
        <div className="leadership-top">
          <div className="section-head" style={{ margin: 0 }}>
            <div className="kicker">The people behind PESONA</div>
            <h2>Leadership</h2>
            <p>Meet the Majlis Tertinggi (MT), the leadership council guiding the association.</p>
          </div>
          <span className="status">6 MT positions</span>
        </div>
        <div className="leader-grid mt-grid">
          {mtLeaders.map((leader) => (
            <LeaderCard key={leader.position} leader={leader} />
          ))}
        </div>
        <p className="fine">
          Profile photos and names are placeholders until official details are supplied.
        </p>
      </div>
    </section>
  )
}
