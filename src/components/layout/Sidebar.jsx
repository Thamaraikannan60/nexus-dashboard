import { useState } from 'react'
import {
  LayoutDashboard, Users, Settings, ChevronLeft,
  ChevronRight, Zap, LogOut, Bell
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'users',     label: 'Users',     icon: Users },
  { id: 'settings',  label: 'Settings',  icon: Settings },
]

export default function Sidebar({ activePage, setActivePage }) {
  const { user, logout } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`
        relative flex flex-col h-screen
        bg-white dark:bg-surface-card
        border-r border-gray-100 dark:border-surface-border
        transition-all duration-300 ease-in-out shrink-0
        ${collapsed ? 'w-[72px]' : 'w-60'}
      `}
    >
      {/* ── Logo ── */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-gray-100 dark:border-surface-border">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-500 text-white shrink-0">
          <Zap size={18} strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <span className="font-semibold text-lg tracking-tight text-gray-900 dark:text-white">
            NexusAdmin
          </span>
        )}
      </div>

      {/* ── Nav items ── */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activePage === id
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              title={collapsed ? label : undefined}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-150 group
                ${active
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-surface-hover hover:text-gray-900 dark:hover:text-white'
                }
              `}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </button>
          )
        })}
      </nav>

      {/* ── Bottom: notifications + user ── */}
      <div className="border-t border-gray-100 dark:border-surface-border p-3 space-y-1">
        <button
          title="Notifications"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                     text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-surface-hover
                     hover:text-gray-900 dark:hover:text-white transition-all"
        >
          <Bell size={18} className="shrink-0" />
          {!collapsed && <span>Notifications</span>}
        </button>

        {/* User chip */}
        <div className={`flex items-center gap-3 px-3 py-2 rounded-xl ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-700
                          flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user?.avatar}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate">{user?.role}</p>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={logout}
              title="Log out"
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>

      {/* ── Collapse toggle ── */}
      <button
        onClick={() => setCollapsed(c => !c)}
        className="absolute -right-3 top-20 z-10
                   w-6 h-6 rounded-full border border-gray-200 dark:border-surface-border
                   bg-white dark:bg-surface-card text-gray-500 dark:text-gray-400
                   flex items-center justify-center shadow-sm
                   hover:bg-gray-50 dark:hover:bg-surface-hover transition-colors"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  )
}
