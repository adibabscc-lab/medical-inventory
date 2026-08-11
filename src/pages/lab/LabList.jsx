import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { formatCurrency, formatDate } from '../../utils/storage'
import LabBookingForm from './LabBookingForm'
import ResultForm from './ResultForm'

export default function LabList() {
  const { labBookings, labTests, patients, doctors, updateItem } = useData()
  const { currentUser } = useAuth()
  const [statusFilter, setStatusFilter] = useState('All')
  const [showBooking, setShowBooking] = useState(false)
  const [resultTarget, setResultTarget] = useState(null)
  const [viewResult, setViewResult] = useState(null)

  const canBook = ['admin', 'doctor', 'labtech'].includes(currentUser.role)
  const canManageSample = ['admin', 'labtech'].includes(currentUser.role)

  function patientName(id) { return patients.find((p) => p.id === id)?.name || id }
  function doctorName(id) { return doctors.find((d) => d.id === id)?.name || id }
  function testInfo(id) { return labTests.find((t) => t.id === id) }

  const stats = useMemo(() => {
    const pending = labBookings.filter((l) => l.status === 'Pending').length
    const collected = labBookings.filter((l) => l.status === 'Sample Collected').length
    const ready = labBookings.filter((l) => l.status === 'Report Ready').length
    return { pending, collected, ready, total: labBookings.length }
  }, [labBookings])

  const filtered = useMemo(() => {
    return labBookings
      .filter((l) => statusFilter === 'All' || l.status === statusFilter)
      .sort((a, b) => b.bookingDate.localeCompare(a.bookingDate))
  }, [labBookings, statusFilter])

  return (
    <div>
      <PageHeader
        title="Laboratory"
        subtitle={`${stats.total} test bookings on record`}
        action={canBook && <button className="btn btn-primary" onClick={() => setShowBooking(true)}>+ Book Test</button>}
      />

      <div className="stat-grid">
        <StatCard icon="🧪" label="Pending" value={stats.pending} />
        <StatCard icon="🩸" label="Sample Collected" value={stats.collected} />
        <StatCard icon="📄" label="Report Ready" value={stats.ready} />
        <StatCard icon="📋" label="Total Bookings" value={stats.total} />
      </div>

      <div className="search-bar">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option><option>Pending</option><option>Sample Collected</option><option>Report Ready</option>
        </select>
      </div>

      <div className="card">
        <DataTable
          columns={[
            { key: 'patient', label: 'Patient', render: (r) => patientName(r.patientId) },
            { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
            { key: 'test', label: 'Test', render: (r) => testInfo(r.testId)?.name || r.testId },
            { key: 'price', label: 'Charge', render: (r) => formatCurrency(testInfo(r.testId)?.price) },
            { key: 'bookingDate', label: 'Booked On', render: (r) => formatDate(r.bookingDate) },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
            {
              key: 'actions', label: 'Actions', render: (r) => (
                <div className="row-actions">
                  {canManageSample && r.status === 'Pending' && (
                    <button className="btn btn-secondary btn-sm" onClick={() => updateItem('labBookings', r.id, { status: 'Sample Collected' })}>Collect Sample</button>
                  )}
                  {canManageSample && r.status === 'Sample Collected' && (
                    <button className="btn btn-primary btn-sm" onClick={() => setResultTarget(r)}>Enter Result</button>
                  )}
                  {r.status === 'Report Ready' && (
                    <button className="btn btn-secondary btn-sm" onClick={() => setViewResult(r)}>View Report</button>
                  )}
                </div>
              )
            },
          ]}
          rows={filtered}
          emptyText="No lab bookings found."
        />
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Test Catalog</div></div>
        <DataTable
          columns={[
            { key: 'name', label: 'Test Name' },
            { key: 'category', label: 'Category' },
            { key: 'sampleType', label: 'Sample Type' },
            { key: 'price', label: 'Price', render: (r) => formatCurrency(r.price) },
          ]}
          rows={labTests}
        />
      </div>

      {showBooking && (
        <Modal title="Book Lab Test" onClose={() => setShowBooking(false)}>
          <LabBookingForm onDone={() => setShowBooking(false)} />
        </Modal>
      )}

      {resultTarget && (
        <Modal title={`Enter Result — ${patientName(resultTarget.patientId)}`} onClose={() => setResultTarget(null)}>
          <ResultForm booking={resultTarget} onDone={() => setResultTarget(null)} />
        </Modal>
      )}

      {viewResult && (
        <Modal title={`Lab Report — ${patientName(viewResult.patientId)}`} onClose={() => setViewResult(null)}>
          <p><strong>Test:</strong> {testInfo(viewResult.testId)?.name}</p>
          <p><strong>Reported On:</strong> {formatDate(viewResult.reportDate)}</p>
          <p><strong>Result:</strong> {viewResult.result}</p>
        </Modal>
      )}
    </div>
  )
}
