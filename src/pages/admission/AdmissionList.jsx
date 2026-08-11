import React, { useMemo, useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import DataTable from '../../components/common/DataTable'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { formatDate } from '../../utils/storage'
import AdmissionForm from './AdmissionForm'
import DischargeForm from './DischargeForm'

export default function AdmissionList() {
  const { admissions, patients, doctors, beds } = useData()
  const { currentUser } = useAuth()
  const [statusFilter, setStatusFilter] = useState('All')
  const [showAdmit, setShowAdmit] = useState(false)
  const [dischargeTarget, setDischargeTarget] = useState(null)
  const [viewSummary, setViewSummary] = useState(null)

  const canEdit = ['admin', 'receptionist', 'nurse'].includes(currentUser.role)

  function patientName(id) { return patients.find((p) => p.id === id)?.name || id }
  function doctorName(id) { return doctors.find((d) => d.id === id)?.name || id }
  function bedLabel(id) { const b = beds.find((x) => x.id === id); return b ? `${b.roomNumber} (${b.type})` : id }

  const filtered = useMemo(() => {
    return admissions
      .filter((a) => statusFilter === 'All' || a.status === statusFilter)
      .sort((a, b) => (b.admitDate || '').localeCompare(a.admitDate || ''))
  }, [admissions, statusFilter])

  return (
    <div>
      <PageHeader
        title="Admission & Discharge"
        subtitle={`${admissions.filter((a) => a.status === 'Admitted').length} patients currently admitted`}
        action={canEdit && <button className="btn btn-primary" onClick={() => setShowAdmit(true)}>+ Admit Patient</button>}
      />

      <div className="search-bar">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option><option>Admitted</option><option>Discharged</option>
        </select>
      </div>

      <div className="card">
        <DataTable
          columns={[
            { key: 'id', label: 'Admission ID' },
            { key: 'patient', label: 'Patient', render: (r) => patientName(r.patientId) },
            { key: 'doctor', label: 'Doctor', render: (r) => doctorName(r.doctorId) },
            { key: 'bed', label: 'Room / Bed', render: (r) => bedLabel(r.bedId) },
            { key: 'admitDate', label: 'Admitted', render: (r) => formatDate(r.admitDate) },
            { key: 'dischargeDate', label: 'Discharged', render: (r) => formatDate(r.dischargeDate) },
            { key: 'status', label: 'Status', render: (r) => <Badge text={r.status} /> },
            {
              key: 'actions', label: 'Actions', render: (r) => (
                <div className="row-actions">
                  {r.status === 'Discharged' && r.dischargeSummary && (
                    <button className="btn btn-secondary btn-sm" onClick={() => setViewSummary(r)}>Summary</button>
                  )}
                  {canEdit && r.status === 'Admitted' && (
                    <button className="btn btn-primary btn-sm" onClick={() => setDischargeTarget(r)}>Discharge</button>
                  )}
                </div>
              )
            },
          ]}
          rows={filtered}
          emptyText="No admission records found."
        />
      </div>

      {showAdmit && (
        <Modal title="Admit New Patient" onClose={() => setShowAdmit(false)}>
          <AdmissionForm onDone={() => setShowAdmit(false)} />
        </Modal>
      )}

      {dischargeTarget && (
        <Modal title={`Discharge — ${patientName(dischargeTarget.patientId)}`} onClose={() => setDischargeTarget(null)}>
          <DischargeForm admission={dischargeTarget} onDone={() => setDischargeTarget(null)} />
        </Modal>
      )}

      {viewSummary && (
        <Modal title={`Discharge Summary — ${patientName(viewSummary.patientId)}`} onClose={() => setViewSummary(null)}>
          <p><strong>Admitted:</strong> {formatDate(viewSummary.admitDate)} &nbsp; <strong>Discharged:</strong> {formatDate(viewSummary.dischargeDate)}</p>
          <p>{viewSummary.dischargeSummary}</p>
        </Modal>
      )}
    </div>
  )
}
