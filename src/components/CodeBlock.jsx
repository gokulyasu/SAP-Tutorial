import { useState, useCallback } from 'react'

export default function CodeBlock({ lang, title, tags = [], children }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    const plainText = typeof children === 'string'
      ? children.replace(/<[^>]+>/g, '')
      : ''
    navigator.clipboard.writeText(plainText).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [children])

  return (
    <div className="code-wrap">
      <div className="code-header">
        <span className="code-lang">{lang}</span>
        <span className="code-title">{title}</span>
        {tags.map(t => (
          <span key={t} className={`tag tag-${t.toLowerCase().replace(/\s+/g,'-')}`}>{t}</span>
        ))}
        <button className="copy-btn" onClick={handleCopy}>
          {copied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>
      <pre dangerouslySetInnerHTML={{ __html: children }} />
    </div>
  )
}
