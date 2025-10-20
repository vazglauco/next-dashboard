import { useQuery } from '@tanstack/react-query'
import { fetchUsers, fetchUserById } from '@/lib/api'
import { userKeys, User } from '@/lib/types'

export function useUsers(initialData?: User[]) {
  return useQuery({
    queryKey: userKeys.lists(),
    queryFn: fetchUsers,
    initialData,
  })
}

export function useUser(id: number) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => fetchUserById(id),
    enabled: !!id,
  })
}