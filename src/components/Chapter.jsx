export default function Chapter({ id, eyebrow, title, readTime, onMarkRead, markedRead, children }) {
  return (
    <section className="chapter" id={id}>
      <div className="chapter-header">
        <div className="chapter-eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        <div className="chapter-meta">
          <span className="read-time">⏱ {readTime}</span>
          <button
            className={`mark-read-btn${markedRead ? ' read' : ''}`}
            onClick={onMarkRead}
          >
            {markedRead ? '✓ Read' : 'Mark as read'}
          </button>
        </div>
      </div>
      {children}
    </section>
  )
}
