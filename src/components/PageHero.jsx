export default function PageHero({ eyebrow, title, description, tags = [] }) {
  return (
    <div className="page-hero">
      <div className="page-hero-eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="page-hero-tags">
        {tags.map(({ label, type }) => (
          <span key={label} className={`tag tag-${type || 'default'}`}>{label}</span>
        ))}
      </div>
    </div>
  )
}
