import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO } from '../../utils/storage'

export default function AppointmentForm({ initial, onDone }) {
  const { patients, doctors, addItem, updateItem } = useData()
  const [form, setForm] = useState(
    initial || {
      patientId: patients[0]?.id || '', doctorId: doctors[0]?.id || '',
      date: todayISO(), time: '10:00', reason: '', status: 'Pending',
    }
  )
  const [error, setError] = useState('')

  function update(key, value) { setForm((f) => ({ ...f, [key]: value })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.patientId || !form.doctorId || !form.date || !form.time) {
      setError('Patient, doctor, date and time are required.')
      return
    }
    if (initial) updateItem('appointments', initial.id, form)
    else addItem('appointments', { ...form, createdOn: todayISO() })
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label>Patient *</label>
          <select value={form.patientId} onChange={(e) => update('patientId', e.target.value)}>
            {patients.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
          </select>
        </div>
        <div className="field">
          <label>Doctor *</label>
          <select value={form.doctorId} onChange={(e) => update('doctorId', e.target.value)}>
            {doctors.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialization}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Date *</label>
          <input type="date" value={form.date} onChange={(e) => update('date', e.target.value)} />
        </div>
        <div className="field">
          <label>Time *</label>
          <input type="time" value={form.time} onChange={(e) => update('time', e.target.value)} />
        </div>
        <div className="field full">
          <label>Reason for Visit</label>
          <input value={form.reason} onChange={(e) => update('reason', e.target.value)} placeholder="e.g. Routine checkup" />
        </div>
        <div className="field">
          <label>Status</label>
          <select value={form.status} onChange={(e) => update('status', e.target.value)}>
            <option>Pending</option><option>Confirmed</option><option>Completed</option><option>Cancelled</option>
          </select>
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">{initial ? 'Save Changes' : 'Book Appointment'}</button>
      </div>
    </form>
  )
}
