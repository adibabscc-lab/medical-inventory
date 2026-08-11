import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { NAV_SECTIONS } from './navConfig'

export default function Sidebar({ open }) {
  const { currentUser } = useAuth()
  const role = currentUser?.role

  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="sidebar-brand">
        <span className="logo-dot" />
        MediCare HMS
      </div>

      {NAV_SECTIONS.map((section) => {
        const items = section.items.filter((i) => i.roles.includes(role))
        if (items.length === 0) return null
        return (
          <div key={section.label}>
            <div className="sidebar-section-label">{section.label}</div>
            {items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              >
                <span className="icon">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        )
      })}

      <div className="sidebar-footer">
        MediCare HMS v1.0
        <br />
        Demo build · local data only
      </div>
    </aside>
  )
}
