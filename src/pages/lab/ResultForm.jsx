import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO } from '../../utils/storage'

export default function ResultForm({ booking, onDone }) {
  const { labTests, updateItem, addItem, bills } = useData()
  const test = labTests.find((t) => t.id === booking.testId)
  const [result, setResult] = useState(booking.result || '')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!result.trim()) { setError('Please enter the result / findings.'); return }
    updateItem('labBookings', booking.id, { status: 'Report Ready', result, reportDate: todayISO() })

    const alreadyBilled = bills.some((b) => b.type === 'Lab' && b.labBookingId === booking.id)
    if (!alreadyBilled && test) {
      addItem('bills', {
        patientId: booking.patientId, type: 'Lab', date: todayISO(), labBookingId: booking.id,
        items: [{ description: `Lab Test - ${test.name}`, amount: test.price }],
        total: test.price, paymentStatus: 'Pending',
      })
    }
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="text-muted" style={{ marginTop: 0 }}>Test: <strong>{test?.name}</strong></p>
      <div className="field full">
        <label>Result / Findings *</label>
        <textarea value={result} onChange={(e) => setResult(e.target.value)} rows={4} />
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">Save & Mark Report Ready</button>
      </div>
    </form>
  )
}
