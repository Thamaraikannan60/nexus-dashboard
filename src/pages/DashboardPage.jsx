import { Users, DollarSign, TrendingUp, Activity } from 'lucide-react'
import StatCard from '../components/ui/StatCard'
import RevenueChart from '../components/charts/RevenueChart'
import { TrafficChart, SignupsChart } from '../components/charts/MiniCharts'
import { STATS, MOCK_USERS } from '../data/mockData'
import Badge from '../components/ui/Badge'
import { fmtDate } from '../utils'

// Map icon names to Lucide components
const ICONS = { Users, DollarSign, TrendingUp, Activity }
const ICON_LIST = [Users, DollarSign, TrendingUp, Activity]

// Recent activity — last 5 users
const recentUsers = MOCK_USERS.slice(0, 5)

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <StatCard
            key={s.label}
            {...s}
            icon={ICON_LIST[i]}
            delay={i * 80}
          />
        ))}
      </div>

      {/* ── Revenue Chart (full width) ── */}
      <RevenueChart />

      {/* ── Two mini charts side by side ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TrafficChart />
        <SignupsChart />
      </div>

      {/* ── Recent Users table ── */}
      <div className="card p-5 animate-slide-up animate-delay-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">Recent Signups</h3>
          <span className="text-xs text-brand-500 dark:text-brand-400 font-medium cursor-pointer hover:underline">
            View all →
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                <th className="pb-3 font-medium">User</th>
                <th className="pb-3 font-medium hidden sm:table-cell">Role</th>
                <th className="pb-3 font-medium hidden md:table-cell">Joined</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-surface-border">
              {recentUsers.map(u => (
                <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-surface-hover transition-colors">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-violet-500
                                      flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {u.name.split(' ').map(w => w[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{u.name}</p>
                        <p className="text-xs text-gray-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 hidden sm:table-cell text-gray-600 dark:text-gray-300">{u.role}</td>
                  <td className="py-3 hidden md:table-cell text-gray-500 dark:text-gray-400 font-mono text-xs">
                    {fmtDate(u.joined)}
                  </td>
                  <td className="py-3"><Badge status={u.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
