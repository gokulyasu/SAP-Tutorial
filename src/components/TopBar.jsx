import { useNavigate, useLocation } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { moduleConfig } from '../App'

export default function TopBar({ onHamburger }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const inputRef = useRef(null)

  // Keyboard shortcut: press / to focus search
  useEffect(() => {
    const handler = (e) => {
      if (e.key === '/' && e.target.tagName !== 'INPUT') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        setQuery('')
        setResults([])
        inputRef.current?.blur()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const handleSearch = (e) => {
    const q = e.target.value
    setQuery(q)
    if (!q.trim()) { setResults([]); return }
    // Search through all h2 headings on page
    const headings = Array.from(document.querySelectorAll('h2, h3, .nav-chapter-title'))
    const matches = headings
      .filter(el => el.textContent.toLowerCase().includes(q.toLowerCase()))
      .slice(0, 6)
      .map(el => ({ text: el.textContent, id: el.closest('[id]')?.id }))
    setResults(matches)
  }

  const goToResult = (id) => {
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setQuery('')
    setResults([])
  }

  const [searchOpen, setSearchOpen] = useState(false)

  const openSearch = () => {
    setSearchOpen(true)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  const closeSearch = () => {
    setSearchOpen(false)
    setQuery('')
    setResults([])
  }

  return (
    <header className="topbar">
      <button className="hamburger" id="hamburger" onClick={onHamburger} aria-label="Menu">
        <span/><span/><span/>
      </button>
      <div className={`topbar-logo${searchOpen ? ' topbar-logo--hidden' : ''}`} onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <span>SAP</span><span className="topbar-logo-sub">Technical Reference</span>
      </div>
      <div className={`topbar-search${searchOpen ? ' topbar-search--open' : ''}`}>
        <button className="search-trigger" aria-label="Search" onClick={openSearch}>⌕</button>
        <span className="search-icon">⌕</span>
        <input
          ref={inputRef}
          type="text"
          id="search-input"
          placeholder="Search topics… (press /)"
          autoComplete="off"
          value={query}
          onChange={handleSearch}
          onBlur={() => { if (!query) closeSearch() }}
        />
        {searchOpen && (
          <button className="search-close" onClick={closeSearch} aria-label="Close search">✕</button>
        )}
        {results.length > 0 && (
          <div className="search-results open">
            {results.map((r, i) => (
              <div key={i} className="search-result-item" onClick={() => { goToResult(r.id); closeSearch() }}>
                {r.text}
              </div>
            ))}
          </div>
        )}
      </div>
      <nav className="topbar-modules">
        <button
          className={`module-btn${location.pathname === '/' ? ' active' : ''}`}
          onClick={() => navigate('/')}
        >Home</button>
        {moduleConfig.map(m => (
          <button
            key={m.id}
            className={`module-btn${location.pathname === m.path ? ' active' : ''}`}
            style={{ '--module-color': m.color }}
            onClick={() => navigate(m.path)}
          >
            {m.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
