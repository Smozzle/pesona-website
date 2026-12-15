import logo from '../assets/pesona-logo.webp'

export default function Footer({ onAdminClick }) {
  return (
    <footer className="footer">
      <div className="container footerin">
        <div className="footer-brand">
          <img src={logo} alt="" />
          <div>
            <b>PESONA</b>
            <br />
            <small>PERSATUAN SOLUSI NIAGA SABAH · EST. 2026</small>
          </div>
        </div>
        <small>© 2026 PESONA. Website draft for review.</small>
        <button
          type="button"
          className="btn outline"
          style={{ color: '#f1d48a', borderColor: '#d8ad50' }}
          onClick={onAdminClick}
        >
          MT Admin
        </button>
      </div>
    </footer>
  )
}
