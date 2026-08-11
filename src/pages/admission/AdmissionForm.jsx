import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO } from '../../utils/storage'

export default function AdmissionForm({ onDone }) {
  const { patients, doctors, beds, addItem, updateItem } = useData()
  const availableBeds = beds.filter((b) => b.status === 'Available')
  const [form, setForm] = useState({
    patientId: patients[0]?.id || '', doctorId: doctors[0]?.id || '',
    bedId: availableBeds[0]?.id || '', admitDate: todayISO(), reason: '',
  })
  const [error, setError] = useState('')

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.patientId || !form.doctorId || !form.bedId || !form.reason.trim()) {
      setError('All fields are required.')
      return
    }
    addItem('admissions', { ...form, status: 'Admitted', dischargeDate: null, dischargeSummary: '' })
    updateItem('beds', form.bedId, { status: 'Occupied' })
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      {availableBeds.length === 0 && <div className="error-text" style={{ marginBottom: 10 }}>No beds are currently available.</div>}
      <div className="form-grid">
        <div className="field">
          <label>Patient *</label>
          <select value={form.patientId} onChange={(e) => update('patientId', e.target.value)}>
            {patients.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
          </select>
        </div>
        <div className="field">
          <label>Assigned Doctor *</label>
          <select value={form.doctorId} onChange={(e) => update('doctorId', e.target.value)}>
            {doctors.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialization}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Assigned Bed / Room *</label>
          <select value={form.bedId} onChange={(e) => update('bedId', e.target.value)}>
            {availableBeds.map((b) => <option key={b.id} value={b.id}>{b.roomNumber} — {b.type} (₹{b.chargePerDay}/day)</option>)}
          </select>
        </div>
        <div className="field">
          <label>Admission Date *</label>
          <input type="date" value={form.admitDate} onChange={(e) => update('admitDate', e.target.value)} />
        </div>
        <div className="field full">
          <label>Reason for Admission *</label>
          <textarea value={form.reason} onChange={(e) => update('reason', e.target.value)} />
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={availableBeds.length === 0}>Admit Patient</button>
      </div>
    </form>
  )
}
