import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { formatCurrency } from '../../utils/storage'

const ROOM_TYPES = ['General', 'Semi-Private', 'Private', 'ICU']

function BedForm({ onDone }) {
  const { addItem } = useData()
  const [form, setForm] = useState({ roomNumber: '', type: 'General', chargePerDay: '', status: 'Available' })
  const [error, setError] = useState('')

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.roomNumber.trim() || !form.chargePerDay) { setError('Room number and charge are required.'); return }
    addItem('beds', { ...form, chargePerDay: Number(form.chargePerDay) })
    onDone()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label>Room / Bed Number *</label>
          <input value={form.roomNumber} onChange={(e) => update('roomNumber', e.target.value)} placeholder="e.g. 105 or ICU-3" />
        </div>
        <div className="field">
          <label>Room Type</label>
          <select value={form.type} onChange={(e) => update('type', e.target.value)}>
            {ROOM_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Charge / Day (₹) *</label>
          <input type="number" min="0" value={form.chargePerDay} onChange={(e) => update('chargePerDay', e.target.value)} />
        </div>
        <div className="field">
          <label>Status</label>
          <select value={form.status} onChange={(e) => update('status', e.target.value)}>
            <option>Available</option><option>Occupied</option>
          </select>
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary">Add Bed</button>
      </div>
    </form>
  )
}

export default function BedManagement() {
  const { beds, admissions, patients, removeItem } = useData()
  const { currentUser } = useAuth()
  const [typeFilter, setTypeFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)

  const canEdit = ['admin', 'receptionist'].includes(currentUser.role)

  const stats = useMemo(() => {
    const available = beds.filter((b) => b.status === 'Available').length
    const occupied = beds.filter((b) => b.status === 'Occupied').length
    return { total: beds.length, available, occupied }
  }, [beds])

  const filtered = typeFilter === 'All' ? beds : beds.filter((b) => b.type === typeFilter)

  function occupantName(bedId) {
    const admission = admissions.find((a) => a.bedId === bedId && a.status === 'Admitted')
    if (!admission) return null
    return patients.find((p) => p.id === admission.patientId)?.name || admission.patientId
  }

  function handleDelete(b) {
    if (b.status === 'Occupied') { alert('Cannot remove an occupied bed.'); return }
    if (window.confirm(`Remove bed/room ${b.roomNumber}?`)) removeItem('beds', b.id)
  }

  return (
    <div>
      <PageHeader
        title="Bed & Room Management"
        subtitle="Track occupancy across all room types"
        action={canEdit && <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Add Bed / Room</button>}
      />

      <div className="stat-grid">
        <StatCard icon="🛏️" label="Total Beds" value={stats.total} />
        <StatCard icon="✅" label="Available" value={stats.available} />
        <StatCard icon="🔴" label="Occupied" value={stats.occupied} />
        <StatCard icon="📈" label="Occupancy Rate" value={`${stats.total ? Math.round((stats.occupied / stats.total) * 100) : 0}%`} />
      </div>

      <div className="search-bar">
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option>All</option>
          {ROOM_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      <div className="grid-3">
        {filtered.map((b) => (
          <div className="card" key={b.id} style={{ marginBottom: 0 }}>
            <div className="card-header">
              <div className="card-title">Room {b.roomNumber}</div>
              <Badge text={b.status} />
            </div>
            <div className="text-muted" style={{ fontSize: 13, marginBottom: 6 }}>{b.type}</div>
            <div style={{ fontSize: 14, marginBottom: 6 }}>{formatCurrency(b.chargePerDay)} / day</div>
            {b.status === 'Occupied' && occupantName(b.id) && (
              <div style={{ fontSize: 13 }}>Patient: <strong>{occupantName(b.id)}</strong></div>
            )}
            {canEdit && b.status === 'Available' && (
              <div className="form-actions" style={{ marginTop: 12 }}>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b)}>Remove</button>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && <div className="text-muted">No beds match this filter.</div>}
      </div>

      {showForm && (
        <Modal title="Add New Bed / Room" onClose={() => setShowForm(false)}>
          <BedForm onDone={() => setShowForm(false)} />
        </Modal>
      )}
    </div>
  )
}
