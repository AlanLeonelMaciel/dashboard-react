import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { Header, type BreadcrumbItem } from './Header'

interface DashboardLayoutProps {
  breadcrumbs: BreadcrumbItem[]
  children: ReactNode
}

export function DashboardLayout({ breadcrumbs, children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.08),_transparent_36%),linear-gradient(180deg,_#f8fafc_0%,_#eef2f7_100%)]">
      <Sidebar />
      <div className="flex flex-1 flex-col pl-60">
        <Header breadcrumbs={breadcrumbs} />
        <main className="flex-1 p-6 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  )
}
