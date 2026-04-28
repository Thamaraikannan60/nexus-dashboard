import { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import LoginPage    from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import UsersPage     from './pages/UsersPage'
import SettingsPage  from './pages/SettingsPage'
import Sidebar       from './components/layout/Sidebar'
import Topbar        from './components/layout/Topbar'

// Page metadata
const PAGES = {
  dashboard: { component: DashboardPage, title: 'Dashboard',  subtitle: 'Overview & analytics' },
  users:     { component: UsersPage,     title: 'Users',      subtitle: 'Manage your team members' },
  settings:  { component: SettingsPage,  title: 'Settings',   subtitle: 'Account & preferences' },
}

// ── Inner app (needs auth context) ───────────────────────────────────────────
function AppInner() {
  const { user } = useAuth()
  const [activePage, setActivePage] = useState('dashboard')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  if (!user) return <LoginPage />

  const { component: PageComponent, title, subtitle } = PAGES[activePage] ?? PAGES.dashboard

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-surface">

      {/* ── Desktop sidebar ── */}
      <div className="hidden md:flex">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
      </div>

      {/* ── Mobile sidebar overlay ── */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-50">
            <Sidebar
              activePage={activePage}
              setActivePage={p => { setActivePage(p); setMobileSidebarOpen(false) }}
            />
          </div>
        </div>
      )}

      {/* ── Main content area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar
          title={title}
          subtitle={subtitle}
          onMenuClick={() => setMobileSidebarOpen(true)}
        />
        <main className="flex-1 overflow-y-auto">
          <PageComponent />
        </main>
      </div>
    </div>
  )
}

// ── Root: wrap with providers ─────────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppInner />
      </AuthProvider>
    </ThemeProvider>
  )
}
