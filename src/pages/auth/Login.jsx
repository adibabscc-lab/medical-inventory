import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, ROLE_LABELS } from '../../context/AuthContext'
import { seedUsers } from '../../data/seed'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const result = login(username, password)
    if (result.success) {
      navigate(result.user.role === 'patient' ? '/my-portal' : '/dashboard')
    } else {
      setError(result.message)
    }
  }

  function fillDemo(user) {
    setUsername(user.username)
    setPassword(user.password)
    setError('')
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🏥 MediCare HMS</div>
        <div className="login-sub">Hospital Management System</div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="e.g. admin" autoFocus />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          {error && <div className="error-text">{error}</div>}
          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 12 }}>
            Sign in
          </button>
        </form>

        <details className="demo-accounts">
          <summary>View demo accounts (click to autofill)</summary>
          <div className="demo-grid">
            {seedUsers.map((u) => (
              <div key={u.id} className="demo-item" onClick={() => fillDemo(u)}>
                <span>{ROLE_LABELS[u.role]}</span>
                <strong>{u.username}</strong>
              </div>
            ))}
          </div>
          <div className="helper-text" style={{ marginTop: 8 }}>Password for every demo account: <code>password123</code></div>
        </details>
      </div>
    </div>
  )
}
