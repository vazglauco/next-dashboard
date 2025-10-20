'use client'

import { useEffect } from 'react'
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { NavigationButton } from '@/components/ui/navigation-button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log do erro para monitoramento
    console.error('Erro na página de detalhes do usuário:', error)
  }, [error])

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Header com botão voltar */}
        <div className="flex items-center gap-4">
          <NavigationButton 
            href="/users"
            variant="outline" 
            size="sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </NavigationButton>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Usuário</h1>
            <p className="text-muted-foreground">
              Detalhes do usuário e tarefas
            </p>
          </div>
        </div>
        
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Erro ao carregar dados do usuário
            </CardTitle>
            <CardDescription>
              {error.message || 'Ocorreu um erro inesperado ao buscar os dados do usuário.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground">
              <p>Possíveis causas:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Usuário não encontrado</li>
                <li>ID de usuário inválido</li>
                <li>Problemas de conexão com a API</li>
                <li>Servidor temporariamente indisponível</li>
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
                href="/users"
                variant="outline"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar para lista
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