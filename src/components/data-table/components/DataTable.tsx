import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

export interface DataTableColumn<T> {
  header: ReactNode
  cell: (row: T) => ReactNode
  align?: 'left' | 'center' | 'right'
  headerClassName?: string
  cellClassName?: string
}

export interface DataTableSelection<T> {
  selectedIds: string[]
  onToggleRow: (row: T, selected: boolean) => void
  onToggleAll: (selected: boolean) => void
}

interface DataTableProps<T> {
  data: T[]
  columns: DataTableColumn<T>[]
  getRowId: (row: T) => string
  emptyState?: ReactNode
  selection?: DataTableSelection<T>
  rowClassName?: string | ((row: T) => string)
}

function alignClass(align?: 'left' | 'center' | 'right') {
  switch (align) {
    case 'center':
      return 'text-center'
    case 'right':
      return 'text-right'
    default:
      return 'text-left'
  }
}

export function DataTable<T>({ data, columns, getRowId, emptyState, selection, rowClassName }: DataTableProps<T>) {
  const headerCheckboxRef = useRef<HTMLInputElement>(null)
  const selectedIdSet = new Set(selection?.selectedIds ?? [])
  const allSelected = Boolean(selection && data.length > 0 && data.every(row => selectedIdSet.has(getRowId(row))))
  const someSelected = Boolean(selection && data.some(row => selectedIdSet.has(getRowId(row))))

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate = Boolean(selection && someSelected && !allSelected)
    }
  }, [allSelected, selection, someSelected])

  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-[0_20px_60px_-40px_rgba(15,23,42,0.35)]">
        {emptyState ?? <p className="text-sm text-slate-500">No se encontraron resultados.</p>}
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_24px_70px_-42px_rgba(15,23,42,0.34)]">
      <table className="min-w-full border-separate border-spacing-0">
        <thead>
          <tr className="bg-slate-50/80">
            {selection && (
              <th className="w-12 px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                <input
                  ref={headerCheckboxRef}
                  type="checkbox"
                  checked={allSelected}
                  onChange={e => selection.onToggleAll(e.target.checked)}
                  className="size-4 rounded border-slate-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500"
                  aria-label="Seleccionar todas las filas"
                />
              </th>
            )}
            {columns.map((column, index) => (
              <th
                key={index}
                className={`px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-600 ${alignClass(column.align)} ${column.headerClassName ?? ''}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map(row => {
            const rowId = getRowId(row)
            const isSelected = selectedIdSet.has(rowId)
            const resolvedRowClassName = typeof rowClassName === 'function' ? rowClassName(row) : rowClassName

            return (
              <tr
                key={rowId}
                className={`transition-colors duration-200 hover:bg-slate-50 ${isSelected ? 'bg-indigo-50/40' : ''} ${resolvedRowClassName ?? ''}`}
              >
                {selection && (
                  <td className="border-t border-slate-100 px-4 py-5 align-middle">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={e => selection.onToggleRow(row, e.target.checked)}
                      className="size-4 rounded border-slate-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500"
                      aria-label="Seleccionar fila"
                    />
                  </td>
                )}
                {columns.map((column, index) => (
                  <td
                    key={index}
                    className={`border-t border-slate-100 px-6 py-5 align-middle text-sm ${alignClass(column.align)} ${column.cellClassName ?? ''}`}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
