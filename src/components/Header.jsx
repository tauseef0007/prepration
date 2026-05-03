export default function Header({ onLogoClick, onHamburger }) {
  return (
    <header className="header">
      <div className="header-logo" onClick={onLogoClick}>
        <div className="logo-icon">⚙️</div>
        <div>
          <div className="logo-text">Mohammad Tauseef Khan</div>
          <div className="logo-sub">DevSecOps Engineer</div>
        </div>
      </div>

      <div className="header-right">
        <div className="badge">🇮🇳 Hindi + English</div>
        <button className="hamburger" onClick={onHamburger} aria-label="Toggle menu">
          ☰
        </button>
      </div>
    </header>
  )
}
