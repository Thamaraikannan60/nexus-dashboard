import { TrendingUp, TrendingDown } from 'lucide-react'

// Maps color name → Tailwind classes for gradient + text
const COLORS = {
  indigo:  { bg: 'from-indigo-500/10 to-indigo-500/5',  icon: 'bg-indigo-500/15 text-indigo-500 dark:text-indigo-400' },
  violet:  { bg: 'from-violet-500/10 to-violet-500/5',  icon: 'bg-violet-500/15 text-violet-500 dark:text-violet-400' },
  cyan:    { bg: 'from-cyan-500/10 to-cyan-500/5',      icon: 'bg-cyan-500/15 text-cyan-500 dark:text-cyan-400' },
  emerald: { bg: 'from-emerald-500/10 to-emerald-500/5',icon: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400' },
}

export default function StatCard({ label, value, change, up, color, icon: Icon, delay = 0 }) {
  const theme = COLORS[color] ?? COLORS.indigo

  return (
    <div
      className="card p-5 flex flex-col gap-4 animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Row: icon + change badge */}
      <div className="flex items-center justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${theme.icon}`}>
          {Icon && <Icon size={18} />}
        </div>
        <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full
          ${up
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
            : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
          }`}>
          {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {change}
        </span>
      </div>

      {/* Value + label */}
      <div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
      </div>
    </div>
  )
}
