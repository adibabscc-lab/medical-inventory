import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import PageHeader from '../../components/common/PageHeader'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { formatDate, todayISO } from '../../utils/storage'
import StaffForm from './StaffForm'

const ROLES = ['All', 'Nurse', 'Receptionist', 'Pharmacist', 'Lab Technician', 'Other']

export default function StaffList() {
  const { staff, updateItem, removeItem } = useData()
  const [roleFilter, setRoleFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const today = todayISO()

  const filtered = roleFilter === 'All' ? staff : staff.filter((s) => s.role === roleFilter)

  function toggleAttendance(s) {
    const isPresent = s.lastAttendance === today
    updateItem('staff', s.id, { lastAttendance: isPresent ? null : today })
  }

  function handleDelete(s) {
    if (window.confirm(`Remove ${s.name} from staff records?`)) removeItem('staff', s.id)
  }

  return (
    <div>
      <PageHeader
        title="Staff Management"
        subtitle={`${staff.length} staff members`}
        action={<button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true) }}>+ Add Staff</button>}
      />

      <div className="search-bar">
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>

      <div className="card">
        <DataTable
          columns={[
            { key: 'name', label: 'Name' },
            { key: 'role', label: 'Role' },
            { key: 'department', label: 'Department' },
            { key: 'phone', label: 'Phone' },
            { key: 'joinDate', label: 'Joined', render: (r) => formatDate(r.joinDate) },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
            {
              key: 'attendance', label: "Today's Attendance", render: (r) => (
                <button
                  className={`btn btn-sm ${r.lastAttendance === today ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => toggleAttendance(r)}
                >
                  {r.lastAttendance === today ? 'Present ✓' : 'Mark Present'}
                </button>
              )
            },
            {
              key: 'actions', label: 'Actions', render: (r) => (
                <div className="row-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => { setEditing(r); setShowForm(true) }}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r)}>Delete</button>
                </div>
              )
            },
          ]}
          rows={filtered}
          emptyText="No staff members found."
        />
      </div>

      {showForm && (
        <Modal title={editing ? 'Edit Staff Member' : 'Add Staff Member'} onClose={() => setShowForm(false)}>
          <StaffForm initial={editing} onDone={() => setShowForm(false)} />
        </Modal>
      )}
    </div>
  )
}
