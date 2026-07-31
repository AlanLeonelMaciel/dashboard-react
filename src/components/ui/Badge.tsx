import type { ReactNode } from 'react'

type BadgeVariant = 'success' | 'default'

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/70',
  default: 'bg-slate-200 text-slate-700 ring-1 ring-inset ring-slate-300',
}

export function Badge({ variant = 'default', children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${variantStyles[variant]}`}
    >
      {children}
    </span>
  )
}
