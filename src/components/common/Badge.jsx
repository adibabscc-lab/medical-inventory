import React from 'react'

const STATUS_VARIANT = {
  // appointment statuses
  Pending: 'warning',
  Confirmed: 'info',
  Completed: 'success',
  Cancelled: 'danger',
  // admission / bed / staff / medicine
  Admitted: 'info',
  Discharged: 'success',
  Available: 'success',
  Occupied: 'danger',
  Active: 'success',
  'On Leave': 'warning',
  Inactive: 'muted',
  Paid: 'success',
  Unpaid: 'danger',
  'Sample Collected': 'info',
  'Report Ready': 'success',
  'Low Stock': 'warning',
  'Out of Stock': 'danger',
  'In Stock': 'success',
  Expired: 'danger',
}

export default function Badge({ text, variant }) {
  const v = variant || STATUS_VARIANT[text] || 'muted'
  return <span className={`badge badge-${v}`}>{text}</span>
}
