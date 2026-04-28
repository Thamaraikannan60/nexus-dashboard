// Format a number with comma separators
export const fmt = (n) =>
  typeof n === 'number' ? n.toLocaleString() : n

// Format a date string to readable form
export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

// Returns Tailwind colour classes based on a status string
export const statusColor = (status) => ({
  Active:   'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  Inactive: 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400',
  Pending:  'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
}[status] || '')

// Clamp a number between min and max
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max)
