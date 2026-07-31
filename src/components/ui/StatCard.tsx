import type { ReactNode } from 'react'

const colorThemes: Record<string, { bg: string; icon: string }> = {
  primary: { bg: 'bg-primary-50', icon: 'text-primary-600' },
  accent: { bg: 'bg-accent-50', icon: 'text-accent-600' },
  amber: { bg: 'bg-amber-50', icon: 'text-amber-600' },
  rose: { bg: 'bg-rose-50', icon: 'text-rose-600' },
}

interface StatCardProps {
  title: string
  value: string | number
  icon: ReactNode
  trend?: string | number
  colorTheme?: string
}

export function StatCard({ title, value, icon, trend, colorTheme = 'primary' }: StatCardProps) {
  const theme = colorThemes[colorTheme] ?? colorThemes.primary
  const isPositive = typeof trend === 'string' ? trend.startsWith('+') : typeof trend === 'number' && trend > 0

  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-semibold text-slate-800">{value}</p>
        {trend && (
          <p className={`text-sm font-medium ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
            {trend}
          </p>
        )}
      </div>
      <div className={`rounded-lg p-3 ${theme.bg}`}>
        <div className={theme.icon}>{icon}</div>
      </div>
    </div>
  )
}
