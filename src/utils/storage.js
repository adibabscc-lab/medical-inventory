const PREFIX = 'hms_'

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch (e) {
    console.error('storage load error', key, e)
    return fallback
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch (e) {
    console.error('storage save error', key, e)
  }
}

export function genId(prefix) {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase()
  const time = Date.now().toString(36).slice(-4).toUpperCase()
  return `${prefix}-${time}${rand}`
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export function nowTimeStr() {
  return new Date().toTimeString().slice(0, 5)
}

export function formatDate(iso) {
  if (!iso) return '-'
  const d = new Date(iso)
  if (isNaN(d)) return iso
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatCurrency(amount) {
  const n = Number(amount) || 0
  return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
}
