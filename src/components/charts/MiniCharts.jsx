import {
  PieChart, Pie, Cell, Tooltip as PieTooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer as RC
} from 'recharts'
import { TRAFFIC_DATA, SIGNUP_DATA } from '../../data/mockData'
import { useTheme } from '../../context/ThemeContext'

// ─── Traffic Sources Donut ────────────────────────────────────────────────────
export function TrafficChart() {
  return (
    <div className="card p-5 animate-slide-up animate-delay-300">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Traffic Sources</h3>
      <p className="text-xs text-gray-400 mb-4">Last 30 days</p>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={TRAFFIC_DATA} cx="50%" cy="50%" innerRadius={52} outerRadius={76}
               paddingAngle={3} dataKey="value">
            {TRAFFIC_DATA.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <PieTooltip
            formatter={(v, n) => [`${v}%`, n]}
            contentStyle={{ background: 'var(--tooltip-bg)', border: 'none', borderRadius: 10, fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
      {/* Legend */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2">
        {TRAFFIC_DATA.map(d => (
          <div key={d.name} className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: d.color }} />
            <span className="text-gray-500 dark:text-gray-400">{d.name}</span>
            <span className="ml-auto font-mono font-medium text-gray-700 dark:text-gray-200">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Weekly signups bar chart ─────────────────────────────────────────────────
export function SignupsChart() {
  const { dark } = useTheme()
  const grid = dark ? '#1e2535' : '#f1f5f9'
  const axis = dark ? '#4b5563' : '#94a3b8'

  return (
    <div className="card p-5 animate-slide-up animate-delay-400">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Weekly Signups</h3>
      <p className="text-xs text-gray-400 mb-4">Last 8 weeks</p>
      <RC width="100%" height={180}>
        <BarChart data={SIGNUP_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
          <XAxis dataKey="week" tick={{ fill: axis, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: axis, fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: dark ? '#1e2535' : '#f1f5f9' }}
            contentStyle={{ background: dark ? '#161b27' : '#fff', border: 'none', borderRadius: 10, fontSize: 12 }}
          />
          <Bar dataKey="users" name="Signups" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </RC>
    </div>
  )
}
