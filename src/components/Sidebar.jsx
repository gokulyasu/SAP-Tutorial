import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

// chapterMap: { '/abap': [{num:'01', title:'Data Types'}, ...], ... }
import { chapterMap } from '../data/chapters'

export default function Sidebar({ open, onClose }) {
  const location = useLocation()
  const [activeChapter, setActiveChapter] = useState('ch-1')
  const chapters = chapterMap[location.pathname] || []

  // Scroll spy
  useEffect(() => {
    const sections = document.querySelectorAll('section.chapter[id]')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveChapter(e.target.id)
        })
      },
      { rootMargin: '-60px 0px -70% 0px' }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [location.pathname])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    onClose?.()
  }

  return (
    <>
      <div className={`sidebar-overlay${open ? ' open' : ''}`} onClick={onClose} />
      <aside id="sidebar" className={`sidebar${open ? ' open' : ''}`}>
        <div className="sidebar-inner">
          <div className="sidebar-label">
            {chapters.length ? chapters[0]?.module + ' Chapters' : 'Chapters'}
          </div>
          {chapters.map(ch => (
            <div
              key={ch.id}
              className={`nav-chapter${activeChapter === ch.id ? ' active' : ''}`}
            >
              <div
                className={`nav-chapter-head${activeChapter === ch.id ? ' active' : ''}`}
                tabIndex={0}
                onClick={() => scrollTo(ch.id)}
                onKeyDown={e => e.key === 'Enter' && scrollTo(ch.id)}
              >
                <span className="nav-chapter-num">{ch.num}</span>
                <span className="nav-chapter-title">{ch.title}</span>
                <span className="nav-chapter-arrow">▶</span>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  )
}
