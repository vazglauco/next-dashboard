import { fetchTodos } from '@/core/api/http'
import { TodosListClient } from '@/features/todos/components/todos-list-client'
import { LoadingState } from '@/ui/components/loading-state'

export async function TodosListServer() {
  // Fetch inicial no servidor
  const todos = await fetchTodos()
  
  return <TodosListClient initialTodos={todos} />
}

export function TodosListSkeleton() {
  return <LoadingState type="table" rows={8} />
}
