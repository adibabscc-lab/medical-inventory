import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { formatDate } from '../../utils/storage'
import AppointmentForm from './AppointmentForm'

const STATUSES = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled']

export default function AppointmentList() {
  const { appointments, patients, doctors, updateItem, removeItem } = useData()
  const { currentUser } = useAuth()
  const [status, setStatus] = useState('All')
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const canEdit = ['admin', 'receptionist'].includes(currentUser.role)
  const canChangeStatus = ['admin', 'receptionist', 'doctor', 'nurse'].includes(currentUser.role)

  function patientName(id) { return patients.find((p) => p.id === id)?.name || id }
  function doctorName(id) { return doctors.find((d) => d.id === id)?.name || id }

  let visible = appointments
  if (currentUser.role === 'doctor') visible = visible.filter((a) => a.doctorId === currentUser.linkedId)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return visible
      .filter((a) => status === 'All' || a.status === status)
      .filter((a) => !q || patientName(a.patientId).toLowerCase().includes(q) || doctorName(a.doctorId).toLowerCase().includes(q))
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, status, query])

  function handleDelete(a) {
    if (window.confirm('Cancel and remove this appointment record?')) removeItem('appointments', a.id)
  }

  return (
    <div>
      <PageHeader
        title="Appointments"
        subtitle={`${visible.length} appointment(s)`}
        action={canEdit && <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true) }}>+ Book Appointment</button>}
      />

      <div className="search-bar">
        <input placeholder="Search by patient or doctor…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="card">
        <DataTable
          columns={[
            { key: 'patient', label: 'Patient', render: (r) => patientName(r.patientId) },
            { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'time', label: 'Time' },
            { key: 'reason', label: 'Reason' },
            {
              key: 'status', label: 'Status', render: (r) => canChangeStatus ? (
                <select
                  value={r.status}
                  onChange={(e) => updateItem('appointments', r.id, { status: e.target.value })}
                  style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', fontSize: 12.5 }}
                >
                  <option>Pending</option><option>Confirmed</option><option>Completed</option><option>Cancelled</option>
                </select>
              ) : <Badge text={r.status} />
            },
            ...(canEdit ? [{
              key: 'actions', label: 'Actions', render: (r) => (
                <div className="row-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => { setEditing(r); setShowForm(true) }}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r)}>Delete</button>
                </div>
              )
            }] : []),
          ]}
          rows={filtered}
          emptyText="No appointments found."
        />
      </div>

      {showForm && (
        <Modal title={editing ? 'Edit Appointment' : 'Book New Appointment'} onClose={() => setShowForm(false)}>
          <AppointmentForm initial={editing} onDone={() => setShowForm(false)} />
        </Modal>
      )}
    </div>
  )
}
