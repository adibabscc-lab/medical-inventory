import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, ROLE_LABELS } from '../../context/AuthContext'

const PAGE_TITLES = {
  '/dashboard': ['Dashboard', "Here's what's happening today"],
  '/my-portal': ['My Portal', 'Your appointments, admissions and bills'],
  '/patients': ['Patient Management', 'Registration, profiles & history'],
  '/doctors': ['Doctor Management', 'Specializations, departments & availability'],
  '/appointments': ['Appointment Management', 'Booking, status & history'],
  '/beds': ['Bed & Room Management', 'Occupancy & allocation'],
  '/admissions': ['Admission & Discharge', 'Admit, assign, discharge'],
  '/pharmacy': ['Pharmacy Management', 'Stock, purchase & sale'],
  '/lab': ['Laboratory Management', 'Bookings, samples & reports'],
  '/billing': ['Billing & Payments', 'Invoices & payment status'],
  '/staff': ['Staff Management', 'Nurses, receptionists, pharmacists & more'],
  '/reports': ['Reports', 'Operational & financial reports'],
}

export default function Topbar({ onToggleSidebar }) {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const path = '/' + window.location.hash.replace('#/', '').split('/')[0]
  const [title, subtitle] = PAGE_TITLES[path] || ['MediCare HMS', '']

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const initials = (currentUser?.name || '?')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="topbar">
      <div className="flex" style={{ gap: 12, alignItems: 'center' }}>
        <button className="btn btn-ghost btn-sm" style={{ display: 'none' }} id="sidebar-toggle" onClick={onToggleSidebar}>☰</button>
        <div className="topbar-title">
          {title}
          {subtitle && <span className="subtitle">{subtitle}</span>}
        </div>
      </div>
      <div className="topbar-user">
        <span className="role-chip">{ROLE_LABELS[currentUser?.role] || currentUser?.role}</span>
        <div className="avatar">{initials}</div>
        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{currentUser?.name}</div>
        <button className="btn btn-secondary btn-sm" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  )
}
