import { PageContainer, PageHeader, PageContent } from '@/components/ui/page-layout'
import { LoadingState } from '@/components/ui/loading-state'

export default function Loading() {
  return (
    <PageContainer>
      <PageContent>
        <div className="animate-in fade-in-0 duration-300">
          <PageHeader
            title="Tarefas"
            description="Gerencie todas as tarefas com criação, edição e exclusão"
          />
          <LoadingState type="table" rows={8} />
        </div>
      </PageContent>
    </PageContainer>
  )
}