import type { ReactNode } from 'react'
import { CreateActionButton } from '../../../components/ui/CreateActionButton'
import { DataTableToolbar } from '../../../components/data-table/components/DataTableToolbar'

interface UserToolbarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  onAddUser: () => void
  rightSlot?: ReactNode
}

export function UserToolbar({ searchQuery, onSearchChange, onAddUser, rightSlot }: UserToolbarProps) {
  return (
    <DataTableToolbar
      searchValue={searchQuery}
      onSearchChange={onSearchChange}
      searchPlaceholder="Buscar usuarios..."
      rightSlot={
        <>
          {rightSlot}
          <CreateActionButton onClick={onAddUser} label="Añadir Usuario" />
        </>
      }
    />
  )
}
