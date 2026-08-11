import React, { createContext, useContext, useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage'
import { seedUsers } from '../data/seed'

const AuthContext = createContext(null)

export const ROLE_LABELS = {
  admin: 'Admin',
  doctor: 'Doctor',
  nurse: 'Nurse',
  receptionist: 'Receptionist',
  pharmacist: 'Pharmacist',
  labtech: 'Lab Technician',
  patient: 'Patient',
}

export function AuthProvider({ children }) {
  const [users] = useState(() => loadFromStorage('users', seedUsers))
  const [currentUser, setCurrentUser] = useState(() => loadFromStorage('session', null))

  useEffect(() => {
    saveToStorage('users', users)
  }, [users])

  useEffect(() => {
    saveToStorage('session', currentUser)
  }, [currentUser])

  function login(username, password) {
    const found = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    )
    if (found) {
      setCurrentUser(found)
      return { success: true, user: found }
    }
    return { success: false, message: 'Invalid username or password' }
  }

  function logout() {
    setCurrentUser(null)
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, users }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
