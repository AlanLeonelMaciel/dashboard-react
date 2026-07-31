import { Bell, ChevronDown, ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  href?: string
}

interface HeaderProps {
  breadcrumbs: BreadcrumbItem[]
}

export function Header({ breadcrumbs }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200">
      <div className="flex h-16 items-center justify-between bg-white px-6">
        <nav className="flex items-center gap-1">
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1
            return (
              <div key={index} className="flex items-center">
                {index > 0 && <ChevronRight className="mx-1 size-4 text-slate-300" />}
                {isLast ? (
                  <span className="text-lg font-semibold tracking-tight text-slate-800">{item.label}</span>
                ) : (
                  <span className="cursor-pointer text-sm font-medium text-slate-400 transition-colors hover:text-slate-600">{item.label}</span>
                )}
              </div>
            )
          })}
        </nav>
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer">
            <Bell className="size-5" />
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors">
            <div className="flex size-8 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-100">
              A
            </div>
            <span className="text-sm font-medium text-slate-600">Admin</span>
            <ChevronDown className="size-4 text-slate-500" />
          </div>
        </div>
      </div>
    </header>
  )
}
