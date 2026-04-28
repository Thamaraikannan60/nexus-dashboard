import { Sun, Moon, Search, Menu } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function Topbar({ title, subtitle, onMenuClick }) {
  const { dark, toggle } = useTheme()

  return (
    <header className="sticky top-0 z-20 h-16 flex items-center justify-between
                        px-4 md:px-6 bg-white/80 dark:bg-surface/80 backdrop-blur-md
                        border-b border-gray-100 dark:border-surface-border">
      {/* Left: hamburger (mobile) + page title */}
      <div className="flex items-center gap-4">
        <button
          className="md:hidden text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white"
          onClick={onMenuClick}
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-base font-semibold text-gray-900 dark:text-white leading-tight">{title}</h1>
          {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
        </div>
      </div>

      {/* Right: search + theme toggle */}
      <div className="flex items-center gap-2">
        {/* Search bar — hidden on very small screens */}
        <div className="hidden sm:flex items-center gap-2
                        bg-gray-100 dark:bg-surface-hover
                        rounded-xl px-3 py-2 w-48 lg:w-64">
          <Search size={14} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Quick search…"
            className="bg-transparent text-sm text-gray-700 dark:text-gray-300
                       placeholder-gray-400 outline-none w-full"
          />
        </div>

        {/* Dark / light toggle */}
        <button
          onClick={toggle}
          className="w-9 h-9 flex items-center justify-center rounded-xl
                     bg-gray-100 dark:bg-surface-hover
                     text-gray-500 dark:text-gray-400
                     hover:text-brand-500 dark:hover:text-brand-400
                     transition-colors"
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}
