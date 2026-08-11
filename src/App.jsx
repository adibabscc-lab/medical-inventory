import React from 'react'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import ProtectedRoute from './components/layout/ProtectedRoute'
import { useAuth } from './context/AuthContext'

import Login from './pages/auth/Login'
import Dashboard from './pages/Dashboard'
import MyPortal from './pages/MyPortal'

import PatientList from './pages/patients/PatientList'
import PatientProfile from './pages/patients/PatientProfile'

import DoctorList from './pages/doctors/DoctorList'
import AppointmentList from './pages/appointments/AppointmentList'
import BedManagement from './pages/beds/BedManagement'
import AdmissionList from './pages/admission/AdmissionList'
import PharmacyList from './pages/pharmacy/PharmacyList'
import LabList from './pages/lab/LabList'
import BillingList from './pages/billing/BillingList'
import StaffList from './pages/staff/StaffList'
import Reports from './pages/reports/Reports'

function homeRoute(user) {
  if (!user) return '/login'
  return user.role === 'patient' ? '/my-portal' : '/dashboard'
}

export default function App() {
  const { currentUser } = useAuth()

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={currentUser ? <Navigate to={homeRoute(currentUser)} replace /> : <Login />} />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-portal" element={<MyPortal />} />
          <Route path="/patients" element={<PatientList />} />
          <Route path="/patients/:id" element={<PatientProfile />} />
          <Route path="/doctors" element={<DoctorList />} />
          <Route path="/appointments" element={<AppointmentList />} />
          <Route path="/beds" element={<BedManagement />} />
          <Route path="/admissions" element={<AdmissionList />} />
          <Route path="/pharmacy" element={<PharmacyList />} />
          <Route path="/lab" element={<LabList />} />
          <Route path="/billing" element={<BillingList />} />
          <Route path="/staff" element={<StaffList />} />
          <Route path="/reports" element={<Reports />} />
        </Route>

        <Route path="/" element={<Navigate to={homeRoute(currentUser)} replace />} />
        <Route path="*" element={<Navigate to={homeRoute(currentUser)} replace />} />
      </Routes>
    </HashRouter>
  )
}
