import { officialEmail } from '../data/content.js'

export default function Contact() {
  return (
    <section className="section white" id="contact">
      <div className="container">
        <div className="section-head">
          <div className="kicker">Get in touch</div>
          <h2>Contact PESONA</h2>
          <p>For official enquiries, membership questions and collaboration opportunities.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-card">
            <h3>Official email</h3>
            <p>A dedicated PESONA email account will be created and linked here.</p>
            <a href={`mailto:${officialEmail}`}>{officialEmail}</a>
            <p className="fine">Replace this example address with the official PESONA email before launch.</p>
          </div>
          <div className="contact-card">
            <h3>Connect with us</h3>
            <p>Official social media links can be added here when the association&apos;s accounts are ready.</p>
            <a href="#contact">Social media links · Coming soon</a>
          </div>
        </div>
      </div>
    </section>
  )
}
