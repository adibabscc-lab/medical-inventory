import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { formatCurrency } from '../../utils/storage'
import DoctorForm from './DoctorForm'

export default function DoctorList() {
  const { doctors, appointments, removeItem } = useData()
  const { currentUser } = useAuth()
  const [query, setQuery] = useState('')
  const [dept, setDept] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const canEdit = currentUser.role === 'admin'
  const departments = ['All', ...new Set(doctors.map((d) => d.department))]

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const q = query.trim().toLowerCase()
      const matchesQ = !q || d.name.toLowerCase().includes(q) || d.specialization.toLowerCase().includes(q)
      const matchesDept = dept === 'All' || d.department === dept
      return matchesQ && matchesDept
    })
  }, [doctors, query, dept])

  function apptCount(doctorId) { return appointments.filter((a) => a.doctorId === doctorId).length }

  function handleDelete(d) {
    if (window.confirm(`Remove ${d.name} from doctor roster?`)) removeItem('doctors', d.id)
  }

  return (
    <div>
      <PageHeader
        title="Doctors"
        subtitle={`${doctors.length} doctors on staff`}
        action={canEdit && <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true) }}>+ Add Doctor</button>}
      />

      <div className="search-bar">
        <input placeholder="Search by name or specialization…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={dept} onChange={(e) => setDept(e.target.value)}>
          {departments.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>

      <div className="card">
        <DataTable
          columns={[
            { key: 'name', label: 'Name' },
            { key: 'specialization', label: 'Specialization' },
            { key: 'department', label: 'Department' },
            { key: 'availability', label: 'Availability' },
            { key: 'fee', label: 'Fee', render: (r) => formatCurrency(r.consultationFee) },
            { key: 'appts', label: 'Appointments', render: (r) => apptCount(r.id) },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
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
          emptyText="No doctors match your filters."
        />
      </div>

      {showForm && (
        <Modal title={editing ? 'Edit Doctor' : 'Add New Doctor'} onClose={() => setShowForm(false)}>
          <DoctorForm initial={editing} onDone={() => setShowForm(false)} />
        </Modal>
      )}
    </div>
  )
}
