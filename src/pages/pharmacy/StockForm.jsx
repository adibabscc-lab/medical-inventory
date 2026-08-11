import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { todayISO } from '../../utils/storage'

// mode: 'Purchase' (add stock) or 'Sale' (issue/deduct stock)
export default function StockForm({ medicine, mode, onDone }) {
  const { patients, addItem, updateItem } = useData()
  const [quantity, setQuantity] = useState(1)
  const [patientId, setPatientId] = useState(patients[0]?.id || '')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const qty = Number(quantity)
    if (!qty || qty <= 0) { setError('Enter a valid quantity.'); return }
    if (mode === 'Sale' && qty > medicine.stock) { setError('Not enough stock available.'); return }

    const amount = qty * medicine.price
    addItem('medicineTransactions', {
      medicineId: medicine.id, type: mode, quantity: qty, date: todayISO(), amount,
      ...(mode === 'Sale' ? { patientId } : {}),
    })
    updateItem('medicines', medicine.id, {
      stock: mode === 'Purchase' ? medicine.stock + qty : medicine.stock - qty,
    })

    if (mode === 'Sale' && patientId) {
      addItem('bills', {
        patientId, type: 'OPD', date: todayISO(),
        items: [{ description: `Medicine - ${medicine.name} x${qty}`, amount }],
        total: amount, paymentStatus: 'Pending',
      })
    }
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="text-muted" style={{ marginTop: 0 }}>
        {mode === 'Purchase' ? 'Add new stock for' : 'Issue / sell'} <strong>{medicine.name}</strong> (current stock: {medicine.stock})
      </p>
      <div className="form-grid">
        <div className="field">
          <label>Quantity *</label>
          <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        </div>
        {mode === 'Sale' && (
          <div className="field">
            <label>Patient</label>
            <select value={patientId} onChange={(e) => setPatientId(e.target.value)}>
              {patients.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
            </select>
          </div>
        )}
      </div>
      <p className="helper-text">Total amount: ₹{(Number(quantity) || 0) * medicine.price}</p>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">{mode === 'Purchase' ? 'Add Stock' : 'Confirm Sale'}</button>
      </div>
    </form>
  )
}
