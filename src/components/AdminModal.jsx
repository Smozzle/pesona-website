import { useState } from 'react'
import Modal from './Modal.jsx'
import { adminAreas } from '../data/content.js'

export default function AdminModal({ onClose }) {
  const [showPreview, setShowPreview] = useState(false)

  return (
    <Modal onClose={onClose} labelledBy="admin-title">
      <div className="admin-tag">Restricted access</div>
      <h3 id="admin-title">MT Admin Panel</h3>
      <p style={{ fontSize: 12, color: '#66717e' }}>
        Prototype access screen. A real deployment requires secure authentication and role-based permissions.
      </p>
      <form onSubmit={(e) => { e.preventDefault(); setShowPreview(true) }}>
        <div className="field">
          <label htmlFor="a-email">Admin email</label>
          <input id="a-email" type="email" required placeholder="MT administrator email" autoComplete="username" />
        </div>
        <div className="field">
          <label htmlFor="a-password">Password</label>
          <input id="a-password" type="password" required placeholder="Password" autoComplete="current-password" />
        </div>
        <button className="btn dark" type="submit">Sign in</button>
      </form>
      {showPreview && (
        <div className="admin-panel show">
          <h3>Admin dashboard preview</h3>
          <div className="cards">
            {adminAreas.map((area) => (
              <div className="card" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </div>
            ))}
          </div>
          <p className="fine">Demo only — this panel does not authenticate users or process member records.</p>
        </div>
      )}
    </Modal>
  )
}
