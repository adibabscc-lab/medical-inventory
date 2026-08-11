import React, { useState } from 'react'
import { useData } from '../../context/DataContext'

export default function MedicineForm({ initial, onDone }) {
  const { addItem, updateItem } = useData()
  const [form, setForm] = useState(
    initial || { name: '', category: 'Tablet', manufacturer: '', unit: 'Strip', price: '', stock: '', lowStockThreshold: 20, expiryDate: '' }
  )
  const [error, setError] = useState('')
  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.price || form.stock === '') { setError('Name, price and stock are required.'); return }
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock), lowStockThreshold: Number(form.lowStockThreshold) || 20 }
    if (initial) updateItem('medicines', initial.id, payload)
    else addItem('medicines', payload)
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field full">
          <label>Medicine Name *</label>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} />
        </div>
        <div className="field">
          <label>Category</label>
          <select value={form.category} onChange={(e) => update('category', e.target.value)}>
            <option>Tablet</option><option>Capsule</option><option>Syrup</option><option>Injection</option><option>Sachet</option><option>Ointment</option>
          </select>
        </div>
        <div className="field">
          <label>Unit</label>
          <select value={form.unit} onChange={(e) => update('unit', e.target.value)}>
            <option>Strip</option><option>Bottle</option><option>Vial</option><option>Piece</option><option>Box</option>
          </select>
        </div>
        <div className="field">
          <label>Manufacturer</label>
          <input value={form.manufacturer} onChange={(e) => update('manufacturer', e.target.value)} />
        </div>
        <div className="field">
          <label>Price per unit (₹) *</label>
          <input type="number" min="0" value={form.price} onChange={(e) => update('price', e.target.value)} />
        </div>
        <div className="field">
          <label>Current Stock *</label>
          <input type="number" min="0" value={form.stock} onChange={(e) => update('stock', e.target.value)} />
        </div>
        <div className="field">
          <label>Low Stock Threshold</label>
          <input type="number" min="0" value={form.lowStockThreshold} onChange={(e) => update('lowStockThreshold', e.target.value)} />
        </div>
        <div className="field">
          <label>Expiry Date</label>
          <input type="date" value={form.expiryDate} onChange={(e) => update('expiryDate', e.target.value)} />
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">{initial ? 'Save Changes' : 'Add Medicine'}</button>
      </div>
    </form>
  )
}
