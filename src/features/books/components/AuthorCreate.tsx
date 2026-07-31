import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Save, ArrowLeft, UserPlus } from 'lucide-react'
import { Button } from '../../../components/ui/Button'

const authorSchema = z.object({
  apellido: z.string().min(1, 'El apellido es requerido'),
  nombre: z.string().min(1, 'El nombre es requerido'),
})

type AuthorFormData = z.infer<typeof authorSchema>

interface AuthorCreateProps {
  onSave?: (data: AuthorFormData) => void
  onBack?: () => void
  variant?: 'page' | 'modal'
  onSuccess?: () => void
}

export function AuthorCreate({ onSave, onBack, variant = 'page', onSuccess }: AuthorCreateProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AuthorFormData>({
    resolver: zodResolver(authorSchema),
    defaultValues: { apellido: '', nombre: '' },
  })

  const onSubmit = (data: AuthorFormData) => {
    onSave?.(data)
    reset()
    onSuccess?.()
  }

  const inputClass = (error?: string) =>
    `block w-full rounded-xl border ${error ? 'border-red-500' : 'border-slate-300'} bg-white px-3 py-2.5 text-sm shadow-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500`

  if (variant === 'modal') {
    return (
      <form id="author-form" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="block text-sm font-medium text-slate-700">Apellido</label>
          <input
            type="text"
            {...register('apellido')}
            placeholder="Ingrese apellido"
            autoFocus
            className={inputClass(errors.apellido?.message)}
          />
          {errors.apellido && <p className="mt-1 text-xs text-red-500">{errors.apellido.message}</p>}
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-slate-700">Nombre</label>
          <input
            type="text"
            {...register('nombre')}
            placeholder="Ingrese nombre"
            className={inputClass(errors.nombre?.message)}
          />
          {errors.nombre && <p className="mt-1 text-xs text-red-500">{errors.nombre.message}</p>}
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-lg space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
            <UserPlus className="size-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Nuevo Autor</h2>
            <p className="text-xs text-slate-500">Completá los datos del autor</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Apellido</label>
            <input
              type="text"
              {...register('apellido')}
              placeholder="Ingrese apellido"
              autoFocus
              className={inputClass(errors.apellido?.message)}
            />
            {errors.apellido && <p className="mt-1 text-xs text-red-500">{errors.apellido.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Nombre</label>
            <input
              type="text"
              {...register('nombre')}
              placeholder="Ingrese nombre"
              className={inputClass(errors.nombre?.message)}
            />
            {errors.nombre && <p className="mt-1 text-xs text-red-500">{errors.nombre.message}</p>}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={() => reset()}>
            Limpiar
          </Button>
          {onBack && (
            <Button type="button" variant="secondary" onClick={onBack}>
              <ArrowLeft className="size-4" />
              Volver
            </Button>
          )}
        </div>
        <Button type="submit" disabled={isSubmitting}>
          <Save className="size-4" />
          Guardar
        </Button>
      </div>
    </form>
  )
}
