import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Save, RotateCcw, ArrowLeft, UserPlus, Building2, Tags } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { Modal } from '../../../components/ui/Modal'
import { AuthorCreate } from './AuthorCreate'
import { EditorialCreate } from './EditorialCreate'
import { GeneroCreate } from './GeneroCreate'

const bookSchema = z.object({
  isbn: z.string().min(1, 'ISBN es requerido'),
  titulo: z.string().min(1, 'Título es requerido'),
  formato: z.string().min(1, 'Formato es requerido'),
  cantidadPaginas: z.number({ message: 'Debe ser numérico' }).int().positive('Debe ser positivo'),
  precio: z.number({ message: 'Debe ser numérico' }).positive('Debe ser positivo'),
  stock: z.number({ message: 'Debe ser numérico' }).int().nonnegative('No puede ser negativo'),
  tipoTapa: z.string().min(1, 'Tipo de tapa es requerido'),
  autor: z.string().min(1, 'Seleccioná un autor'),
  editorial: z.string().min(1, 'Seleccioná una editorial'),
  genero: z.string().min(1, 'Seleccioná un género'),
  status: z.enum(['por_ingresar', 'catálogo', 'novedad', 'oferta'] as const, {
    message: 'Seleccioná un status',
  }),
  resumen: z.string().optional(),
  observaciones: z.string().optional(),
})

type BookFormData = z.infer<typeof bookSchema>

const initialAutores = [
  'Gabriel García Márquez',
  'Julio Cortázar',
  'Isabel Allende',
  'Jorge Luis Borges',
  'Mario Vargas Llosa',
]

const initialEditoriales = [
  'Sudamericana',
  'Alfaguara',
  'Planeta',
  'Anagrama',
  'Fondo de Cultura Económica',
]

const initialGeneros = [
  'Novela',
  'Cuento',
  'Poesía',
  'Ensayo',
  'Ficción',
  'No Ficción',
]

interface BookCreateProps {
  userRole?: string
  onSave?: (data: BookFormData) => void
  onBack?: () => void
}

