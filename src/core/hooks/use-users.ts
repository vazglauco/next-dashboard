import { useQuery } from '@tanstack/react-query'
import { fetchUsers, fetchUserById, fetchTodos, fetchTodosByUserId, fetchTodoById } from '@/core/api/http'
import { userKeys, todoKeys, User, Todo } from '@/core/types'

export function useUsers(initialData?: User[]) {
  return useQuery({
    queryKey: userKeys.lists(),
    queryFn: fetchUsers,
    initialData,
  })
}

export function useUser(id: number, initialData?: User) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => fetchUserById(id),
    initialData,
    enabled: !!id,
  })
}

export function useTodos(initialData?: Todo[]) {
  return useQuery({
    queryKey: todoKeys.lists(),
    queryFn: fetchTodos,
    initialData,
  })
}

export function useTodosByUser(userId: number, initialData?: Todo[]) {
  return useQuery({
    queryKey: todoKeys.byUser(userId),
    queryFn: () => fetchTodosByUserId(userId),
    initialData,
    enabled: !!userId,
  })
}

export function useTodo(id: number, initialData?: Todo) {
  return useQuery({
    queryKey: todoKeys.detail(id),
    queryFn: () => fetchTodoById(id),
    initialData,
    enabled: !!id,
  })
}
