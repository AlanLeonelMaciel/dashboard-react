import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { HomePage } from './features/home/HomePage'
import { UsersPage } from './features/users/UsersPage'
import { BookCreate } from './features/books/components/BookCreate'
import { BooksPage } from './features/books/BooksPage'
import { TransporteCreate } from './features/transporte/components/TransporteCreate'
import { TransportePage } from './features/transporte/TransportePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout breadcrumbs={[{ label: 'Inicio' }]}><HomePage /></DashboardLayout>} />
        <Route path="/users" element={<DashboardLayout breadcrumbs={[{ label: 'Usuarios' }, { label: 'Gestión de Usuarios' }]}><UsersPage /></DashboardLayout>} />
        <Route path="/books" element={<DashboardLayout breadcrumbs={[{ label: 'Libros' }]}><BooksPage /></DashboardLayout>} />
        <Route path="/books/new" element={<DashboardLayout breadcrumbs={[{ label: 'Libros', href: '/books' }, { label: 'Alta de Libro' }]}><BookCreate userRole="Admin" /></DashboardLayout>} />
        <Route path="/transporte" element={<DashboardLayout breadcrumbs={[{ label: 'Transportes' }]}><TransportePage /></DashboardLayout>} />
        <Route path="/transporte/new" element={<DashboardLayout breadcrumbs={[{ label: 'Transportes', href: '/transporte' }, { label: 'Alta de Transporte' }]}><TransporteCreate operador="Admin" /></DashboardLayout>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
