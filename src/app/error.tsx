'use client'

import { useEffect } from 'react'
import { AlertCircle, Home } from 'lucide-react'
import { Button } from '@/ui/components/button'
import { PageContainer, PageContent } from '@/ui/components/page-layout'
import { EmptyState } from '@/ui/components/empty-state'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Erro global da aplicação:', error)
  }, [error])

  return (
    <PageContainer>
      <PageContent>
        <div className="animate-in fade-in-0 duration-300">
          <EmptyState
            icon={AlertCircle}
            title="Oops! Algo deu errado"
            description={error.message || 'Ocorreu um erro inesperado. Tente recarregar a página ou volte ao início.'}
            action={{
              label: 'Tentar novamente',
              onClick: reset
            }}
          />
          
          <div className="flex justify-center mt-6">
            <Button 
              onClick={() => window.location.href = '/'}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Home className="h-4 w-4" />
              Voltar ao início
            </Button>
          </div>
          
          {process.env.NODE_ENV === 'development' && error.digest && (
            <div className="mt-6 p-3 bg-muted rounded text-xs text-center">
              <strong>Debug ID:</strong> {error.digest}
            </div>
          )}
        </div>
      </PageContent>
    </PageContainer>
  )
}
