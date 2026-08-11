import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import DataTable from '../components/common/DataTable'
import Badge from '../components/common/Badge'
import StatCard from '../components/common/StatCard'
import { formatCurrency, formatDate } from '../utils/storage'

export default function MyPortal() {
  const { currentUser } = useAuth()
  const { patients, doctors, appointments, admissions, bills, labBookings, labTests } = useData()

  const patientId = currentUser.linkedId
  const patient = patients.find((p) => p.id === patientId)

  const myAppointments = appointments.filter((a) => a.patientId === patientId)
  const myAdmissions = admissions.filter((a) => a.patientId === patientId)
  const myBills = bills.filter((b) => b.patientId === patientId)
  const myLabBookings = labBookings.filter((l) => l.patientId === patientId)

  function doctorName(id) { return doctors.find((d) => d.id === id)?.name || id }
  function testName(id) { return labTests.find((t) => t.id === id)?.name || id }

  const pendingDue = myBills.filter((b) => b.paymentStatus === 'Pending').reduce((s, b) => s + b.total, 0)

  if (!patient) {
    return <div className="card">Your patient profile could not be found. Please contact the front desk.</div>
  }

  return (
    <div>
      <div className="card">
        <div className="card-header"><div className="card-title">Welcome, {patient.name}</div></div>
        <div className="grid-3">
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>UHID</div><strong>{patient.id}</strong></div>
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>Blood Group</div><strong>{patient.bloodGroup}</strong></div>
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>Registered On</div><strong>{formatDate(patient.registeredOn)}</strong></div>
        </div>
      </div>

      <div className="stat-grid">
        <StatCard icon="📅" label="My Appointments" value={myAppointments.length} />
        <StatCard icon="🏨" label="Admissions on Record" value={myAdmissions.length} />
        <StatCard icon="🧪" label="Lab Bookings" value={myLabBookings.length} />
        <StatCard icon="💰" label="Amount Due" value={formatCurrency(pendingDue)} />
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">My Appointments</div></div>
        <DataTable
          columns={[
            { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'time', label: 'Time' },
            { key: 'reason', label: 'Reason' },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
          ]}
          rows={myAppointments}
        />
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Lab Test Reports</div></div>
        <DataTable
          columns={[
            { key: 'test', label: 'Test', render: (r) => testName(r.testId) },
            { key: 'bookingDate', label: 'Booked On', render: (r) => formatDate(r.bookingDate) },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
            { key: 'result', label: 'Result', render: (r) => r.result || '—' },
          ]}
          rows={myLabBookings}
        />
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">My Bills</div></div>
        <DataTable
          columns={[
            { key: 'id', label: 'Bill No.' },
            { key: 'type', label: 'Type' },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'total', label: 'Amount', render: (r) => formatCurrency(r.total) },
            { key: 'paymentStatus', label: 'Status', render: (r) => <Badge text={r.paymentStatus} /> },
          ]}
          rows={myBills}
        />
      </div>
    </div>
  )
}
