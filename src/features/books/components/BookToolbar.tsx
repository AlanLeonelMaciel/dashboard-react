import { DataTableToolbar } from '../../../components/data-table/components/DataTableToolbar'
import { CreateActionButton } from '../../../components/ui/CreateActionButton'

interface BookToolbarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onAdd: () => void
}

export function BookToolbar({ searchQuery, onSearchChange, onAdd }: BookToolbarProps) {
  return (
    <DataTableToolbar
      searchValue={searchQuery}
      onSearchChange={onSearchChange}
      searchPlaceholder="Buscar por título, autor o ISBN..."
      rightSlot={<CreateActionButton onClick={onAdd} label="Alta de Libro" />}
    />
  )
}
