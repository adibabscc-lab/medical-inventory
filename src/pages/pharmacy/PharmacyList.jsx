import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { formatCurrency, formatDate, todayISO } from '../../utils/storage'
import MedicineForm from './MedicineForm'
import StockForm from './StockForm'

function stockStatus(m) {
  if (new Date(m.expiryDate) < new Date(todayISO())) return 'Expired'
  if (m.stock === 0) return 'Out of Stock'
  if (m.stock <= m.lowStockThreshold) return 'Low Stock'
  return 'In Stock'
}

export default function PharmacyList() {
  const { medicines, medicineTransactions, removeItem } = useData()
  const { currentUser } = useAuth()
  const [query, setQuery] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [editing, setEditing] = useState(null)
  const [stockModal, setStockModal] = useState(null) // { medicine, mode }

  const canManage = ['admin', 'pharmacist'].includes(currentUser.role)

  const stats = useMemo(() => {
    const lowStock = medicines.filter((m) => m.stock > 0 && m.stock <= m.lowStockThreshold).length
    const outOfStock = medicines.filter((m) => m.stock === 0).length
    const expired = medicines.filter((m) => new Date(m.expiryDate) < new Date(todayISO())).length
    const totalStockValue = medicines.reduce((s, m) => s + m.stock * m.price, 0)
    return { lowStock, outOfStock, expired, totalStockValue }
  }, [medicines])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return medicines.filter((m) => !q || m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q))
  }, [medicines, query])

  function handleDelete(m) {
    if (window.confirm(`Remove ${m.name} from inventory?`)) removeItem('medicines', m.id)
  }

  return (
    <div>
      <PageHeader
        title="Pharmacy"
        subtitle={`${medicines.length} medicines in inventory`}
        action={canManage && <button className="btn btn-primary" onClick={() => { setEditing(null); setShowAdd(true) }}>+ Add Medicine</button>}
      />

      <div className="stat-grid">
        <StatCard icon="💊" label="Stock Value" value={formatCurrency(stats.totalStockValue)} />
        <StatCard icon="⚠️" label="Low Stock Items" value={stats.lowStock} />
        <StatCard icon="🚫" label="Out of Stock" value={stats.outOfStock} />
        <StatCard icon="⏳" label="Expired Items" value={stats.expired} />
      </div>

      <div className="search-bar">
        <input placeholder="Search medicine or category…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="card">
        <DataTable
          columns={[
            { key: 'name', label: 'Medicine' },
            { key: 'category', label: 'Category' },
            { key: 'unit', label: 'Unit' },
            { key: 'price', label: 'Price', render: (r) => formatCurrency(r.price) },
            { key: 'stock', label: 'Stock' },
            { key: 'expiryDate', label: 'Expiry', render: (r) => formatDate(r.expiryDate) },
            { key: 'status', label: 'Status', render: (r) => <Badge text={stockStatus(r)} /> },
            {
              key: 'actions', label: 'Actions', render: (r) => (
                <div className="row-actions">
                  {canManage && <button className="btn btn-secondary btn-sm" onClick={() => setStockModal({ medicine: r, mode: 'Purchase' })}>+ Stock</button>}
                  {canManage && <button className="btn btn-secondary btn-sm" onClick={() => setStockModal({ medicine: r, mode: 'Sale' })} disabled={r.stock === 0}>Issue/Sell</button>}
                  {canManage && <button className="btn btn-secondary btn-sm" onClick={() => { setEditing(r); setShowAdd(true) }}>Edit</button>}
                  {currentUser.role === 'admin' && <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r)}>Delete</button>}
                </div>
              )
            },
          ]}
          rows={filtered}
          emptyText="No medicines found."
        />
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Recent Transactions</div></div>
        <DataTable
          columns={[
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'medicine', label: 'Medicine', render: (r) => medicines.find((m) => m.id === r.medicineId)?.name || r.medicineId },
            { key: 'type', label: 'Type', render: (r) => <Badge text={r.type} variant={r.type === 'Purchase' ? 'info' : 'success'} /> },
            { key: 'quantity', label: 'Qty' },
            { key: 'amount', label: 'Amount', render: (r) => formatCurrency(r.amount) },
          ]}
          rows={[...medicineTransactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10)}
          emptyText="No transactions yet."
        />
      </div>

      {showAdd && (
        <Modal title={editing ? 'Edit Medicine' : 'Add New Medicine'} onClose={() => setShowAdd(false)}>
          <MedicineForm initial={editing} onDone={() => setShowAdd(false)} />
        </Modal>
      )}

      {stockModal && (
        <Modal title={stockModal.mode === 'Purchase' ? 'Add Stock (Purchase)' : 'Issue / Sell Medicine'} onClose={() => setStockModal(null)}>
          <StockForm medicine={stockModal.medicine} mode={stockModal.mode} onDone={() => setStockModal(null)} />
        </Modal>
      )}
    </div>
  )
}
