import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import DataTable from '../../components/common/DataTable'
import Modal from '../../components/common/Modal'
import { formatDate, todayISO } from '../../utils/storage'
import PatientForm from './PatientForm'

export default function PatientList() {
  const { patients, removeItem } = useData()
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const canEdit = ['admin', 'receptionist', 'nurse'].includes(currentUser.role)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return patients
    return patients.filter(
      (p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.includes(q)
    )
  }, [patients, query])

  function handleDelete(p) {
    if (window.confirm(`Remove patient record for ${p.name}? This cannot be undone.`)) {
      removeItem('patients', p.id)
    }
  }

  return (
    <div>
      <PageHeader
        title="Patients"
        subtitle={`${patients.length} registered patients`}
        action={canEdit && (
          <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true) }}>
            + Register Patient
          </button>
        )}
      />

      <div className="search-bar">
        <input placeholder="Search by name, UHID or phone…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="card">
        <DataTable
          columns={[
            { key: 'id', label: 'UHID' },
            { key: 'name', label: 'Name' },
            { key: 'age', label: 'Age/Gender', render: (r) => `${r.age} / ${r.gender}` },
            { key: 'phone', label: 'Phone' },
            { key: 'bloodGroup', label: 'Blood Group' },
            { key: 'registeredOn', label: 'Registered', render: (r) => formatDate(r.registeredOn) },
            {
              key: 'actions', label: 'Actions', render: (r) => (
                <div className="row-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/patients/${r.id}`)}>View</button>
                  {canEdit && <button className="btn btn-secondary btn-sm" onClick={() => { setEditing(r); setShowForm(true) }}>Edit</button>}
                  {currentUser.role === 'admin' && <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r)}>Delete</button>}
                </div>
              )
            },
          ]}
          rows={filtered}
          emptyText="No patients match your search."
        />
      </div>

      {showForm && (
        <Modal title={editing ? 'Edit Patient' : 'Register New Patient'} onClose={() => setShowForm(false)}>
          <PatientForm
            initial={editing}
            onDone={() => setShowForm(false)}
          />
        </Modal>
      )}
    </div>
  )
}
