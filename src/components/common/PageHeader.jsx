import React from 'react'

export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex-between" style={{ marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 22 }}>{title}</h2>
        {subtitle && <div className="text-muted" style={{ fontSize: 13.5, marginTop: 3 }}>{subtitle}</div>}
      </div>
      {action}
    </div>
  )
}
