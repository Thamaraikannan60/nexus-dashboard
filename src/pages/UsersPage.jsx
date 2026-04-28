import { useState, useMemo } from 'react'
import { Search, ChevronLeft, ChevronRight, Filter } from 'lucide-react'
import Badge from '../components/ui/Badge'
import { MOCK_USERS } from '../data/mockData'
import { fmtDate } from '../utils'
import { useDebounce, usePagination } from '../hooks'

const ROLES    = ['All', 'Admin', 'Editor', 'Viewer']
const STATUSES = ['All', 'Active', 'Inactive', 'Pending']
const PAGE_SIZE = 8

export default function UsersPage() {
  const [search,    setSearch]    = useState('')
  const [roleFilter,setRoleFilter]= useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const debounced = useDebounce(search, 250)

  // ── Filter logic ─────────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return MOCK_USERS.filter(u => {
      const matchSearch = !debounced ||
        u.name.toLowerCase().includes(debounced.toLowerCase()) ||
        u.email.toLowerCase().includes(debounced.toLowerCase()) ||
        u.country.toLowerCase().includes(debounced.toLowerCase())
      const matchRole   = roleFilter   === 'All' || u.role   === roleFilter
      const matchStatus = statusFilter === 'All' || u.status === statusFilter
      return matchSearch && matchRole && matchStatus
    })
  }, [debounced, roleFilter, statusFilter])

  const { page, setPage, totalPages, slice, total } = usePagination(filtered, PAGE_SIZE)

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-4">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-gray-900 dark:text-white">All Users</h2>
          <p className="text-sm text-gray-400">{total} member{total !== 1 ? 's' : ''} found</p>
        </div>
      </div>

      {/* ── Filter bar ── */}
      <div className="card p-3 flex flex-wrap gap-3 items-center animate-slide-up">
        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-50 dark:bg-surface-hover
                        border border-gray-200 dark:border-surface-border
                        rounded-xl px-3 py-2 flex-1 min-w-[180px]">
          <Search size={14} className="text-gray-400 shrink-0" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, email, country…"
            className="bg-transparent text-sm text-gray-700 dark:text-gray-300
                       placeholder-gray-400 outline-none w-full"
          />
        </div>

        {/* Role filter */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <Filter size={13} className="text-gray-400" />
          {ROLES.map(r => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                ${roleFilter === r
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-surface-hover text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-surface-border'
                }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {STATUSES.map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                ${statusFilter === s
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-surface-hover text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-surface-border'
                }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* ── Table ── */}
      <div className="card overflow-hidden animate-slide-up animate-delay-100">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-hover">
              <tr className="text-left text-xs text-gray-400 uppercase tracking-wide">
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium hidden sm:table-cell">Role</th>
                <th className="px-4 py-3 font-medium hidden lg:table-cell">Country</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Joined</th>
                <th className="px-4 py-3 font-medium hidden xl:table-cell">Revenue</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-surface-border">
              {slice.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-16 text-center text-gray-400">
                    No users match your filters.
                  </td>
                </tr>
              ) : (
                slice.map(u => (
                  <tr
                    key={u.id}
                    className="hover:bg-gray-50 dark:hover:bg-surface-hover transition-colors"
                  >
                    {/* Name + email */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-violet-500
                                        flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {u.name.split(' ').map(w => w[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{u.name}</p>
                          <p className="text-xs text-gray-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300 hidden sm:table-cell">{u.role}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400 hidden lg:table-cell">{u.country}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400 font-mono text-xs hidden md:table-cell">
                      {fmtDate(u.joined)}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-200 font-mono text-xs hidden xl:table-cell">
                      ${u.revenue.toLocaleString()}
                    </td>
                    <td className="px-4 py-3"><Badge status={u.status} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        <div className="px-4 py-3 border-t border-gray-50 dark:border-surface-border
                        flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>
            Showing {Math.min((page - 1) * PAGE_SIZE + 1, total)}–{Math.min(page * PAGE_SIZE, total)} of {total}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center
                         hover:bg-gray-100 dark:hover:bg-surface-hover disabled:opacity-30
                         transition-colors"
            >
              <ChevronLeft size={15} />
            </button>

            {/* Page numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(n => n === 1 || n === totalPages || Math.abs(n - page) <= 1)
              .reduce((acc, n, idx, arr) => {
                if (idx > 0 && n - arr[idx - 1] > 1) acc.push('…')
                acc.push(n)
                return acc
              }, [])
              .map((n, i) =>
                n === '…' ? (
                  <span key={`ellipsis-${i}`} className="px-1 text-gray-300">…</span>
                ) : (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors
                      ${page === n
                        ? 'bg-brand-500 text-white'
                        : 'hover:bg-gray-100 dark:hover:bg-surface-hover'
                      }`}
                  >
                    {n}
                  </button>
                )
              )}

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center
                         hover:bg-gray-100 dark:hover:bg-surface-hover disabled:opacity-30
                         transition-colors"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
