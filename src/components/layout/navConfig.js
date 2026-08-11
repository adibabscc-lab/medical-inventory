// Central nav + access config. `roles` = which roles can see/use this route.
export const NAV_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['admin', 'doctor', 'nurse', 'receptionist', 'pharmacist', 'labtech'] },
      { path: '/my-portal', label: 'My Portal', icon: '🙍', roles: ['patient'] },
    ],
  },
  {
    label: 'Care',
    items: [
      { path: '/patients', label: 'Patients', icon: '🧑‍🤝‍🧑', roles: ['admin', 'doctor', 'nurse', 'receptionist'] },
      { path: '/doctors', label: 'Doctors', icon: '🩺', roles: ['admin', 'receptionist'] },
      { path: '/appointments', label: 'Appointments', icon: '📅', roles: ['admin', 'doctor', 'nurse', 'receptionist'] },
    ],
  },
  {
    label: 'In-Patient',
    items: [
      { path: '/beds', label: 'Bed & Room Mgmt', icon: '🛏️', roles: ['admin', 'nurse', 'receptionist'] },
      { path: '/admissions', label: 'Admission & Discharge', icon: '🏨', roles: ['admin', 'doctor', 'nurse', 'receptionist'] },
    ],
  },
  {
    label: 'Services',
    items: [
      { path: '/pharmacy', label: 'Pharmacy', icon: '💊', roles: ['admin', 'pharmacist'] },
      { path: '/lab', label: 'Laboratory', icon: '🧪', roles: ['admin', 'labtech', 'doctor'] },
      { path: '/billing', label: 'Billing & Payments', icon: '💰', roles: ['admin', 'receptionist'] },
    ],
  },
  {
    label: 'Administration',
    items: [
      { path: '/staff', label: 'Staff Management', icon: '👩‍💼', roles: ['admin'] },
      { path: '/reports', label: 'Reports', icon: '📈', roles: ['admin'] },
    ],
  },
]

export function allowedForRole(role) {
  return NAV_SECTIONS.flatMap((s) => s.items).filter((i) => i.roles.includes(role))
}

export function isRouteAllowed(path, role) {
  const all = NAV_SECTIONS.flatMap((s) => s.items)
  const match = all.find((i) => path === i.path || path.startsWith(i.path + '/'))
  if (!match) return true // routes not in nav (e.g. profile detail) are checked at page level
  return match.roles.includes(role)
}
