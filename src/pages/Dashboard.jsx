import React, { useMemo } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import StatCard from '../components/common/StatCard'
import DataTable from '../components/common/DataTable'
import Badge from '../components/common/Badge'
import { formatCurrency, formatDate, todayISO } from '../utils/storage'

export default function Dashboard() {
  const { patients, doctors, appointments, beds, admissions, medicines, bills, labBookings } = useData()
  const { currentUser } = useAuth()
  const today = todayISO()

  const stats = useMemo(() => {
    const todaysAppointments = appointments.filter((a) => a.date === today)
    const availableBeds = beds.filter((b) => b.status === 'Available').length
    const admittedPatients = admissions.filter((a) => a.status === 'Admitted').length
    const revenue = bills.filter((b) => b.paymentStatus === 'Paid').reduce((s, b) => s + b.total, 0)
    const pendingBills = bills.filter((b) => b.paymentStatus === 'Pending')
    const lowStock = medicines.filter((m) => m.stock <= m.lowStockThreshold).length
    const pendingLabTests = labBookings.filter((l) => l.status !== 'Report Ready').length
    return { todaysAppointments, availableBeds, admittedPatients, revenue, pendingBills, lowStock, pendingLabTests }
  }, [appointments, beds, admissions, bills, medicines, labBookings, today])

  const last7Days = useMemo(() => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const iso = d.toISOString().slice(0, 10)
      const count = appointments.filter((a) => a.date === iso).length
      days.push({ label: d.toLocaleDateString('en-IN', { weekday: 'short' }), count })
    }
    return days
  }, [appointments])
  const maxCount = Math.max(1, ...last7Days.map((d) => d.count))

  function patientName(id) { return patients.find((p) => p.id === id)?.name || id }
  function doctorName(id) { return doctors.find((d) => d.id === id)?.name || id }

  const recentAppointments = [...appointments]
    .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
    .slice(0, 6)

  return (
    <div>
      <div className="stat-grid">
        <StatCard icon="🧑‍🤝‍🧑" label="Total Patients" value={patients.length} />
        <StatCard icon="📅" label="Today's Appointments" value={stats.todaysAppointments.length} />
        <StatCard icon="🛏️" label="Available Beds" value={`${stats.availableBeds} / ${beds.length}`} />
        <StatCard icon="🏨" label="Admitted Patients" value={stats.admittedPatients} />
        <StatCard icon="💰" label="Revenue Collected" value={formatCurrency(stats.revenue)} />
        <StatCard icon="🧾" label="Pending Bills" value={stats.pendingBills.length} />
        <StatCard icon="💊" label="Low Stock Medicines" value={stats.lowStock} />
        <StatCard icon="🧪" label="Pending Lab Tests" value={stats.pendingLabTests} />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Appointments — last 7 days</div>
          </div>
          <div className="simple-bar-chart">
            {last7Days.map((d, i) => (
              <div className="bar-col" key={i}>
                <div className="bar-value">{d.count}</div>
                <div className="bar" style={{ height: `${(d.count / maxCount) * 100}%`, minHeight: d.count ? 6 : 2 }} />
                <div className="bar-label">{d.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Alerts</div>
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 2, fontSize: 14 }}>
            {stats.lowStock > 0 && <li><strong>{stats.lowStock}</strong> medicine(s) are low on stock — check Pharmacy.</li>}
            {stats.pendingBills.length > 0 && <li><strong>{stats.pendingBills.length}</strong> bill(s) pending payment.</li>}
            {stats.pendingLabTests > 0 && <li><strong>{stats.pendingLabTests}</strong> lab test(s) awaiting sample/report.</li>}
            {beds.filter((b) => b.status === 'Available').length === 0 && <li>No beds currently available.</li>}
            {stats.lowStock === 0 && stats.pendingBills.length === 0 && stats.pendingLabTests === 0 && (
              <li className="text-muted">All clear — no pending alerts right now.</li>
            )}
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Recent Appointments</div>
        </div>
        <DataTable
          columns={[
            { key: 'patient', label: 'Patient', render: (r) => patientName(r.patientId) },
            { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'time', label: 'Time' },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
          ]}
          rows={recentAppointments}
        />
      </div>
    </div>
  )
}
