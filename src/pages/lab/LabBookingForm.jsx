import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO } from '../../utils/storage'

export default function LabBookingForm({ onDone }) {
  const { patients, doctors, labTests, addItem } = useData()
  const [form, setForm] = useState({
    patientId: patients[0]?.id || '', doctorId: doctors[0]?.id || '',
    testId: labTests[0]?.id || '', bookingDate: todayISO(),
  })
  const [error, setError] = useState('')

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.patientId || !form.doctorId || !form.testId) { setError('All fields are required.'); return }
    addItem('labBookings', { ...form, status: 'Pending', result: '', reportDate: null })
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
          <label>Referring Doctor *</label>
          <select value={form.doctorId} onChange={(e) => update('doctorId', e.target.value)}>
            {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div className="field full">
          <label>Test *</label>
          <select value={form.testId} onChange={(e) => update('testId', e.target.value)}>
            {labTests.map((t) => <option key={t.id} value={t.id}>{t.name} — ₹{t.price}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Booking Date</label>
          <input type="date" value={form.bookingDate} onChange={(e) => update('bookingDate', e.target.value)} />
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">Book Test</button>
      </div>
    </form>
  )
}
