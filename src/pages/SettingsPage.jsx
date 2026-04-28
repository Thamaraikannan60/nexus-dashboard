import { useState } from 'react'
import { Sun, Moon, Bell, Shield, Palette, User, Save, Check } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

function Section({ title, icon: Icon, children }) {
  return (
    <div className="card p-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100 dark:border-surface-border">
        <div className="w-7 h-7 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-500">
          <Icon size={15} />
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{label}</p>
        {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200
          ${checked ? 'bg-brand-500' : 'bg-gray-200 dark:bg-surface-border'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm
                          transition-transform duration-200 ${checked ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  )
}

export default function SettingsPage() {
  const { dark, toggle } = useTheme()
  const { user } = useAuth()

  const [prefs, setPrefs] = useState({
    emailNotif: true, pushNotif: false, weeklyReport: true,
    twoFactor: false, sessionTimeout: true,
  })
  const [saved, setSaved] = useState(false)

  const setPref = (key, val) => setPrefs(p => ({ ...p, [key]: val }))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-5">

      {/* ── Profile ── */}
      <Section title="Profile" icon={User}>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-400 to-violet-500
                          flex items-center justify-center text-white text-lg font-bold">
            {user?.avatar}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">{user?.name}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>
            <span className="text-xs px-2 py-0.5 rounded-full bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 font-medium mt-1 inline-block">
              {user?.role}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Full Name',   value: user?.name,  name: 'name' },
            { label: 'Email',       value: user?.email, name: 'email' },
            { label: 'Role',        value: user?.role,  name: 'role', disabled: true },
            { label: 'Department',  value: 'Engineering', name: 'dept' },
          ].map(f => (
            <div key={f.name}>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">{f.label}</label>
              <input
                defaultValue={f.value}
                disabled={f.disabled}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm
                           bg-gray-50 dark:bg-surface-hover
                           border border-gray-200 dark:border-surface-border
                           text-gray-900 dark:text-white
                           disabled:opacity-50 disabled:cursor-not-allowed
                           focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* ── Appearance ── */}
      <Section title="Appearance" icon={Palette}>
        <Toggle
          checked={dark}
          onChange={toggle}
          label="Dark Mode"
          description="Switch between light and dark interface"
        />
        <div className="pt-3">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">Accent Color</p>
          <div className="flex gap-2">
            {['#6366f1','#8b5cf6','#06b6d4','#10b981','#f59e0b','#ef4444'].map(c => (
              <button
                key={c}
                title={c}
                className="w-8 h-8 rounded-full border-2 border-transparent hover:scale-110 transition-transform"
                style={{ background: c }}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* ── Notifications ── */}
      <Section title="Notifications" icon={Bell}>
        <div className="divide-y divide-gray-50 dark:divide-surface-border">
          <Toggle checked={prefs.emailNotif}  onChange={v => setPref('emailNotif', v)}  label="Email Notifications"  description="Receive alerts via email" />
          <Toggle checked={prefs.pushNotif}   onChange={v => setPref('pushNotif', v)}   label="Push Notifications"   description="Browser push notifications" />
          <Toggle checked={prefs.weeklyReport}onChange={v => setPref('weeklyReport', v)}label="Weekly Reports"       description="Get a summary every Monday" />
        </div>
      </Section>

      {/* ── Security ── */}
      <Section title="Security" icon={Shield}>
        <div className="divide-y divide-gray-50 dark:divide-surface-border">
          <Toggle checked={prefs.twoFactor}      onChange={v => setPref('twoFactor', v)}      label="Two-Factor Authentication" description="Require 2FA on every login" />
          <Toggle checked={prefs.sessionTimeout} onChange={v => setPref('sessionTimeout', v)} label="Auto Session Timeout"      description="Sign out after 30 min of inactivity" />
        </div>
      </Section>

      {/* ── Save button ── */}
      <div className="flex justify-end pb-4">
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold
                      shadow-lg transition-all duration-200
                      ${saved
                        ? 'bg-emerald-500 shadow-emerald-500/25 text-white'
                        : 'bg-brand-500 shadow-brand-500/25 text-white hover:bg-brand-600'
                      }`}
        >
          {saved ? <><Check size={15} /> Saved!</> : <><Save size={15} /> Save Changes</>}
        </button>
      </div>
    </div>
  )
}
