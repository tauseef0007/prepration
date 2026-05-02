export default function ContentPage({ sectionId, html, navItem, onBack }) {
  if (!navItem) return null

  return (
    <div className="content-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span className="bc-link" onClick={onBack}>🏠 Home</span>
        <span className="bc-sep">›</span>
        <span>{navItem.icon} {navItem.title}</span>
      </div>

      {/* Title */}
      <div className="content-header">
        <h1 className="content-title">
          <span className="title-icon">{navItem.icon}</span>
          {navItem.title}
        </h1>
      </div>
      <div className="content-divider" />

      {/* Content */}
      <div
        className="content-body"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
