import { PageContainer, PageContent } from '@/ui/components/page-layout'
import { NavigationButton } from '@/ui/components/navigation-button'
import { LoadingState } from '@/ui/components/loading-state'
import { Skeleton } from '@/ui/components/skeleton'
import { ArrowLeft } from 'lucide-react'

export default function Loading() {
  return (
    <PageContainer>
      <PageContent>
        <div className="animate-in fade-in-0 duration-300">
          {/* Header com botão voltar */}
          <div className="flex items-center gap-4 mb-6">
            <NavigationButton 
              href="/users"
              variant="outline" 
              size="sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </NavigationButton>
            <div className="space-y-1">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-64" />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Card de informações do usuário */}
            <div className="animate-in slide-in-from-left-1 duration-500">
              <LoadingState type="form" />
            </div>

            {/* Card de tarefas */}
            <div className="animate-in slide-in-from-right-1 duration-500">
              <LoadingState type="list" rows={6} />
            </div>
          </div>
        </div>
      </PageContent>
    </PageContainer>
  )
}