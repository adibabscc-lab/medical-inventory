import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../../context/DataContext'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import { formatCurrency, formatDate } from '../../utils/storage'

export default function PatientProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { patients, doctors, appointments, admissions, bills, labBookings, labTests } = useData()

  const patient = patients.find((p) => p.id === id)

  if (!patient) {
    return (
      <div className="card">
        <p>Patient not found.</p>
        <button className="btn btn-secondary" onClick={() => navigate('/patients')}>← Back to Patients</button>
      </div>
    )
  }

  function doctorName(did) { return doctors.find((d) => d.id === did)?.name || did }
  function testName(tid) { return labTests.find((t) => t.id === tid)?.name || tid }

  const patAppointments = appointments.filter((a) => a.patientId === id)
  const patAdmissions = admissions.filter((a) => a.patientId === id)
  const patBills = bills.filter((b) => b.patientId === id)
  const patLab = labBookings.filter((l) => l.patientId === id)

  return (
    <div>
      <button className="btn btn-secondary btn-sm" style={{ marginBottom: 16 }} onClick={() => navigate('/patients')}>← Back to Patients</button>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">{patient.name}</div>
            <div className="text-muted" style={{ fontSize: 13 }}>UHID: {patient.id}</div>
          </div>
          <Badge text={`${patient.bloodGroup}`} variant="info" />
        </div>
        <div className="grid-3">
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>Age / Gender</div><strong>{patient.age} / {patient.gender}</strong></div>
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>Phone</div><strong>{patient.phone}</strong></div>
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>Registered On</div><strong>{formatDate(patient.registeredOn)}</strong></div>
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>Address</div><strong>{patient.address || '—'}</strong></div>
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>Emergency Contact</div><strong>{patient.emergencyContactName || '—'}</strong></div>
          <div><div className="text-muted" style={{ fontSize: 12.5 }}>Emergency Phone</div><strong>{patient.emergencyContactPhone || '—'}</strong></div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Visit / Appointment History</div></div>
        <DataTable
          columns={[
            { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'time', label: 'Time' },
            { key: 'reason', label: 'Reason' },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
          ]}
          rows={patAppointments}
        />
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Admission History</div></div>
        <DataTable
          columns={[
            { key: 'id', label: 'Admission ID' },
            { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
            { key: 'admitDate', label: 'Admitted', render: (r) => formatDate(r.admitDate) },
            { key: 'dischargeDate', label: 'Discharged', render: (r) => formatDate(r.dischargeDate) },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
          ]}
          rows={patAdmissions}
        />
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Lab Test History</div></div>
        <DataTable
          columns={[
            { key: 'test', label: 'Test', render: (r) => testName(r.testId) },
            { key: 'bookingDate', label: 'Booked On', render: (r) => formatDate(r.bookingDate) },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
            { key: 'result', label: 'Result', render: (r) => r.result || '—' },
          ]}
          rows={patLab}
        />
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Billing History</div></div>
        <DataTable
          columns={[
            { key: 'id', label: 'Bill No.' },
            { key: 'type', label: 'Type' },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'total', label: 'Amount', render: (r) => formatCurrency(r.total) },
            { key: 'paymentStatus', label: 'Status', render: (r) => <Badge text={r.paymentStatus} /> },
          ]}
          rows={patBills}
        />
      </div>
    </div>
  )
}
