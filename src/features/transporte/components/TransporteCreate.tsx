import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { Save, RotateCcw, Truck } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import type { Transporte } from '../types'
import { initialTransportes } from '../hooks/initialData'

const transportSchema = z.object({
  nombre: z.string().min(1, 'Nombre/Razón Social es requerido'),
  direccion: z.string().min(1, 'Dirección es requerida'),
  localidad: z.string().min(1, 'Localidad es requerida'),
  telefono: z.string().min(1, 'Teléfono es requerido'),
  localidadesDestino: z.string().min(1, 'Localidades destino es requerido'),
  email: z.string().optional(),
  contacto: z.string().optional(),
  observaciones: z.string().max(45, 'Máximo 45 caracteres').optional(),
})

type TransportFormData = z.infer<typeof transportSchema>

export function TransporteCreate({ operador }: { operador?: string }) {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TransportFormData>({
    resolver: zodResolver(transportSchema),
    defaultValues: {
      nombre: '',
      direccion: '',
      localidad: '',
      telefono: '',
      localidadesDestino: '',
      email: '',
      contacto: '',
      observaciones: '',
    },
  })

  const onSubmit = (data: TransportFormData) => {
    const raw = localStorage.getItem('transportes')
    const stored: Transporte[] = raw ? JSON.parse(raw) : [...initialTransportes]
    const newId = stored.length > 0 ? Math.max(...stored.map(t => t.id)) + 1 : 1
    stored.push({ id: newId, nombre: data.nombre, direccion: data.direccion, localidad: data.localidad, telefono: data.telefono, localidadesDestino: data.localidadesDestino, email: data.email ?? '', contacto: data.contacto ?? '', observaciones: data.observaciones ?? '' })
    localStorage.setItem('transportes', JSON.stringify(stored))
    navigate('/transporte')
  }

  const inputClass = (error?: string) =>
    `block w-full rounded-xl border ${error ? 'border-red-500' : 'border-slate-300'} bg-white px-3 py-2.5 text-sm shadow-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500`

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
            <Truck className="size-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Alta Transporte Nuevo</h2>
            {operador && (
              <p className="text-xs text-slate-500">Operador: {operador}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Nombre/Razón Social</label>
              <input type="text" {...register('nombre')} placeholder="Razón social" autoFocus className={inputClass(errors.nombre?.message)} />
              {errors.nombre && <p className="mt-1 text-xs text-red-500">{errors.nombre.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Calle y número</label>
              <input type="text" {...register('direccion')} placeholder="Av. Siempre Viva 123" className={inputClass(errors.direccion?.message)} />
              {errors.direccion && <p className="mt-1 text-xs text-red-500">{errors.direccion.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Localidad</label>
              <input type="text" {...register('localidad')} placeholder="Buenos Aires" className={inputClass(errors.localidad?.message)} />
              {errors.localidad && <p className="mt-1 text-xs text-red-500">{errors.localidad.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Teléfono</label>
              <input type="text" {...register('telefono')} placeholder="11-1234-5678" className={inputClass(errors.telefono?.message)} />
              {errors.telefono && <p className="mt-1 text-xs text-red-500">{errors.telefono.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Localidades Destino</label>
              <input type="text" {...register('localidadesDestino')} placeholder="Córdoba, Rosario" className={inputClass(errors.localidadesDestino?.message)} />
              {errors.localidadesDestino && <p className="mt-1 text-xs text-red-500">{errors.localidadesDestino.message}</p>}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input type="email" {...register('email')} placeholder="contacto@transporte.com" className={inputClass(errors.email?.message)} />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Persona para contacto</label>
              <input type="text" {...register('contacto')} placeholder="Nombre del contacto" className={inputClass(errors.contacto?.message)} />
              {errors.contacto && <p className="mt-1 text-xs text-red-500">{errors.contacto.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Observaciones</label>
              <textarea {...register('observaciones')} rows={3} maxLength={45} placeholder="Notas..." className={inputClass(errors.observaciones?.message)} />
              {errors.observaciones && <p className="mt-1 text-xs text-red-500">{errors.observaciones.message}</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={() => reset()}>
            <RotateCcw className="size-4" />
            Borrar datos
          </Button>
        </div>
        <Button type="submit" disabled={isSubmitting}>
          <Save className="size-4" />
          Grabar Datos
        </Button>
      </div>
    </form>
  )
}
