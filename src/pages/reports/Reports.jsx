import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import PageHeader from '../../components/common/PageHeader'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import StatCard from '../../components/common/StatCard'
import { formatCurrency, formatDate, todayISO } from '../../utils/storage'

const REPORT_TYPES = [
  'Patient Report',
  'Revenue Report',
  'Appointment Report',
  'Pharmacy Stock Report',
  'Admission / Discharge Report',
]

function monthKey(iso) { return (iso || '').slice(0, 7) }

export default function Reports() {
  const { patients, doctors, appointments, bills, medicines, admissions, beds } = useData()
  const [reportType, setReportType] = useState('Patient Report')

  function patientName(id) { return patients.find((p) => p.id === id)?.name || id }
  function doctorName(id) { return doctors.find((d) => d.id === id)?.name || id }
  function bedLabel(id) { const b = beds.find((x) => x.id === id); return b ? `${b.roomNumber} (${b.type})` : id }

  // --- Patient report: registrations grouped by month ---
  const patientByMonth = useMemo(() => {
    const map = {}
    patients.forEach((p) => { const k = monthKey(p.registeredOn); map[k] = (map[k] || 0) + 1 })
    return Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]))
  }, [patients])

  // --- Revenue report: grouped by month ---
  const revenueByMonth = useMemo(() => {
    const map = {}
    bills.forEach((b) => {
      const k = monthKey(b.date)
      if (!map[k]) map[k] = { paid: 0, pending: 0, count: 0 }
      map[k][b.paymentStatus === 'Paid' ? 'paid' : 'pending'] += b.total
      map[k].count += 1
    })
    return Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]))
  }, [bills])

  // --- Appointment report: by status ---
  const apptByStatus = useMemo(() => {
    const map = {}
    appointments.forEach((a) => { map[a.status] = (map[a.status] || 0) + 1 })
    return map
  }, [appointments])

  // --- Pharmacy stock report ---
  const lowStock = medicines.filter((m) => m.stock <= m.lowStockThreshold)
  const expiringSoon = medicines.filter((m) => {
    const days = (new Date(m.expiryDate) - new Date(todayISO())) / 86400000
    return days >= 0 && days <= 60
  })

  // --- Admission/discharge report ---
  const currentlyAdmitted = admissions.filter((a) => a.status === 'Admitted')
  const dischargedThisMonth = admissions.filter((a) => a.status === 'Discharged' && monthKey(a.dischargeDate) === monthKey(todayISO()))

  return (
    <div>
      <PageHeader title="Reports" subtitle="Operational & financial snapshots" />

      <div className="search-bar">
        <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
          {REPORT_TYPES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>

      {reportType === 'Patient Report' && (
        <div className="card">
          <div className="card-header"><div className="card-title">Patient Registrations by Month</div></div>
          <DataTable
            columns={[{ key: 'month', label: 'Month' }, { key: 'count', label: 'New Registrations' }]}
            rows={patientByMonth.map(([month, count]) => ({ id: month, month, count }))}
          />
        </div>
      )}

      {reportType === 'Revenue Report' && (
        <>
          <div className="stat-grid">
            <StatCard icon="💰" label="Total Revenue (Paid)" value={formatCurrency(bills.filter((b) => b.paymentStatus === 'Paid').reduce((s, b) => s + b.total, 0))} />
            <StatCard icon="⏳" label="Total Pending" value={formatCurrency(bills.filter((b) => b.paymentStatus === 'Pending').reduce((s, b) => s + b.total, 0))} />
            <StatCard icon="🧾" label="Total Invoices" value={bills.length} />
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Revenue by Month</div></div>
            <DataTable
              columns={[
                { key: 'month', label: 'Month' },
                { key: 'paid', label: 'Collected', render: (r) => formatCurrency(r.paid) },
                { key: 'pending', label: 'Pending', render: (r) => formatCurrency(r.pending) },
                { key: 'count', label: 'Invoices' },
              ]}
              rows={revenueByMonth.map(([month, v]) => ({ id: month, month, ...v }))}
            />
          </div>
        </>
      )}

      {reportType === 'Appointment Report' && (
        <>
          <div className="stat-grid">
            {['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((s) => (
              <StatCard key={s} icon="📅" label={s} value={apptByStatus[s] || 0} />
            ))}
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">All Appointments</div></div>
            <DataTable
              columns={[
                { key: 'patient', label: 'Patient', render: (r) => patientName(r.patientId) },
                { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
                { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
                { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
              ]}
              rows={[...appointments].sort((a, b) => b.date.localeCompare(a.date))}
            />
          </div>
        </>
      )}

      {reportType === 'Pharmacy Stock Report' && (
        <>
          <div className="stat-grid">
            <StatCard icon="💊" label="Total Medicines" value={medicines.length} />
            <StatCard icon="⚠️" label="Low / Out of Stock" value={lowStock.length} />
            <StatCard icon="⏳" label="Expiring in 60 Days" value={expiringSoon.length} />
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Low Stock Medicines</div></div>
            <DataTable
              columns={[
                { key: 'name', label: 'Medicine' },
                { key: 'stock', label: 'Current Stock' },
                { key: 'lowStockThreshold', label: 'Threshold' },
              ]}
              rows={lowStock}
              emptyText="No low-stock medicines."
            />
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Expiring Soon (within 60 days)</div></div>
            <DataTable
              columns={[
                { key: 'name', label: 'Medicine' },
                { key: 'expiryDate', label: 'Expiry Date', render: (r) => formatDate(r.expiryDate) },
                { key: 'stock', label: 'Stock' },
              ]}
              rows={expiringSoon}
              emptyText="No medicines expiring soon."
            />
          </div>
        </>
      )}

      {reportType === 'Admission / Discharge Report' && (
        <>
          <div className="stat-grid">
            <StatCard icon="🏨" label="Currently Admitted" value={currentlyAdmitted.length} />
            <StatCard icon="✅" label="Discharged This Month" value={dischargedThisMonth.length} />
            <StatCard icon="🛏️" label="Bed Occupancy" value={`${beds.filter((b) => b.status === 'Occupied').length}/${beds.length}`} />
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Currently Admitted Patients</div></div>
            <DataTable
              columns={[
                { key: 'patient', label: 'Patient', render: (r) => patientName(r.patientId) },
                { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
                { key: 'bed', label: 'Room / Bed', render: (r) => bedLabel(r.bedId) },
                { key: 'admitDate', label: 'Admitted On', render: (r) => formatDate(r.admitDate) },
              ]}
              rows={currentlyAdmitted}
            />
          </div>
        </>
      )}
    </div>
  )
}
