import { useState } from 'react'

function AccItem({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`acc-item${open ? ' open' : ''}`}>
      <div className="acc-head" onClick={() => setOpen(o => !o)}>
        <span>{title}</span>
        <span className="acc-icon">{open ? '−' : '+'}</span>
      </div>
      {open && <div className="acc-body">{children}</div>}
    </div>
  )
}

export default function Accordion({ items }) {
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <AccItem key={i} title={item.title} defaultOpen={item.defaultOpen}>
          {item.content}
        </AccItem>
      ))}
    </div>
  )
}

export { AccItem }
