import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Users, UserCheck } from 'lucide-react'
import { Modal } from '../../components/ui/Modal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { StatCard } from '../../components/ui/StatCard'
import { StatsGrid } from '../../components/ui/StatsGrid'
import { useUsers } from './hooks/useUsers'
import { UserToolbar } from './components/UserToolbar'
import { UserTable } from './components/UserTable'
import { UserForm } from './components/UserForm'
import { UserStatusFilter } from './components/UserStatusFilter'
import type { User } from './types/user'
import { DataTablePagination } from '../../components/data-table/components/DataTablePagination'
import { useTablePagination } from '../../components/data-table/hooks/useTablePagination'

export function UsersPage() {
  const {
    users,
    totalUsers,
    activeUsers,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    addUser,
    updateUser,
    deleteUser,
  } = useUsers()

  const [searchParams, setSearchParams] = useSearchParams()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const {
    paginatedItems: paginatedUsers,
    totalItems,
    startItem,
    endItem,
    hasPrevious,
    hasNext,
    previousPage,
    nextPage,
    setCurrentPage,
  } = useTablePagination(users, 10)

  useEffect(() => {
    if (searchParams.get('new') === 'true') {
      setEditingUser(null)
      setIsModalOpen(true)
      setSearchParams({}, { replace: true })
    }
  }, [searchParams, setSearchParams])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, statusFilter, setCurrentPage])

  const openModalForAdd = () => {
    setEditingUser(null)
    setIsModalOpen(true)
  }

  const openModalForEdit = (user: User) => {
    setEditingUser(user)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setEditingUser(null)
    setIsModalOpen(false)
  }

  const handleDelete = (userId: string) => {
    setConfirmingUserId(userId)
  }

  const [confirmingUserId, setConfirmingUserId] = useState<string | null>(null)
  const [deletingUser, setDeletingUser] = useState(false)

  return (
    <div className="space-y-6 text-slate-700">
      <StatsGrid>
        <StatCard
          title="Usuarios Totales"
          value={totalUsers}
          icon={<Users className="size-5" />}
          colorTheme="primary"
        />
        <StatCard
          title="Usuarios Activos"
          value={activeUsers}
          icon={<UserCheck className="size-5" />}
          colorTheme="accent"
        />
      </StatsGrid>
      <UserToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddUser={openModalForAdd}
        rightSlot={<UserStatusFilter value={statusFilter} onChange={setStatusFilter} />}
      />
      <UserTable
        users={paginatedUsers}
        onEdit={openModalForEdit}
        onDelete={handleDelete}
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
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingUser ? 'Editar usuario' : 'Añadir usuario'}
      >
        <UserForm
          key={editingUser?.id ?? 'new'}
          initialData={editingUser ?? undefined}
          onSubmit={data => {
            if (editingUser) {
              updateUser(editingUser.id, data)
            } else {
              addUser(data)
            }
            closeModal()
          }}
          onCancel={closeModal}
        />
      </Modal>
      <ConfirmDialog
        isOpen={!!confirmingUserId}
        title="Confirmar eliminación"
        description="¿Estás seguro de eliminar este usuario?"
        confirmLabel="Eliminar"
        cancelLabel="Cancelar"
        onCancel={() => setConfirmingUserId(null)}
        onConfirm={async () => {
          setDeletingUser(true)
          await new Promise(resolve => setTimeout(resolve, 300))
          deleteUser(confirmingUserId!)
          setDeletingUser(false)
          setConfirmingUserId(null)
        }}
        loading={deletingUser}
      />
    </div>
  )
}