export function BookCreate({ userRole, onSave, onBack }: BookCreateProps) {
  const [isAuthorModalOpen, setIsAuthorModalOpen] = useState(false)
  const [isEditorialModalOpen, setIsEditorialModalOpen] = useState(false)
  const [isGeneroModalOpen, setIsGeneroModalOpen] = useState(false)
  const [autores, setAutores] = useState(initialAutores)
  const [editoriales, setEditoriales] = useState(initialEditoriales)
  const [generos, setGeneros] = useState(initialGeneros)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      isbn: '',
      titulo: '',
      formato: '',
      cantidadPaginas: 0,
      precio: 0,
      stock: 0,
      tipoTapa: '',
      autor: '',
      editorial: '',
      genero: '',
      status: undefined,
      resumen: '',
      observaciones: '',
    },
  })

  const onSubmit = (data: BookFormData) => {
    onSave?.(data)
  }

  const inputClass = (error?: string) =>
    `block w-full rounded-xl border ${error ? 'border-red-500' : 'border-slate-300'} bg-white px-3 py-2.5 text-sm shadow-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500`

  const selectClass = (error?: string) =>
    `block w-full rounded-xl border ${error ? 'border-red-500' : 'border-slate-300'} bg-white px-3 py-2.5 text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-primary-500`

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Identificación</h4>
              <div>
                <label className="block text-sm font-medium text-slate-700">Autor</label>
                <select {...register('autor')} className={selectClass(errors.autor?.message)}>
                  <option value="">Seleccionar autor</option>
                  {autores.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
                {errors.autor && <p className="mt-1 text-xs text-red-500">{errors.autor.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Editorial</label>
                <select {...register('editorial')} className={selectClass(errors.editorial?.message)}>
                  <option value="">Seleccionar editorial</option>
                  {editoriales.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
                {errors.editorial && <p className="mt-1 text-xs text-red-500">{errors.editorial.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Género</label>
                <select {...register('genero')} className={selectClass(errors.genero?.message)}>
                  <option value="">Seleccionar género</option>
                  {generos.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                {errors.genero && <p className="mt-1 text-xs text-red-500">{errors.genero.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">ISBN</label>
                <input type="text" {...register('isbn')} placeholder="978-3-16-148410-0" className={inputClass(errors.isbn?.message)} />
                {errors.isbn && <p className="mt-1 text-xs text-red-500">{errors.isbn.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Título</label>
                <input type="text" {...register('titulo')} placeholder="Cien años de soledad" className={inputClass(errors.titulo?.message)} />
                {errors.titulo && <p className="mt-1 text-xs text-red-500">{errors.titulo.message}</p>}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Detalles</h4>
              <div>
                <label className="block text-sm font-medium text-slate-700">Formato</label>
                <input type="text" {...register('formato')} placeholder="Tapa dura / Bolsillo" className={inputClass(errors.formato?.message)} />
                {errors.formato && <p className="mt-1 text-xs text-red-500">{errors.formato.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Cantidad de Páginas</label>
                <input type="number" {...register('cantidadPaginas', { valueAsNumber: true })} placeholder="350" className={inputClass(errors.cantidadPaginas?.message)} />
                {errors.cantidadPaginas && <p className="mt-1 text-xs text-red-500">{errors.cantidadPaginas.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Precio</label>
                <input type="number" step="0.01" {...register('precio', { valueAsNumber: true })} placeholder="29.99" className={inputClass(errors.precio?.message)} />
                {errors.precio && <p className="mt-1 text-xs text-red-500">{errors.precio.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Stock</label>
                <input type="number" {...register('stock', { valueAsNumber: true })} placeholder="50" className={inputClass(errors.stock?.message)} />
                {errors.stock && <p className="mt-1 text-xs text-red-500">{errors.stock.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Tipo de Tapa</label>
                <select {...register('tipoTapa')} className={selectClass(errors.tipoTapa?.message)}>
                  <option value="">Seleccionar tipo</option>
                  <option value="blanda">Blanda</option>
                  <option value="dura">Dura</option>
                  <option value="espiral">Espiral</option>
                  <option value="cartoné">Cartoné</option>
                </select>
                {errors.tipoTapa && <p className="mt-1 text-xs text-red-500">{errors.tipoTapa.message}</p>}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Estado y Notas</h4>
              <div>
                <label className="block text-sm font-medium text-slate-700">Status</label>
                <select {...register('status')} className={selectClass(errors.status?.message)}>
                  <option value="">Seleccionar status</option>
                  <option value="por_ingresar">Por Ingresar</option>
                  <option value="catálogo">Catálogo</option>
                  <option value="novedad">Novedad</option>
                  <option value="oferta">Oferta</option>
                </select>
                {errors.status && <p className="mt-1 text-xs text-red-500">{errors.status.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Resumen</label>
                <textarea {...register('resumen')} rows={4} placeholder="Breve descripción del libro..." className={inputClass(errors.resumen?.message)} />
                {errors.resumen && <p className="mt-1 text-xs text-red-500">{errors.resumen.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Observaciones</label>
                <textarea {...register('observaciones')} rows={4} placeholder="Notas internas..." className={inputClass(errors.observaciones?.message)} />
                {errors.observaciones && <p className="mt-1 text-xs text-red-500">{errors.observaciones.message}</p>}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Gestión Rápida</p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={() => setIsAuthorModalOpen(true)}>
              <UserPlus className="size-4" />
              Nuevo Autor
            </Button>
            {userRole === 'Admin' && (
              <Button type="button" variant="secondary" onClick={() => setIsEditorialModalOpen(true)}>
                <Building2 className="size-4" />
                Nueva Editorial
              </Button>
            )}
            {userRole === 'Admin' && (
              <Button type="button" variant="secondary" onClick={() => setIsGeneroModalOpen(true)}>
                <Tags className="size-4" />
                Nuevo Género
              </Button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex gap-2">
            <Button type="button" variant="secondary" onClick={() => reset()}>
              <RotateCcw className="size-4" />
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

      <Modal
        isOpen={isAuthorModalOpen}
        onClose={() => setIsAuthorModalOpen(false)}
        title="Nuevo Autor"
        footer={
          <Button type="submit" form="author-form">
            <Save className="size-4" />
            Guardar
          </Button>
        }
      >
        <AuthorCreate
          variant="modal"
          onSave={data => {
            const fullName = `${data.nombre} ${data.apellido}`
            setAutores(prev => [...prev, fullName])
            setValue('autor', fullName, { shouldDirty: true })
          }}
          onSuccess={() => setIsAuthorModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isEditorialModalOpen}
        onClose={() => setIsEditorialModalOpen(false)}
        title="Nueva Editorial"
        footer={
          <Button type="submit" form="editorial-form">
            <Save className="size-4" />
            Guardar
          </Button>
        }
      >
        <EditorialCreate
          variant="modal"
          onSave={data => {
            setEditoriales(prev => [...prev, data.nombre])
            setValue('editorial', data.nombre, { shouldDirty: true })
          }}
          onSuccess={() => setIsEditorialModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isGeneroModalOpen}
        onClose={() => setIsGeneroModalOpen(false)}
        title="Nuevo Género"
        footer={
          <Button type="submit" form="genero-form">
            <Save className="size-4" />
            Guardar
          </Button>
        }
      >
        <GeneroCreate
          variant="modal"
          onSave={data => {
            setGeneros(prev => [...prev, data.descripcion])
            setValue('genero', data.descripcion, { shouldDirty: true })
          }}
          onSuccess={() => setIsGeneroModalOpen(false)}
        />
      </Modal>
    </>
  )
}
