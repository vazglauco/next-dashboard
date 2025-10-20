import { Metadata } from 'next'
import { Suspense } from 'react'
import { UsersListServer } from '@/components/users/users-list-server'

export const metadata: Metadata = {
  title: 'Usuários | Next Dashboard',
  description: 'Lista de usuários com filtros e ordenação',
}

export default function UsersPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Usuários</h1>
          <p className="text-muted-foreground">
            Lista de usuários obtida da API JSONPlaceholder
          </p>
        </div>
        
        <Suspense>
          <UsersListServer />
        </Suspense>
      </div>
    </main>
  )
}