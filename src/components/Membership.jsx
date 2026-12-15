import { useState } from 'react'

export default function Membership() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Prototype only: nothing is sent or stored. Connect to the secure backend before launch.
    setSubmitted(true)
  }

  return (
    <section className="section join" id="membership">
      <div className="container">
        <div className="section-head">
          <div className="kicker">Be part of PESONA</div>
          <h2>Membership application</h2>
          <p>Take the first step to becoming a member. Applications are subject to review and approval by the MT.</p>
        </div>
        <div className="join-grid">
          <aside className="join-note">
            <h3>Membership information</h3>
            <p>Before applying, please take note:</p>
            <ul>
              <li>Online sign-up is subject to MT approval.</li>
              <li>Membership fee and payment instructions will be published once confirmed.</li>
              <li>Applicants must declare that they have no criminal record.</li>
              <li>Submission of this demo form does not create an official membership.</li>
            </ul>
            <p><b>Membership fee:</b> To be confirmed by PESONA.</p>
          </aside>

          <form className="formbox" onSubmit={handleSubmit}>
            <h3>Apply to join</h3>
            <div className="formgrid">
              <div className="field">
                <label htmlFor="m-name">Full name</label>
                <input id="m-name" name="fullName" required placeholder="As per identification" />
              </div>
              <div className="field">
                <label htmlFor="m-email">Email address</label>
                <input id="m-email" name="email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="field">
                <label htmlFor="m-phone">Phone number</label>
                <input id="m-phone" name="phone" type="tel" required placeholder="e.g. 01X-XXXXXXX" />
              </div>
              <div className="field">
                <label htmlFor="m-district">Area / District</label>
                <input id="m-district" name="district" required placeholder="Your district" />
              </div>
              <div className="field full">
                <label htmlFor="m-reason">Why would you like to join? (Optional)</label>
                <textarea id="m-reason" name="reason" rows="3" placeholder="Tell us a little about your interest..." />
              </div>
            </div>
            <label className="check">
              <input type="checkbox" name="declaration" required />
              <span>I declare that I have no criminal record and that the information provided is true and accurate.</span>
            </label>
            <label className="check">
              <input type="checkbox" name="acknowledgement" required />
              <span>I understand that this application is subject to review and approval by the PESONA Majlis Tertinggi.</span>
            </label>
            <button className="btn dark" type="submit">
              {submitted ? 'Demo submitted' : 'Submit application'}
            </button>
            {submitted && (
              <div className="toast show" role="status">
                Demo submission received. No information has been sent or stored. Connect this form to
                the official membership system before launch.
              </div>
            )}
            <p className="fine">
              Prototype only: connect to a secure backend, privacy notice and payment process before
              accepting real applications.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
