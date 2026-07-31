import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Home, Users, BookOpen, Settings, ChevronDown, ChevronUp, List, Plus, Truck } from 'lucide-react'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive
    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-600/20'
    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
  }`

const subLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
    ? 'bg-white/10 text-white shadow-sm'
    : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
  }`

export function Sidebar() {
  const { pathname } = useLocation()
  const [booksOpen, setBooksOpen] = useState(pathname.startsWith('/books'))
  const [transporteOpen, setTransporteOpen] = useState(pathname.startsWith('/transporte'))

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-60 flex-col border-r border-slate-800/80 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900">
      <div className="flex h-16 items-center gap-3 border-b border-white/5 bg-white/5 px-6 backdrop-blur">
        <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-xs font-bold text-white shadow-sm shadow-indigo-600/25">
          D
        </div>
        <span className="text-lg font-semibold tracking-tight text-white">DistriPepe</span>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        <NavLink to="/" className={linkClass}>
          <Home className="size-5" />
          Inicio
        </NavLink>
        <NavLink to="/users" className={linkClass}>
          <Users className="size-5" />
          Usuarios
        </NavLink>

        <div>
          <button
            onClick={() => setBooksOpen(!booksOpen)}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${pathname.startsWith('/books')
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-600/20'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
          >
            <span className="flex items-center gap-3">
              <BookOpen className="size-5" />
              Libros
            </span>
            {booksOpen ? (
              <ChevronUp className="size-4" />
            ) : (
              <ChevronDown className="size-4" />
            )}
          </button>
          {booksOpen && (
            <div className="ml-4 mt-1 space-y-1 border-l border-slate-700/70 pl-3">
              <NavLink
                to="/books"
                end
                className={subLinkClass}
              >
                <List className="size-4" />
                Listado
              </NavLink>
              <NavLink
                to="/books/new"
                className={subLinkClass}
              >
                <Plus className="size-4" />
                Alta de Libro
              </NavLink>
            </div>
          )}
        </div>

        <div>
          <button
            onClick={() => setTransporteOpen(!transporteOpen)}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${pathname.startsWith('/transporte')
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-600/20'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
          >
            <span className="flex items-center gap-3">
              <Truck className="size-5" />
              Transportes
            </span>
            {transporteOpen ? (
              <ChevronUp className="size-4" />
            ) : (
              <ChevronDown className="size-4" />
            )}
          </button>
          {transporteOpen && (
            <div className="ml-4 mt-1 space-y-1 border-l border-slate-700/70 pl-3">
              <NavLink
                to="/transporte"
                end
                className={subLinkClass}
              >
                <List className="size-4" />
                Listado
              </NavLink>
              <NavLink
                to="/transporte/new"
                className={subLinkClass}
              >
                <Plus className="size-4" />
                Alta de Transporte
              </NavLink>
            </div>
          )}
        </div>

        <NavLink to="/settings" className={linkClass}>
          <Settings className="size-5" />
          Ajustes
        </NavLink>
      </nav>
    </aside>
  )
}
