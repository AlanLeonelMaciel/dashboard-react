import { UserCheck, TrendingUp, DollarSign } from 'lucide-react'
import { StatCard } from '../../components/ui/StatCard'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const kpiData = [
  { label: 'Usuarios Activos', value: '1,893', icon: UserCheck, color: 'accent' },
  { label: 'Tasa de Actividad', value: '77%', icon: TrendingUp, color: 'amber' },
  { label: 'Ingresos', value: '$12,430', icon: DollarSign, color: 'rose' },
]

const chartData = [
  { month: 'Feb', usuarios: 1200 },
  { month: 'Mar', usuarios: 1450 },
  { month: 'Abr', usuarios: 1380 },
  { month: 'May', usuarios: 1620 },
  { month: 'Jun', usuarios: 1890 },
  { month: 'Jul', usuarios: 2100 },
]

const recentActivity = [
  { action: 'Nuevo usuario registrado', user: 'Ana García', time: 'Hace 5 min' },
  { action: 'Usuario eliminado', user: 'Pedro Ramírez', time: 'Hace 18 min' },
  { action: 'Rol actualizado', user: 'Carlos López', time: 'Hace 1 h' },
  { action: 'Configuración actualizada', user: 'Admin', time: 'Hace 2 h' },
  { action: 'Nuevo usuario registrado', user: 'Sofía Torres', time: 'Hace 3 h' },
]

export function HomePage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiData.map(kpi => (
          <StatCard
            key={kpi.label}
            title={kpi.label}
            value={kpi.value}
            icon={<kpi.icon className="size-5" />}
            colorTheme={kpi.color}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <div className="size-1.5 rounded-full bg-primary-500" />
            <h3 className="text-sm font-semibold text-slate-800">Evolución de Usuarios</h3>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorUsuarios" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="usuarios"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  fill="url(#colorUsuarios)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <div className="size-1.5 rounded-full bg-accent-500" />
            <h3 className="text-sm font-semibold text-slate-800">Actividad Reciente</h3>
          </div>
          <ul className="space-y-4">
            {recentActivity.map((item, i) => (
              <li key={i} className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-slate-50">
                <div className="mt-1.5 size-2 shrink-0 rounded-full bg-primary-500" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800">{item.action}</p>
                  <p className="text-xs text-slate-500">
                    {item.user} &middot; {item.time}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
