import { useState } from 'react'
import Modal from './Modal.jsx'

export default function RsvpModal({ eventName, onClose }) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <Modal onClose={onClose} labelledBy="rsvp-title">
      <div className="admin-tag">Event RSVP · Prototype</div>
      <h3 id="rsvp-title">{eventName}</h3>
      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
        <div className="field">
          <label htmlFor="r-name">Your name</label>
          <input id="r-name" required placeholder="Full name" autoFocus />
        </div>
        <div className="field">
          <label htmlFor="r-email">Email address</label>
          <input id="r-email" type="email" required placeholder="you@example.com" />
        </div>
        <button className="btn dark" type="submit">Submit RSVP</button>
        {submitted && (
          <div className="toast show" role="status">
            Thank you. This is a demo RSVP only; no details have been sent or saved.
          </div>
        )}
      </form>
    </Modal>
  )
}
