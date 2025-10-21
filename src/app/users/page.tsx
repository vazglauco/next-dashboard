import { Metadata } from 'next'
import { Suspense } from 'react'
import { UsersListServer } from '@/features/users/components/users-list-server'
import { PageContainer, PageHeader, PageContent } from '@/ui/components/page-layout'
import { LoadingState } from '@/ui/components/loading-state'

export const metadata: Metadata = {
  title: 'Usuários | Next Dashboard',
  description: 'Lista de usuários com filtros e ordenação',
}

export default function UsersPage() {
  return (
    <PageContainer>
      <PageContent>
        <PageHeader
          title="Usuários"
          description="Lista de usuários obtida da API JSONPlaceholder"
        />
        
        <Suspense fallback={<LoadingState type="table" rows={6} />}>
          <UsersListServer />
        </Suspense>
      </PageContent>
    </PageContainer>
  )
}
