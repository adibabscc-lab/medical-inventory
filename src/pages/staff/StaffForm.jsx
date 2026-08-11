import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO } from '../../utils/storage'

const ROLES = ['Nurse', 'Receptionist', 'Pharmacist', 'Lab Technician', 'Other']

export default function StaffForm({ initial, onDone }) {
  const { addItem, updateItem } = useData()
  const [form, setForm] = useState(
    initial || { name: '', role: 'Nurse', department: '', phone: '', joinDate: todayISO(), status: 'Active' }
  )
  const [error, setError] = useState('')
  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.department.trim()) { setError('Name and department are required.'); return }
    if (initial) updateItem('staff', initial.id, form)
    else addItem('staff', form)
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label>Full Name *</label>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} />
        </div>
        <div className="field">
          <label>Role *</label>
          <select value={form.role} onChange={(e) => update('role', e.target.value)}>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Department *</label>
          <input value={form.department} onChange={(e) => update('department', e.target.value)} />
        </div>
        <div className="field">
          <label>Phone</label>
          <input value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="field">
          <label>Joining Date</label>
          <input type="date" value={form.joinDate} onChange={(e) => update('joinDate', e.target.value)} />
        </div>
        <div className="field">
          <label>Status</label>
          <select value={form.status} onChange={(e) => update('status', e.target.value)}>
            <option>Active</option><option>On Leave</option><option>Inactive</option>
          </select>
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">{initial ? 'Save Changes' : 'Add Staff Member'}</button>
      </div>
    </form>
  )
}
