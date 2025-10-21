import { Metadata } from 'next'
import { Suspense } from 'react'
import { UserDetailServer } from '@/features/users/components/user-detail-server'

interface UserDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: UserDetailPageProps): Promise<Metadata> {
  const { id } = await params
  
  return {
    title: `Usuário ${id} | Next Dashboard`,
    description: `Detalhes do usuário ${id} e suas tarefas`,
  }
}

export default async function UserDetailPage({ params }: UserDetailPageProps) {
  const { id } = await params
  const userId = parseInt(id, 10)

  if (!userId || isNaN(userId)) {
    throw new Error('ID de usuário inválido')
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <Suspense>
        <UserDetailServer userId={userId} />
      </Suspense>
    </main>
  )
}