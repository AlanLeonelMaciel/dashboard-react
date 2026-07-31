import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'

export type TableAction<T> = {
  id: string
  label?: string
  icon?: ReactNode
  onClick: (row: T) => void
  hidden?: (row: T) => boolean
  disabled?: (row: T) => boolean
  variant?: 'default' | 'danger'
}

function actionHoverClass(variant?: 'default' | 'danger') {
  switch (variant) {
    case 'danger':
      return 'hover:bg-red-50 hover:text-red-600'
    default:
      return 'hover:bg-indigo-50 hover:text-primary-600'
  }
}

interface TableRowActionsProps<T> {
  row: T
  actions: TableAction<T>[]
  className?: string
}

export function TableRowActions<T>({ row, actions, className }: TableRowActionsProps<T>) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', onDoc)
    return () => document.removeEventListener('click', onDoc)
  }, [])

  const visibleActions = actions.filter(a => !(a.hidden && a.hidden(row)))

  if (visibleActions.length <= 3) {
    return (
      <div className={`flex items-center justify-center gap-3 ${className ?? ''}`}>
        {visibleActions.map(action => {
          const isDisabled = action.disabled ? action.disabled(row) : false
          return (
            <button
              key={action.id}
              onClick={() => !isDisabled && action.onClick(row)}
              title={action.label}
              className={`inline-flex items-center rounded-full p-2 text-slate-400 transition-colors ${isDisabled ? 'opacity-50 pointer-events-none' : actionHoverClass(action.variant)}`}
            >
              {action.icon}
            </button>
          )
        })}
      </div>
    )
  }

  // More than 3 actions -> show first 2 and a dropdown
  const primary = visibleActions.slice(0, 2)
  const overflow = visibleActions.slice(2)

  return (
    <div ref={ref} className={`relative flex items-center justify-center gap-3 ${className ?? ''}`}>
      {primary.map(action => {
        const isDisabled = action.disabled ? action.disabled(row) : false
        return (
          <button
            key={action.id}
            onClick={() => !isDisabled && action.onClick(row)}
            title={action.label}
            className={`inline-flex items-center rounded-full p-2 text-slate-400 transition-colors ${isDisabled ? 'opacity-50 pointer-events-none' : actionHoverClass(action.variant)}`}
          >
            {action.icon}
          </button>
        )
      })}

      <button
        onClick={() => setOpen(v => !v)}
        title="Más acciones"
        className="inline-flex items-center rounded-full p-2 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-primary-600"
      >
        <MoreHorizontal className="size-4" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-44 rounded-lg border border-slate-200 bg-white shadow-lg">
          <ul className="py-1">
            {overflow.map(a => (
              <li key={a.id}>
                <button
                  onClick={() => {
                    setOpen(false)
                    if (!(a.disabled && a.disabled(row))) a.onClick(row)
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50 ${a.variant === 'danger' ? 'hover:text-red-600' : ''}`}
                >
                  {a.icon}
                  <span>{a.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default TableRowActions
