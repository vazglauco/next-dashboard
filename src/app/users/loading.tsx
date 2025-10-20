import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Usuários</h1>
          <p className="text-muted-foreground">
            Lista de usuários obtida da API JSONPlaceholder
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Usuários</CardTitle>
            <CardDescription>
              Carregando lista de usuários...
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Skeleton do filtro */}
              <Skeleton className="h-10 w-full max-w-sm" />
              
              {/* Skeleton da tabela */}
              <div className="space-y-2">
                <Skeleton className="h-12 w-full" />
                {Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}