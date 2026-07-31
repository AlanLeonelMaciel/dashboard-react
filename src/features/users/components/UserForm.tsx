import { useState } from 'react'
import { Button } from '../../../components/ui/Button'
import type { User, UserRole, UserStatus } from '../types/user'

type UserFormData = Pick<User, 'name' | 'email' | 'role' | 'status'>

interface UserFormProps {
  initialData?: UserFormData
  onSubmit: (data: UserFormData) => void
  onCancel: () => void
}

const roles: UserRole[] = ['Admin', 'Editor', 'Viewer']

export function UserForm({ initialData, onSubmit, onCancel }: UserFormProps) {
  const [name, setName] = useState(initialData?.name ?? '')
  const [email, setEmail] = useState(initialData?.email ?? '')
  const [role, setRole] = useState<UserRole>(initialData?.role ?? 'Viewer')
  const [status, setStatus] = useState<UserStatus>(initialData?.status ?? 'active')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ name, email, role, status })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Nombre</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm shadow-xs placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Correo</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm shadow-xs placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Rol</label>
        <select
          value={role}
          onChange={e => setRole(e.target.value as UserRole)}
          className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm shadow-xs focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          {roles.map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="status"
          checked={status === 'active'}
          onChange={e => setStatus(e.target.checked ? 'active' : 'inactive')}
          className="size-4 rounded border-slate-300 text-primary-600 focus:ring-primary-600"
        />
        <label htmlFor="status" className="text-sm font-medium text-slate-700">
          Activo
        </label>
      </div>
      <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">
          {initialData ? 'Guardar cambios' : 'Crear usuario'}
        </Button>
      </div>
    </form>
  )
}
