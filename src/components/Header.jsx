export default function Header({ onLogoClick, onHamburger }) {
  return (
    <header className="header">
      <div className="header-logo" onClick={onLogoClick}>
        <div className="logo-icon">⚙️</div>
        <div>
          <div className="logo-text">DEVOPS GUIDE</div>
          <div className="logo-sub">Interview Preparation</div>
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
