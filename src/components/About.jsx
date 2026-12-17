import { about } from '../data/content.js'

export default function About() {
  return (
    <section className="section white" id="about">
      <div className="container about-grid">
        <div>
          <div className="section-head">
            <div className="kicker">Get to know us</div>
            <h2>About PESONA</h2>
            <p>{about.definition}</p>
          </div>

          <dl className="about-facts">
            <div>
              <dt>Nama Pertubuhan</dt>
              <dd>{about.fullName}</dd>
            </div>
            <div>
              <dt>Singkatan</dt>
              <dd>{about.shortName}</dd>
            </div>
            <div>
              <dt>Bertaraf</dt>
              <dd>{about.status}</dd>
            </div>
          </dl>
        </div>

        <div>
          <div className="about-panel">
            <h3>Maksud nama PESONA</h3>
            <p>Setiap perkataan dalam nama persatuan membawa makna dan peranan tersendiri.</p>
          </div>
          <div className="pillars name-pillars">
            {about.nameMeaning.map((item) => (
              <div className="pillar" key={item.word}>
                <b>{item.word}</b>
                <span>{item.meaning}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container pillars vm-pillars">
        <div className="pillar">
          <b>Visi</b>
          <span>{about.vision ?? 'Kenyataan rasmi akan dikemas kini.'}</span>
        </div>
        <div className="pillar">
          <b>Misi</b>
          <span>{about.mission ?? 'Kenyataan rasmi akan dikemas kini.'}</span>
        </div>
      </div>
    </section>
  )
}
