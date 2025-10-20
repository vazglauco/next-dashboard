import { Metadata } from 'next'
import { Suspense } from 'react'
import { TodosListServer, TodosListSkeleton } from '@/components/todos/todos-list-server'

export const metadata: Metadata = {
  title: 'Tarefas | Next Dashboard',
  description: 'Gerenciar tarefas com CRUD completo',
}

export default function TodosPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tarefas</h1>
          <p className="text-muted-foreground">
            Gerencie todas as tarefas com criação, edição e exclusão
          </p>
        </div>
        
        <Suspense fallback={<TodosListSkeleton />}>
          <TodosListServer />
        </Suspense>
      </div>
    </main>
  )
}