import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Info, Trash2 } from 'lucide-react'
import { Modal } from '../../components/ui/Modal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { DataTable, type DataTableColumn } from '../../components/data-table/components/DataTable'
import { DataTablePagination } from '../../components/data-table/components/DataTablePagination'
import { useTablePagination } from '../../components/data-table/hooks/useTablePagination'
import type { Book } from './types/book'
import { useBooks } from './hooks/useBooks'
import { TableRowActions, type TableAction } from '../../components/data-table/components/TableRowActions'
import { BookToolbar } from './components/BookToolbar'

export function BooksPage() {
  const navigate = useNavigate()
  const { filteredBooks, searchQuery, setSearchQuery, deleteBook } = useBooks()
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [confirmingIsbn, setConfirmingIsbn] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const {
    paginatedItems: paginatedBooks,
    totalItems,
    startItem,
    endItem,
    hasPrevious,
    hasNext,
    previousPage,
    nextPage,
    setCurrentPage,
  } = useTablePagination(filteredBooks, 10)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, setCurrentPage])

  const columns: DataTableColumn<Book>[] = [
    { header: 'Código', cell: book => <span className="font-mono text-slate-500">{book.isbn}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Título', cell: book => <span className="font-medium text-slate-900">{book.titulo}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Autor', cell: book => <span className="text-slate-500">{book.autor}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Editorial', cell: book => <span className="text-slate-500">{book.editorial}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Temática', cell: book => <span className="text-slate-500">{book.genero}</span>, cellClassName: 'whitespace-nowrap' },
    { header: 'Precio', align: 'right', cell: book => <span className="text-slate-500">${book.precio.toFixed(2)}</span>, cellClassName: 'whitespace-nowrap' },
    {
      header: 'Acciones',
      align: 'center',
        cell: book => {
          const actions: TableAction<Book>[] = [
            { id: 'info', label: 'Ver detalle', icon: <Info className="size-4" />, onClick: b => setSelectedBook(b) },
            { id: 'delete', label: 'Eliminar', icon: <Trash2 className="size-4" />, variant: 'danger', onClick: b => setConfirmingIsbn(b.isbn) },
          ]

          return <TableRowActions row={book} actions={actions} />
        },
      cellClassName: 'whitespace-nowrap pr-4',
    },
  ]

  const detailRow = (label: string, value: string | number) => (
    <div className="flex justify-between gap-4">
      <span className="text-sm font-medium text-slate-500">{label}</span>
      <span className="text-sm text-slate-800">{value}</span>
    </div>
  )

  return (
    <div className="space-y-6">
      <BookToolbar
        searchQuery={searchQuery}
        onSearchChange={value => {
          setSearchQuery(value)
          setCurrentPage(1)
        }}
        onAdd={() => navigate('/books/new')}
      />

      <DataTable
        data={paginatedBooks}
        columns={columns}
        getRowId={book => book.isbn}
        emptyState={<p className="text-sm text-slate-500">No se encontraron libros.</p>}
      />

      <DataTablePagination
        startItem={startItem}
        endItem={endItem}
        totalItems={totalItems}
        hasPrevious={hasPrevious}
        hasNext={hasNext}
        onPrevious={previousPage}
        onNext={nextPage}
      />

      <Modal
        isOpen={!!selectedBook}
        onClose={() => setSelectedBook(null)}
        title={selectedBook?.titulo ?? ''}
      >
        {selectedBook && (
          <div className="space-y-3">
            {detailRow('ISBN', selectedBook.isbn)}
            {detailRow('Autor', selectedBook.autor)}
            {detailRow('Editorial', selectedBook.editorial)}
            {detailRow('Temática', selectedBook.genero)}
            <hr className="border-slate-200" />
            {detailRow('Formato', selectedBook.formato)}
            {detailRow('Páginas', selectedBook.cantidadPaginas)}
            {detailRow('Tipo de Tapa', selectedBook.tipoTapa)}
            <hr className="border-slate-200" />
            {detailRow('Precio', `$${selectedBook.precio.toFixed(2)}`)}
            {selectedBook.resumen && (
              <div>
                <span className="text-sm font-medium text-slate-500">Resumen</span>
                <p className="mt-1 text-sm text-slate-700">{selectedBook.resumen}</p>
              </div>
            )}
            {selectedBook.observaciones && (
              <div>
                <span className="text-sm font-medium text-slate-500">Observaciones</span>
                <p className="mt-1 text-sm text-slate-700">{selectedBook.observaciones}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
      <ConfirmDialog
        isOpen={!!confirmingIsbn}
        title="Confirmar eliminación"
        description="¿Estás seguro de eliminar este libro?"
        confirmLabel="Eliminar"
        cancelLabel="Cancelar"
        onCancel={() => setConfirmingIsbn(null)}
        onConfirm={async () => {
          setDeleting(true)
          await new Promise(resolve => setTimeout(resolve, 300))
          deleteBook(confirmingIsbn!)
          setDeleting(false)
          setConfirmingIsbn(null)
        }}
        loading={deleting}
      />
    </div>
  )
}
