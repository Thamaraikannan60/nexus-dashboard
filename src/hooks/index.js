import { useState, useEffect } from 'react'

// ─── Debounce a value (e.g. search input) ────────────────────────────────────
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

// ─── Paginate an array ────────────────────────────────────────────────────────
export function usePagination(data, pageSize = 8) {
  const [page, setPage] = useState(1)

  // Reset to page 1 whenever data changes (e.g. after filter)
  useEffect(() => setPage(1), [data.length])

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize))
  const start = (page - 1) * pageSize
  const slice = data.slice(start, start + pageSize)

  return { page, setPage, totalPages, slice, total: data.length }
}
