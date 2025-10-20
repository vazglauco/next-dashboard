import { Suspense } from 'react'
import { PageContainer, PageHeader, PageContent } from '@/components/ui/page-layout'
import { LoadingState } from '@/components/ui/loading-state'

// Simula um componente que demora para carregar
async function SlowComponent() {
  // Simula delay de 2 segundos
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  return (
    <div className="p-6 border rounded-lg">
      <h3 className="text-lg font-semibold mb-2">Conteúdo Carregado!</h3>
      <p className="text-muted-foreground">
        Este conteúdo demorou 2 segundos para carregar, demonstrando os loading states.
      </p>
    </div>
  )
}

export default function TestPage() {
  return (
    <PageContainer>
      <PageContent>
        <PageHeader
          title="Teste de Loading"
          description="Página para testar estados de carregamento"
        />
        
        <Suspense fallback={<LoadingState type="cards" rows={1} />}>
          <SlowComponent />
        </Suspense>
      </PageContent>
    </PageContainer>
  )
}