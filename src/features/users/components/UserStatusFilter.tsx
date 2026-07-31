import type { UserStatus } from '../types/user'

interface UserStatusFilterProps {
  value: UserStatus | 'all'
  onChange: (value: UserStatus | 'all') => void
}

export function UserStatusFilter({ value, onChange }: UserStatusFilterProps) {
  return (
    <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 h-10 text-sm text-slate-600 shadow-sm">
      <span className="text-slate-500">Estado</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value as UserStatus | 'all')}
        className="rounded-lg border border-slate-200 bg-slate-50 px-2 h-10 text-sm text-slate-700 outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/10"
      >
        <option value="all">Todos</option>
        <option value="active">Activos</option>
        <option value="inactive">Inactivos</option>
      </select>
    </label>
  )
}
