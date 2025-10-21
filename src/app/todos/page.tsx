import { Metadata } from 'next'
import { Suspense } from 'react'
import { TodosListServer, TodosListSkeleton } from '@/features/todos/components/todos-list-server'
import { PageContainer, PageHeader, PageContent } from '@/ui/components/page-layout'

export const metadata: Metadata = {
  title: 'Tarefas | Next Dashboard',
  description: 'Gerenciar tarefas com CRUD completo',
}

export default function TodosPage() {
  return (
    <PageContainer>
      <PageContent>
        <PageHeader
          title="Tarefas"
          description="Gerencie todas as tarefas com criação, edição e exclusão"
        />
        
        <Suspense fallback={<TodosListSkeleton />}>
          <TodosListServer />
        </Suspense>
      </PageContent>
    </PageContainer>
  )
}
