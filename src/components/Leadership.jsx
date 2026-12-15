import { leaders } from '../data/content.js'

export default function Leadership() {
  return (
    <section className="section" id="leadership">
      <div className="container">
        <div className="leadership-top">
          <div className="section-head" style={{ margin: 0 }}>
            <div className="kicker">The people behind PESONA</div>
            <h2>Leadership &amp; EXCO</h2>
            <p>Meet the Majlis Tertinggi and the 18 EXCO portfolios guiding the association.</p>
          </div>
          <span className="status">6 MT positions + 18 EXCO portfolios</span>
        </div>
        <div className="leader-grid">
          {leaders.map((leader) => (
            <article className="leader" key={leader.position}>
              <div className="avatar">
                {leader.photo ? (
                  <img src={leader.photo} alt={leader.name ?? leader.position} />
                ) : (
                  '＋'
                )}
              </div>
              <strong>{leader.position}</strong>
              <small>{leader.category}</small>
              <p>{leader.name ?? 'Name & profile to be added'}</p>
            </article>
          ))}
        </div>
        <p className="fine">
          Profile photos, names, designations and individual posts are placeholders until official
          details are supplied.
        </p>
      </div>
    </section>
  )
}
