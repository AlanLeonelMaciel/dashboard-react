import type { ReactNode } from 'react'
import { Search } from 'lucide-react'

interface DataTableToolbarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  rightSlot?: ReactNode
}

export function DataTableToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Buscar...',
  rightSlot,
}: DataTableToolbarProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={e => onSearchChange(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white h-10 pl-11 pr-4 text-sm text-slate-700 shadow-[0_8px_30px_-24px_rgba(15,23,42,0.35)] placeholder:text-slate-400 transition focus:border-indigo-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
        />
      </div>

      {rightSlot ? <div className="flex flex-wrap items-center gap-3 lg:justify-end">{rightSlot}</div> : null}
    </div>
  )
}
