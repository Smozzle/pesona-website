import { newsItems } from '../data/content.js'

export default function News() {
  return (
    <section className="section white" id="news">
      <div className="container">
        <div className="section-head">
          <div className="kicker">What&apos;s happening</div>
          <h2>News &amp; gallery</h2>
          <p>Updates, bulletins and moments from the PESONA community.</p>
        </div>
        <div className="news-grid">
          {newsItems.map((item) => (
            <article className="card" style={{ padding: 0 }} key={item.title}>
              <div className="news-img">{item.image}</div>
              <div className="news-body">
                <small>{item.tag}</small>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
