import { fetchUsers } from '@/core/api/http'
import { UsersList } from '@/features/users/components/users-list'

export async function UsersListServer() {
  // Fetch no servidor - will be cached automatically by Next.js
  const users = await fetchUsers()
  
  return <UsersList initialData={users} />
}
