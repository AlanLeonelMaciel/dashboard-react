import { useEffect, useMemo, useState } from 'react'

export function useTablePagination<T>(items: T[], pageSize = 5) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalItems = items.length
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))

  useEffect(() => {
    setCurrentPage(previousPage => Math.min(previousPage, totalPages))
  }, [totalPages])

  const paginatedItems = useMemo(
    () => items.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [currentPage, items, pageSize],
  )

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const endItem = totalItems === 0 ? 0 : Math.min(currentPage * pageSize, totalItems)
  const hasPrevious = currentPage > 1
  const hasNext = currentPage < totalPages

  const previousPage = () => setCurrentPage(previousPage => Math.max(1, previousPage - 1))
  const nextPage = () => setCurrentPage(previousPage => Math.min(totalPages, previousPage + 1))

  return {
    currentPage,
    totalPages,
    totalItems,
    paginatedItems,
    startItem,
    endItem,
    hasPrevious,
    hasNext,
    setCurrentPage,
    previousPage,
    nextPage,
  }
}
