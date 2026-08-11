import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO } from '../../utils/storage'

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function PatientForm({ initial, onDone }) {
  const { addItem, updateItem } = useData()
  const [form, setForm] = useState(
    initial || {
      name: '', age: '', gender: 'Male', phone: '', address: '',
      bloodGroup: 'O+', emergencyContactName: '', emergencyContactPhone: '',
    }
  )
  const [error, setError] = useState('')

  function update(key, value) { setForm((f) => ({ ...f, [key]: value })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.age || !form.phone.trim()) {
      setError('Name, age and phone are required.')
      return
    }
    const payload = { ...form, age: Number(form.age) }
    if (initial) {
      updateItem('patients', initial.id, payload)
    } else {
      addItem('patients', { ...payload, registeredOn: todayISO() })
    }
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
          <label>Age *</label>
          <input type="number" min="0" value={form.age} onChange={(e) => update('age', e.target.value)} />
        </div>
        <div className="field">
          <label>Gender</label>
          <select value={form.gender} onChange={(e) => update('gender', e.target.value)}>
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <div className="field">
          <label>Blood Group</label>
          <select value={form.bloodGroup} onChange={(e) => update('bloodGroup', e.target.value)}>
            {BLOOD_GROUPS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Phone *</label>
          <input value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="field">
          <label>Address</label>
          <input value={form.address} onChange={(e) => update('address', e.target.value)} />
        </div>
        <div className="field">
          <label>Emergency Contact Name</label>
          <input value={form.emergencyContactName} onChange={(e) => update('emergencyContactName', e.target.value)} />
        </div>
        <div className="field">
          <label>Emergency Contact Phone</label>
          <input value={form.emergencyContactPhone} onChange={(e) => update('emergencyContactPhone', e.target.value)} />
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">{initial ? 'Save Changes' : 'Register Patient'}</button>
      </div>
    </form>
  )
}
