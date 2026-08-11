import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { isRouteAllowed } from './navConfig'

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth()
  const location = useLocation()

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (!isRouteAllowed(location.pathname, currentUser.role)) {
    return (
      <div className="access-denied">
        <div className="code">403</div>
        <h2>Access restricted</h2>
        <p>Your role ({currentUser.role}) doesn't have permission to view this page.</p>
      </div>
    )
  }

  return children
}
