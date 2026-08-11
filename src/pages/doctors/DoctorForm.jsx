import React, { useState } from 'react'
import { useData } from '../../context/DataContext'

export default function DoctorForm({ initial, onDone }) {
  const { addItem, updateItem } = useData()
  const [form, setForm] = useState(
    initial || {
      name: '', specialization: '', department: '', phone: '', email: '',
      consultationFee: '', availability: '', status: 'Active',
    }
  )
  const [error, setError] = useState('')

  function update(key, value) { setForm((f) => ({ ...f, [key]: value })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.specialization.trim() || !form.department.trim()) {
      setError('Name, specialization and department are required.')
      return
    }
    const payload = { ...form, consultationFee: Number(form.consultationFee) || 0 }
    if (initial) updateItem('doctors', initial.id, payload)
    else addItem('doctors', payload)
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label>Doctor Name *</label>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Dr. Full Name" />
        </div>
        <div className="field">
          <label>Specialization *</label>
          <input value={form.specialization} onChange={(e) => update('specialization', e.target.value)} placeholder="e.g. Cardiologist" />
        </div>
        <div className="field">
          <label>Department *</label>
          <input value={form.department} onChange={(e) => update('department', e.target.value)} placeholder="e.g. Cardiology" />
        </div>
        <div className="field">
          <label>Consultation Fee (₹)</label>
          <input type="number" min="0" value={form.consultationFee} onChange={(e) => update('consultationFee', e.target.value)} />
        </div>
        <div className="field">
          <label>Phone</label>
          <input value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="field">
          <label>Email</label>
          <input value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="field full">
          <label>Availability</label>
          <input value={form.availability} onChange={(e) => update('availability', e.target.value)} placeholder="e.g. Mon-Sat, 9:00 AM - 2:00 PM" />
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
        <button type="submit" className="btn btn-primary">{initial ? 'Save Changes' : 'Add Doctor'}</button>
      </div>
    </form>
  )
}
