import { fetchTodos } from '@/lib/api'
import { TodosListClient } from '@/components/todos/todos-list-client'
import { LoadingState } from '@/components/ui/loading-state'

export async function TodosListServer() {
  // Fetch inicial no servidor
  const todos = await fetchTodos()
  
  return <TodosListClient initialTodos={todos} />
}

export function TodosListSkeleton() {
  return <LoadingState type="table" rows={8} />
}