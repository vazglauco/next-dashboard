'use client'

import { useEffect } from 'react'
import { AlertCircle, RefreshCw, Home } from 'lucide-react'
import { Button } from '@/ui/components/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/components/card'
import { NavigationButton } from '@/ui/components/navigation-button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Erro na página de tarefas:', error)
  }, [error])

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tarefas</h1>
          <p className="text-muted-foreground">
            Gerencie todas as tarefas com criação, edição e exclusão
          </p>
        </div>
        
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Erro ao carregar tarefas
            </CardTitle>
            <CardDescription>
              {error.message || 'Ocorreu um erro inesperado ao buscar as tarefas.'}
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
              
              <NavigationButton 
                href="/"
                variant="outline"
              >
                <Home className="h-4 w-4 mr-2" />
                Voltar ao início
              </NavigationButton>
            </div>
            
            {process.env.NODE_ENV === 'development' && error.digest && (
              <div className="mt-4 p-3 bg-muted rounded text-xs">
                <strong>Debug ID:</strong> {error.digest}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
