import { fetchUserById, fetchTodosByUserId } from '@/lib/api'
import { UserDetailClient } from '@/components/users/user-detail-client'

interface UserDetailServerProps {
  userId: number
}

export async function UserDetailServer({ userId }: UserDetailServerProps) {
  // Fetch paralelo dos dados do usuário e suas tarefas
  const [user, todos] = await Promise.all([
    fetchUserById(userId),
    fetchTodosByUserId(userId)
  ])
  
  return <UserDetailClient initialUser={user} initialTodos={todos} />
}