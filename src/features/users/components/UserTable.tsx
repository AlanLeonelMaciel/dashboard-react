import { Pencil, Trash2 } from 'lucide-react'
import { Badge } from '../../../components/ui/Badge'
import { DataTable, type DataTableColumn } from '../../../components/data-table/components/DataTable'
import { TableRowActions, type TableAction } from '../../../components/data-table/components/TableRowActions'
import type { User } from '../types/user'

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (userId: string) => void
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  const columns: DataTableColumn<User>[] = [
    {
      header: 'Nombre',
      cell: user => <span className="font-medium text-slate-900">{user.name}</span>,
      cellClassName: 'whitespace-nowrap',
    },
    {
      header: 'Correo',
      cell: user => <span className="text-slate-500">{user.email}</span>,
      cellClassName: 'whitespace-nowrap',
    },
    {
      header: 'Rol',
      cell: user => <span className="text-slate-500">{user.role}</span>,
      cellClassName: 'whitespace-nowrap',
    },
    {
      header: 'Estado',
      cell: user => (
        <Badge variant={user.status === 'active' ? 'success' : 'default'}>
          {user.status === 'active' ? 'Activo' : 'Inactivo'}
        </Badge>
      ),
      cellClassName: 'whitespace-nowrap',
    },
    {
      header: 'Acciones',
      align: 'center',
      cell: user => {
        const actions: TableAction<User>[] = [
          { id: 'edit', label: 'Editar', icon: <Pencil className="size-4" />, onClick: u => onEdit(u) },
          { id: 'delete', label: 'Eliminar', icon: <Trash2 className="size-4" />, variant: 'danger', onClick: u => onDelete(u.id) },
        ]

        return <TableRowActions row={user} actions={actions} />
      },
      cellClassName: 'whitespace-nowrap pr-4',
      headerClassName: 'pr-4',
    },
  ]

  return (
    <DataTable
      data={users}
      columns={columns}
      getRowId={user => user.id}
      emptyState={<p className="text-sm text-slate-500">No se encontraron usuarios.</p>}
    />
  )
}
