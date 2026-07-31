import { useMemo, useState, useCallback } from 'react'
import type { Book } from '../types/book'

const initialBooks: Book[] = [
  {
    isbn: '978-84-376-0494-7',
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    editorial: 'Sudamericana',
    genero: 'Novela',
    formato: 'Tapa dura',
    cantidadPaginas: 496,
    tipoTapa: 'Dura',
    precio: 29.99,
    resumen: 'La historia de la familia Buendía en Macondo, un pueblo fundado por José Arcadio Buendía.',
    observaciones: 'Edición conmemorativa 50 aniversario',
  },
  {
    isbn: '978-84-663-5691-2',
    titulo: 'Rayuela',
    autor: 'Julio Cortázar',
    editorial: 'Alfaguara',
    genero: 'Novela',
    formato: 'Bolsillo',
    cantidadPaginas: 736,
    tipoTapa: 'Blanda',
    precio: 19.95,
    resumen: 'Una obra maestra que puede leerse de forma continua o saltando capítulos según un tablero de dirección.',
    observaciones: '',
  },
  {
    isbn: '978-84-670-6321-1',
    titulo: 'La casa de los espíritus',
    autor: 'Isabel Allende',
    editorial: 'Planeta',
    genero: 'Novela',
    formato: 'Tapa dura',
    cantidadPaginas: 480,
    tipoTapa: 'Dura',
    precio: 24.95,
    resumen: 'La historia de la familia Trueba a lo largo de cuatro generaciones en un país latinoamericano.',
    observaciones: 'Best-seller internacional',
  },
  {
    isbn: '978-84-376-0494-7',
    titulo: 'Ficciones',
    autor: 'Jorge Luis Borges',
    editorial: 'Anagrama',
    genero: 'Cuento',
    formato: 'Bolsillo',
    cantidadPaginas: 272,
    tipoTapa: 'Blanda',
    precio: 15.5,
    resumen: 'Colección de cuentos fantásticos que exploran laberintos, bibliotecas infinitas y realidades paralelas.',
    observaciones: '',
  },
  {
    isbn: '978-84-204-8313-2',
    titulo: 'La ciudad y los perros',
    autor: 'Mario Vargas Llosa',
    editorial: 'Alfaguara',
    genero: 'Novela',
    formato: 'Tapa dura',
    cantidadPaginas: 448,
    tipoTapa: 'Dura',
    precio: 22.9,
    resumen: 'La vida de un grupo de cadetes en el Colegio Militar Leoncio Prado del Perú.',
    observaciones: 'Premio Nobel de Literatura 2010',
  },
]

export function useBooks() {
  const [searchQuery, setSearchQuery] = useState('')
  const [booksState, setBooksState] = useState<Book[]>(initialBooks)

  const books = useMemo(() => booksState, [booksState])

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return books
    return books.filter(
      b => b.titulo.toLowerCase().includes(q) || b.autor.toLowerCase().includes(q) || b.isbn.includes(q),
    )
  }, [books, searchQuery])

  const addBook = useCallback((book: Omit<Book, 'isbn'> & { isbn?: string }) => {
    const newBook: Book = {
      isbn: book.isbn ?? crypto.randomUUID(),
      titulo: book.titulo,
      autor: book.autor,
      editorial: book.editorial,
      genero: book.genero,
      formato: book.formato,
      cantidadPaginas: book.cantidadPaginas,
      tipoTapa: book.tipoTapa,
      precio: book.precio,
      resumen: book.resumen || '',
      observaciones: book.observaciones || '',
    }
    setBooksState(prev => [...prev, newBook])
  }, [])

  const updateBook = useCallback((isbn: string, updates: Partial<Book>) => {
    setBooksState(prev => prev.map(b => (b.isbn === isbn ? { ...b, ...updates } : b)))
  }, [])

  const deleteBook = useCallback((isbn: string) => {
    setBooksState(prev => prev.filter(b => b.isbn !== isbn))
  }, [])

  return { books, filteredBooks, searchQuery, setSearchQuery, addBook, updateBook, deleteBook }
}

export default useBooks
