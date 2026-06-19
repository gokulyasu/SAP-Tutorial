const ICONS = { tip: '💡', warn: '⚠️', danger: '❌', info: 'ℹ️' }

export default function Callout({ type = 'tip', title, children }) {
  return (
    <div className={`callout callout-${type}`}>
      <div className="callout-icon">{ICONS[type]}</div>
      <div className="callout-content">
        <strong>{title}</strong>
        {children}
      </div>
    </div>
  )
}
