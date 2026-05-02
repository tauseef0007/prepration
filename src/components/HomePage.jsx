export default function HomePage({ navItems, onNavigate }) {
  return (
    <div className="home">
      <div className="home-glow">🚀</div>

      <h1 className="home-title">DevOps Interview Guide</h1>

      <p className="home-subtitle">
        Kisi bhi topic par click karo — poori detail Hindi + English mein
        seedhi screen par aa jaayegi. Bilkul basics se, step by step.
      </p>

      <div className="topic-grid">
        {navItems.map(item => (
          <div
            key={item.id}
            className="topic-card"
            onClick={() => onNavigate(item.id)}
          >
            <span className="topic-card-icon">{item.icon}</span>
            <div className="topic-card-info">
              <span className="topic-card-num">{item.num}</span>
              <div className="topic-card-title">{item.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
