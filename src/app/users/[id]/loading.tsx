import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { NavigationButton } from '@/components/ui/navigation-button'
import { ArrowLeft } from 'lucide-react'

export default function Loading() {
  return (
    <main className="container mx-auto px-4 py-8 animate-in fade-in-0 duration-200">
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
          <div className="space-y-1">
            <Skeleton className="h-8 w-48 animate-pulse" />
            <Skeleton className="h-4 w-64 animate-pulse" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Card de informações do usuário */}
          <Card>
            <CardHeader>
              <CardTitle>Informações Pessoais</CardTitle>
              <CardDescription>
                Carregando dados do usuário...
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="space-y-2 animate-in slide-in-from-left-1 duration-300" style={{ animationDelay: `${i * 50}ms` }}>
                    <Skeleton className="h-4 w-16 animate-pulse" />
                    <Skeleton className="h-5 w-full animate-pulse" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Card de tarefas */}
          <Card>
            <CardHeader>
              <CardTitle>Tarefas</CardTitle>
              <CardDescription>
                Carregando tarefas do usuário...
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 border rounded animate-in slide-in-from-right-1 duration-300" style={{ animationDelay: `${i * 75}ms` }}>
                    <Skeleton className="h-4 w-4 animate-pulse" />
                    <Skeleton className="h-4 flex-1 animate-pulse" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}