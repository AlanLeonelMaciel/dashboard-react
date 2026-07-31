import { useState, useMemo, useCallback } from 'react'
import type { User, UserStatus } from '../types/user'

const MOCK_USERS: User[] = [
  { id: '1', name: 'Ana García', email: 'ana@ejemplo.com', role: 'Admin', status: 'active', createdAt: '2024-01-15' },
  { id: '2', name: 'Carlos López', email: 'carlos@ejemplo.com', role: 'Editor', status: 'active', createdAt: '2024-02-20' },
  { id: '3', name: 'María Rodríguez', email: 'maria@ejemplo.com', role: 'Viewer', status: 'inactive', createdAt: '2024-03-10' },
  { id: '4', name: 'Juan Martínez', email: 'juan@ejemplo.com', role: 'Editor', status: 'active', createdAt: '2024-04-05' },
  { id: '5', name: 'Laura Sánchez', email: 'laura@ejemplo.com', role: 'Viewer', status: 'active', createdAt: '2024-05-18' },
  { id: '6', name: 'Pedro Ramírez', email: 'pedro@ejemplo.com', role: 'Admin', status: 'inactive', createdAt: '2024-06-22' },
  { id: '7', name: 'Sofía Torres', email: 'sofia@ejemplo.com', role: 'Editor', status: 'active', createdAt: '2024-07-01' },
  { id: '8', name: 'Diego Castillo', email: 'diego@ejemplo.com', role: 'Viewer', status: 'inactive', createdAt: '2024-08-14' },
]

export function useUsers() {
  const [users, setUsers] = useState<User[]>(MOCK_USERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<UserStatus | 'all'>('all')

  const filteredUsers = useMemo(() => {
    let result = users

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
      )
    }

    if (statusFilter !== 'all') {
      result = result.filter(u => u.status === statusFilter)
    }

    return result
  }, [users, searchQuery, statusFilter])

  const addUser = useCallback((user: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString().split('T')[0],
    }
    setUsers(prev => [...prev, newUser])
  }, [])

  const updateUser = useCallback((id: string, updates: Partial<Omit<User, 'id'>>) => {
    setUsers(prev => prev.map(u => (u.id === id ? { ...u, ...updates } : u)))
  }, [])

  const deleteUser = useCallback((id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id))
  }, [])

  const activeUsers = useMemo(() => users.filter(u => u.status === 'active').length, [users])

  return {
    users: filteredUsers,
    totalUsers: users.length,
    activeUsers,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    addUser,
    updateUser,
    deleteUser,
  }
}
