import { DataTableToolbar } from '../../../components/data-table/components/DataTableToolbar'
import { CreateActionButton } from '../../../components/ui/CreateActionButton'

interface TransporteToolbarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onAdd: () => void
}

export function TransporteToolbar({ searchQuery, onSearchChange, onAdd }: TransporteToolbarProps) {
  return (
    <DataTableToolbar
      searchValue={searchQuery}
      onSearchChange={onSearchChange}
      searchPlaceholder="Buscar por ID, nombre o localidad..."
      rightSlot={<CreateActionButton onClick={onAdd} label="Alta de Transporte" />}
    />
  )
}
