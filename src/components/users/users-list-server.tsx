import { fetchUsers } from '@/lib/api'
import { UsersList } from '@/components/users/users-list'

export async function UsersListServer() {
  // Fetch no servidor - will be cached automatically by Next.js
  const users = await fetchUsers()
  
  return <UsersList initialData={users} />
}