import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Info, Pencil, Trash2, Save, X, UserCheck } from 'lucide-react'
import { Modal } from '../../components/ui/Modal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { Button } from '../../components/ui/Button'
import { DataTable, type DataTableColumn } from '../../components/data-table/components/DataTable'
import { DataTablePagination } from '../../components/data-table/components/DataTablePagination'
import { TransporteToolbar } from './components/TransporteToolbar'
import { useTablePagination } from '../../components/data-table/hooks/useTablePagination'
import type { Transporte } from './types'
import { initialTransportes } from './hooks/initialData'

interface VinUser {
  dni: string
  name: string
  email: string
  role: string
  status: string
}

const USERS: VinUser[] = [
  { dni: '00000001', name: 'Ana García', email: 'ana@ejemplo.com', role: 'Admin', status: 'Activo' },
  { dni: '00000002', name: 'Carlos López', email: 'carlos@ejemplo.com', role: 'Editor', status: 'Activo' },
  { dni: '00000003', name: 'María Rodríguez', email: 'maria@ejemplo.com', role: 'Viewer', status: 'Inactivo' },
  { dni: '00000004', name: 'Juan Martínez', email: 'juan@ejemplo.com', role: 'Editor', status: 'Activo' },
  { dni: '00000005', name: 'Laura Sánchez', email: 'laura@ejemplo.com', role: 'Viewer', status: 'Activo' },
  { dni: '00000006', name: 'Pedro Ramírez', email: 'pedro@ejemplo.com', role: 'Admin', status: 'Inactivo' },
  { dni: '00000007', name: 'Sofía Torres', email: 'sofia@ejemplo.com', role: 'Editor', status: 'Activo' },
  { dni: '00000008', name: 'Diego Castillo', email: 'diego@ejemplo.com', role: 'Viewer', status: 'Inactivo' },
]

