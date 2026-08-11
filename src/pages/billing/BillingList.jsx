import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { formatCurrency, formatDate } from '../../utils/storage'
import InvoiceForm from './InvoiceForm'

export default function BillingList() {
  const { bills, patients, updateItem } = useData()
  const { currentUser } = useAuth()
  const [statusFilter, setStatusFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [viewBill, setViewBill] = useState(null)

  const canManage = ['admin', 'receptionist'].includes(currentUser.role)

  function patientName(id) { return patients.find((p) => p.id === id)?.name || id }

  const stats = useMemo(() => {
    const revenue = bills.filter((b) => b.paymentStatus === 'Paid').reduce((s, b) => s + b.total, 0)
    const pending = bills.filter((b) => b.paymentStatus === 'Pending')
    const pendingAmount = pending.reduce((s, b) => s + b.total, 0)
    return { revenue, pendingCount: pending.length, pendingAmount, total: bills.length }
  }, [bills])

  const filtered = useMemo(() => {
    return bills
      .filter((b) => statusFilter === 'All' || b.paymentStatus === statusFilter)
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [bills, statusFilter])

  return (
    <div>
      <PageHeader
        title="Billing & Payments"
        subtitle={`${stats.total} invoices on record`}
        action={canManage && <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Create Invoice</button>}
      />

      <div className="stat-grid">
        <StatCard icon="💰" label="Revenue Collected" value={formatCurrency(stats.revenue)} />
        <StatCard icon="🧾" label="Pending Bills" value={stats.pendingCount} />
        <StatCard icon="⏳" label="Pending Amount" value={formatCurrency(stats.pendingAmount)} />
        <StatCard icon="📄" label="Total Invoices" value={stats.total} />
      </div>

      <div className="search-bar">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option><option>Paid</option><option>Pending</option>
        </select>
      </div>

      <div className="card">
        <DataTable
          columns={[
            { key: 'id', label: 'Bill No.' },
            { key: 'patient', label: 'Patient', render: (r) => patientName(r.patientId) },
            { key: 'type', label: 'Type' },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'total', label: 'Amount', render: (r) => formatCurrency(r.total) },
            { key: 'paymentStatus', label: 'Status', render: (r) => <Badge text={r.paymentStatus} /> },
            {
              key: 'actions', label: 'Actions', render: (r) => (
                <div className="row-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => setViewBill(r)}>View Invoice</button>
                  {canManage && r.paymentStatus === 'Pending' && (
                    <button className="btn btn-primary btn-sm" onClick={() => updateItem('bills', r.id, { paymentStatus: 'Paid' })}>Mark Paid</button>
                  )}
                </div>
              )
            },
          ]}
          rows={filtered}
          emptyText="No bills found."
        />
      </div>

      {showForm && (
        <Modal title="Create New Invoice" onClose={() => setShowForm(false)}>
          <InvoiceForm onDone={() => setShowForm(false)} />
        </Modal>
      )}

      {viewBill && (
        <Modal title={`Invoice ${viewBill.id}`} onClose={() => setViewBill(null)}>
          <p><strong>Patient:</strong> {patientName(viewBill.patientId)}</p>
          <p><strong>Type:</strong> {viewBill.type} &nbsp; <strong>Date:</strong> {formatDate(viewBill.date)}</p>
          <table className="data-table" style={{ marginTop: 12 }}>
            <thead><tr><th>Description</th><th>Amount</th></tr></thead>
            <tbody>
              {viewBill.items.map((it, i) => (
                <tr key={i}><td>{it.description}</td><td>{formatCurrency(it.amount)}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="flex-between" style={{ marginTop: 14, fontSize: 16 }}>
            <strong>Total</strong>
            <strong>{formatCurrency(viewBill.total)}</strong>
          </div>
          <div style={{ marginTop: 10 }}><Badge text={viewBill.paymentStatus} /></div>
        </Modal>
      )}
    </div>
  )
}
