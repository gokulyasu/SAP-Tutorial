import { useState } from 'react'

export default function TabWrap({ tabs, children }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const panels = Array.isArray(children) ? children : [children]

  return (
    <div className="tab-wrap">
      <div className="tab-nav">
        {tabs.map((label, i) => (
          <button
            key={i}
            className={`tab-btn${activeIdx === i ? ' active' : ''}`}
            onClick={() => setActiveIdx(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="tab-body">
        {panels.map((panel, i) => (
          <div
            key={i}
            className={`tab-panel${activeIdx === i ? ' active' : ''}`}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  )
}
