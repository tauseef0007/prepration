export default function Sidebar({ navItems, activeSection, onNavigate, isOpen, searchQuery, onSearchChange }) {
  return (
    <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Search */}
      <div className="search-wrap">
        <span className="search-icon-wrap">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Topics search karo..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
        />
      </div>

      {/* Home link */}
      <div className="nav-section-label">Navigation</div>
      <div
        className={`nav-item ${activeSection === 'home' ? 'active' : ''}`}
        onClick={() => onNavigate('home')}
      >
        <div className="nav-icon-wrap">🏠</div>
        <span className="nav-item-title">Home</span>
      </div>

      {/* Topics */}
      <div className="nav-section-label" style={{ marginTop: 12 }}>Topics</div>
      {navItems.map(item => (
        <div
          key={item.id}
          className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
          onClick={() => onNavigate(item.id)}
        >
          <div className="nav-icon-wrap">{item.icon}</div>
          <span className="nav-item-title">{item.title}</span>
          <span className="nav-item-num">{item.num}</span>
        </div>
      ))}
    </nav>
  )
}
