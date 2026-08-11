import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO, genId } from '../../utils/storage'

export default function InvoiceForm({ onDone }) {
  const { patients, addItem } = useData()
  const [patientId, setPatientId] = useState(patients[0]?.id || '')
  const [type, setType] = useState('OPD')
  const [date, setDate] = useState(todayISO())
  const [items, setItems] = useState([{ id: genId('LI'), description: 'Consultation charges', amount: '' }])
  const [error, setError] = useState('')

  function updateItemRow(id, key, value) {
    setItems((rows) => rows.map((r) => (r.id === id ? { ...r, [key]: value } : r)))
  }
  function addRow() { setItems((rows) => [...rows, { id: genId('LI'), description: '', amount: '' }]) }
  function removeRow(id) { setItems((rows) => rows.filter((r) => r.id !== id)) }

  const total = items.reduce((s, r) => s + (Number(r.amount) || 0), 0)

  function handleSubmit(e) {
    e.preventDefault()
    const cleanItems = items.filter((r) => r.description.trim() && Number(r.amount) > 0)
    if (!patientId || cleanItems.length === 0) { setError('Select a patient and add at least one valid charge item.'); return }
    addItem('bills', {
      patientId, type, date,
      items: cleanItems.map(({ description, amount }) => ({ description, amount: Number(amount) })),
      total: cleanItems.reduce((s, r) => s + Number(r.amount), 0),
      paymentStatus: 'Pending',
    })
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label>Patient *</label>
          <select value={patientId} onChange={(e) => setPatientId(e.target.value)}>
            {patients.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
          </select>
        </div>
        <div className="field">
          <label>Bill Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>OPD</option><option>Admission</option><option>Lab</option><option>Other</option>
          </select>
        </div>
        <div className="field">
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>

      <div className="field full" style={{ marginTop: 10 }}>
        <label>Charge Items</label>
        {items.map((row) => (
          <div key={row.id} className="flex gap-8" style={{ marginBottom: 8 }}>
            <input style={{ flex: 3 }} placeholder="Description (e.g. Consultation charges)" value={row.description} onChange={(e) => updateItemRow(row.id, 'description', e.target.value)} />
            <input style={{ flex: 1 }} type="number" min="0" placeholder="Amount" value={row.amount} onChange={(e) => updateItemRow(row.id, 'amount', e.target.value)} />
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => removeRow(row.id)}>✕</button>
          </div>
        ))}
        <button type="button" className="btn btn-secondary btn-sm" onClick={addRow}>+ Add Line Item</button>
      </div>

      <div className="flex-between" style={{ marginTop: 14, fontSize: 16 }}>
        <strong>Total</strong>
        <strong>₹{total.toLocaleString('en-IN')}</strong>
      </div>

      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">Create Invoice</button>
      </div>
    </form>
  )
}