export function TransportePage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [transportes, setTransportes] = useState<Transporte[]>(() => {
    try {
      const stored = localStorage.getItem('transportes')
      const parsed: Transporte[] = stored ? JSON.parse(stored) : []
      if (parsed.length > 0 && parsed[0].nombre) return parsed
    } catch { }
    localStorage.setItem('transportes', JSON.stringify(initialTransportes))
    return initialTransportes
  })
  const [selected, setSelected] = useState<Transporte | null>(null)
  const [editing, setEditing] = useState<Transporte | null>(null)
  const [vincularMode, setVincularMode] = useState(false)
  const [userSearch, setUserSearch] = useState('')
  const [selectedUser, setSelectedUser] = useState<VinUser | null>(null)
  const [confirmingId, setConfirmingId] = useState<number | null>(null)
  const [deletingTransporte, setDeletingTransporte] = useState(false)

  useEffect(() => {
    localStorage.setItem('transportes', JSON.stringify(transportes))
  }, [transportes])

  const filtered = transportes.filter(
    t =>
      t.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toString().includes(searchQuery) ||
      t.localidad.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const {
    paginatedItems: paginatedTransportes,
    totalItems,
    startItem,
    endItem,
    hasPrevious,
    hasNext,
    previousPage,
    nextPage,
    setCurrentPage,
  } = useTablePagination(filtered, 10)

  const handleDelete = (id: number) => {
    setConfirmingId(id)
  }

  const filteredUsers = USERS.filter(
    u =>
      u.dni.includes(userSearch) ||
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()),
  )

  const handleOpenDetail = (t: Transporte) => {
    setSelected(t)
    setVincularMode(false)
    setUserSearch('')
    setSelectedUser(null)
  }

  const detailRow = (label: string, value: string | number) => (
    <div className="flex justify-between gap-4">
      <span className="text-sm font-medium text-slate-500">{label}</span>
      <span className="text-sm text-slate-800">{value || '—'}</span>
    </div>
  )

  const inputClass =
    'block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm shadow-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500'

  const columns: DataTableColumn<Transporte>[] = [
    { header: 'ID Transporte', cell: transporte => <span className="font-mono font-medium text-slate-900">{transporte.id}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Nombre', cell: transporte => <span className="font-medium text-slate-900">{transporte.nombre}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Dirección', cell: transporte => <span className="text-slate-500">{transporte.direccion}, {transporte.localidad}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Destinos', cell: transporte => <span className="text-slate-500">{transporte.localidadesDestino}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Teléfono', cell: transporte => <span className="text-slate-500">{transporte.telefono}</span>, cellClassName: 'whitespace-nowrap' },
    {
      header: 'Acciones',
      align: 'center',
      cell: transporte => (
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => handleOpenDetail(transporte)}
            className="inline-flex items-center rounded-full p-2 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-primary-600"
            title="Ver detalle"
          >
            <Info className="size-4" />
          </button>
          <button
            onClick={() => setEditing({ ...transporte })}
            className="inline-flex items-center rounded-full p-2 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-primary-600"
            title="Editar"
          >
            <Pencil className="size-4" />
          </button>
          <button
            onClick={() => handleDelete(transporte.id)}
            className="inline-flex items-center rounded-full p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
            title="Eliminar"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ),
      cellClassName: 'whitespace-nowrap pr-4',
      headerClassName: 'pr-4',
    },
  ]

  return (
    <div className="space-y-6">
      <TransporteToolbar
        searchQuery={searchQuery}
        onSearchChange={value => {
          setSearchQuery(value)
          setCurrentPage(1)
        }}
        onAdd={() => navigate('/transporte/new')}
      />

      <DataTable
        data={paginatedTransportes}
        columns={columns}
        getRowId={transporte => String(transporte.id)}
        emptyState={<p className="text-sm text-slate-500">No se encontraron transportes.</p>}
      />

      <DataTablePagination
        startItem={startItem}
        endItem={endItem}
        totalItems={totalItems}
        hasPrevious={hasPrevious}
        hasNext={hasNext}
        onPrevious={previousPage}
        onNext={nextPage}
      />

      <Modal
        isOpen={!!selected}
        onClose={() => { setSelected(null); setVincularMode(false); setSelectedUser(null); setUserSearch('') }}
        title={vincularMode ? 'Vincular Cliente' : (selected?.nombre ?? '')}
        footer={
          vincularMode ? (
            <div className="flex gap-2">
              <Button type="button" variant="secondary" onClick={() => { setVincularMode(false); setSelectedUser(null); setUserSearch('') }}>
                <X className="size-4" />
                Cancelar
              </Button>
              <Button type="button" disabled={!selectedUser} onClick={() => { alert(`Cliente ${selectedUser?.name} vinculado a ${selected?.nombre}`); setVincularMode(false); setSelectedUser(null); setUserSearch('') }}>
                <UserCheck className="size-4" />
                Confirmar
              </Button>
            </div>
          ) : undefined
        }
      >
        {selected && !vincularMode && (
          <div className="space-y-3">
            {detailRow('ID Transporte', selected.id)}
            {detailRow('Nombre', selected.nombre)}
            <hr className="border-slate-200" />
            {detailRow('Dirección', selected.direccion)}
            {detailRow('Localidad', selected.localidad)}
            {detailRow('Teléfono', selected.telefono)}
            <hr className="border-slate-200" />
            {detailRow('Destinos', selected.localidadesDestino)}
            <hr className="border-slate-200" />
            {detailRow('Email', selected.email)}
            {detailRow('Contacto', selected.contacto)}
            {selected.observaciones && (
              <div>
                <span className="text-sm font-medium text-slate-500">Observaciones</span>
                <p className="mt-1 text-sm text-slate-700">{selected.observaciones}</p>
              </div>
            )}
            <hr className="border-slate-200" />
            <Button type="button" variant="secondary" className="w-full" onClick={() => setVincularMode(true)}>
              <UserCheck className="size-4" />
              Vincular Cliente
            </Button>
          </div>
        )}
        {selected && vincularMode && (
          <div className="space-y-4">
            <div className="relative">
              <label className="block text-sm font-medium text-slate-700">Buscar por DNI, nombre o email</label>
              <input
                type="text"
                placeholder="Ej: 00000001, Ana, ana@..."
                value={selectedUser ? `${selectedUser.dni} - ${selectedUser.name} (${selectedUser.email})` : userSearch}
                onChange={e => { setUserSearch(e.target.value); setSelectedUser(null) }}
                autoFocus
                className={inputClass}
              />
              {!selectedUser && userSearch && filteredUsers.length > 0 && (
                <div className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded-xl border border-slate-200 bg-white shadow-lg">
                  {filteredUsers.map(u => (
                    <button
                      key={u.dni}
                      type="button"
                      onClick={() => { setSelectedUser(u); setUserSearch('') }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-primary-50"
                    >
                      <span className="font-mono text-xs text-slate-400">{u.dni}</span>
                      <span className="font-medium text-slate-800">{u.name}</span>
                      <span className="ml-auto text-xs text-slate-400">{u.email}</span>
                    </button>
                  ))}
                </div>
              )}
              {!selectedUser && userSearch && filteredUsers.length === 0 && (
                <p className="mt-1 text-xs text-slate-400">No se encontraron clientes.</p>
              )}
            </div>
            {selectedUser && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Datos del usuario</p>
                <div className="space-y-2">
                  {detailRow('DNI', selectedUser.dni)}
                  {detailRow('Nombre', selectedUser.name)}
                  {detailRow('Email', selectedUser.email)}
                  {detailRow('Rol', selectedUser.role)}
                  <div className="flex justify-between gap-4">
                    <span className="text-sm font-medium text-slate-500">Estado</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${selectedUser.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-700'}`}>
                      {selectedUser.status}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!confirmingId}
        title="Confirmar eliminación"
        description="¿Estás seguro de eliminar este transporte?"
        confirmLabel="Eliminar"
        cancelLabel="Cancelar"
        onCancel={() => setConfirmingId(null)}
        onConfirm={async () => {
          setDeletingTransporte(true)
          await new Promise(resolve => setTimeout(resolve, 300))
          setTransportes(prev => prev.filter(t => t.id !== confirmingId))
          setDeletingTransporte(false)
          setConfirmingId(null)
        }}
        loading={deletingTransporte}
      />

      <Modal
        isOpen={!!editing}
        onClose={() => setEditing(null)}
        title={editing ? `Editando: ${editing.nombre}` : ''}
        footer={
          <div className="flex gap-2">
            <Button type="button" variant="secondary" onClick={() => setEditing(null)}>
              <X className="size-4" />
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={() => {
                if (editing) {
                  setTransportes(prev => prev.map(t => (t.id === editing.id ? editing : t)))
                  setEditing(null)
                }
              }}
            >
              <Save className="size-4" />
              Guardar
            </Button>
          </div>
        }
      >
        {editing && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Nombre/Razón Social</label>
              <input
                type="text"
                value={editing.nombre}
                onChange={e => setEditing({ ...editing, nombre: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Dirección</label>
              <input
                type="text"
                value={editing.direccion}
                onChange={e => setEditing({ ...editing, direccion: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Localidad</label>
              <input
                type="text"
                value={editing.localidad}
                onChange={e => setEditing({ ...editing, localidad: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Teléfono</label>
              <input
                type="text"
                value={editing.telefono}
                onChange={e => setEditing({ ...editing, telefono: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Destinos</label>
              <input
                type="text"
                value={editing.localidadesDestino}
                onChange={e => setEditing({ ...editing, localidadesDestino: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                value={editing.email}
                onChange={e => setEditing({ ...editing, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Contacto</label>
              <input
                type="text"
                value={editing.contacto}
                onChange={e => setEditing({ ...editing, contacto: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Observaciones</label>
              <textarea
                rows={3}
                value={editing.observaciones}
                onChange={e => setEditing({ ...editing, observaciones: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
