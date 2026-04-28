import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { REVENUE_DATA } from '../../data/mockData'
import { useTheme } from '../../context/ThemeContext'

// Custom tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-surface-card border border-gray-100 dark:border-surface-border
                    rounded-xl p-3 shadow-xl text-xs">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-2">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }} className="flex justify-between gap-4">
          <span className="capitalize">{p.name}</span>
          <span className="font-mono">${p.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  )
}

export default function RevenueChart() {
  const { dark } = useTheme()
  const grid = dark ? '#1e2535' : '#f1f5f9'
  const axis = dark ? '#4b5563' : '#94a3b8'

  return (
    <div className="card p-5 animate-slide-up animate-delay-200">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Revenue Overview</h3>
          <p className="text-xs text-gray-400 mt-0.5">Full year · 2024</p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 font-medium">
          +34.7% YoY
        </span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={REVENUE_DATA} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="profit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} />
          <XAxis dataKey="month" tick={{ fill: axis, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: axis, fontSize: 11 }} axisLine={false} tickLine={false}
                 tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
          <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1"
                strokeWidth={2} fill="url(#rev)" />
          <Area type="monotone" dataKey="profit"  name="Profit"  stroke="#06b6d4"
                strokeWidth={2} fill="url(#profit)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
