import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO, formatCurrency } from '../../utils/storage'

export default function DischargeForm({ admission, onDone }) {
  const { beds, doctors, addItem, updateItem } = useData()
  const bed = beds.find((b) => b.id === admission.bedId)
  const doctor = doctors.find((d) => d.id === admission.doctorId)

  const days = Math.max(1, Math.ceil((new Date(todayISO()) - new Date(admission.admitDate)) / 86400000) || 1)
  const roomCharges = (bed?.chargePerDay || 0) * days

  const [dischargeDate, setDischargeDate] = useState(todayISO())
  const [summary, setSummary] = useState('')
  const [doctorCharges, setDoctorCharges] = useState(500)
  const [otherCharges, setOtherCharges] = useState(0)

  const total = roomCharges + Number(doctorCharges || 0) + Number(otherCharges || 0)

  function handleSubmit(e) {
    e.preventDefault()
    updateItem('admissions', admission.id, {
      status: 'Discharged', dischargeDate, dischargeSummary: summary,
    })
    updateItem('beds', admission.bedId, { status: 'Available' })
    addItem('bills', {
      patientId: admission.patientId,
      type: 'Admission',
      date: dischargeDate,
      admissionId: admission.id,
      items: [
        { description: `Room charges (${days} day(s) x ${bed?.type} @ ${formatCurrency(bed?.chargePerDay)})`, amount: roomCharges },
        { description: `Doctor charges — ${doctor?.name || ''}`, amount: Number(doctorCharges) || 0 },
        ...(Number(otherCharges) > 0 ? [{ description: 'Other charges', amount: Number(otherCharges) }] : []),
      ],
      total,
      paymentStatus: 'Pending',
    })
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label>Discharge Date</label>
          <input type="date" value={dischargeDate} onChange={(e) => setDischargeDate(e.target.value)} />
        </div>
        <div className="field">
          <label>Length of Stay</label>
          <input value={`${days} day(s)`} disabled />
        </div>
        <div className="field full">
          <label>Discharge Summary</label>
          <textarea value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Diagnosis, treatment given, follow-up advice…" />
        </div>
        <div className="field">
          <label>Doctor Charges (₹)</label>
          <input type="number" min="0" value={doctorCharges} onChange={(e) => setDoctorCharges(e.target.value)} />
        </div>
        <div className="field">
          <label>Other Charges (₹)</label>
          <input type="number" min="0" value={otherCharges} onChange={(e) => setOtherCharges(e.target.value)} />
        </div>
      </div>

      <div className="card" style={{ background: '#f8fafc', marginTop: 6 }}>
        <div className="flex-between"><span>Room Charges ({days} day(s))</span><strong>{formatCurrency(roomCharges)}</strong></div>
        <div className="flex-between"><span>Doctor Charges</span><strong>{formatCurrency(doctorCharges)}</strong></div>
        <div className="flex-between"><span>Other Charges</span><strong>{formatCurrency(otherCharges)}</strong></div>
        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '8px 0' }} />
        <div className="flex-between" style={{ fontSize: 16 }}><span>Final Bill Total</span><strong>{formatCurrency(total)}</strong></div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">Discharge & Generate Bill</button>
      </div>
    </form>
  )
}
