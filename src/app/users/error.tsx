'use client'

import { useEffect } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from '@/ui/components/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/components/card'
import { PageContainer, PageHeader, PageContent } from '@/ui/components/page-layout'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log do erro para monitoramento
    console.error('Erro na página de usuários:', error)
  }, [error])

  return (
    <PageContainer>
      <PageContent>
        <div className="animate-in fade-in-0 duration-300">
          <PageHeader
            title="Usuários"
            description="Lista de usuários obtida da API JSONPlaceholder"
          />
          
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                Erro ao carregar usuários
              </CardTitle>
              <CardDescription>
                {error.message || 'Ocorreu um erro inesperado ao buscar os dados.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground">
                <p>Possíveis causas:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Problemas de conexão com a internet</li>
                  <li>API temporariamente indisponível</li>
                  <li>Erro interno do servidor</li>
                </ul>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  onClick={reset}
                  variant="default"
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  Tentar novamente
                </Button>
                
                <Button 
                  onClick={() => window.location.href = '/'}
                  variant="outline"
                >
                  Voltar ao início
                </Button>
              </div>
              
              {process.env.NODE_ENV === 'development' && error.digest && (
                <div className="mt-4 p-3 bg-muted rounded text-xs">
                  <strong>Debug ID:</strong> {error.digest}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </PageContent>
    </PageContainer>
  )
}
