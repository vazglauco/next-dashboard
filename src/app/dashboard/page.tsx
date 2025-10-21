import { Button } from "@/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/components/card";
import { NavigationButton } from "@/ui/components/navigation-button";
import { PageContainer, PageContent } from "@/ui/components/page-layout";
import { Users, BarChart3, Settings } from "lucide-react";

export default function Home() {
  return (
    <PageContainer>
      <PageContent>
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            Next Dashboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Painel administrativo minimalista com React Query, React Table e shadcn/ui
          </p>
        </div>

        {/* Cards de navegação */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Usuários
              </CardTitle>
              <CardDescription>
                Lista de usuários com filtros e ordenação usando React Table
              </CardDescription>
            </CardHeader>
            <CardContent>
              <NavigationButton 
                href="/users"
                variant="default" 
                className="w-full"
              >
                Ver Usuários
              </NavigationButton>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Tarefas
              </CardTitle>
              <CardDescription>
                CRUD completo de tarefas com React Hook Form e Zod
              </CardDescription>
            </CardHeader>
            <CardContent>
              <NavigationButton 
                href="/todos"
                variant="default" 
                className="w-full"
              >
                Ver Tarefas
              </NavigationButton>
            </CardContent>
          </Card>

          <Card className="opacity-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Configurações
              </CardTitle>
              <CardDescription>
                Configurações do sistema (em breve)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button disabled className="w-full">
                Em breve
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Features implementadas */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Features Implementadas</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">React Query</CardTitle>
                <CardDescription>
                  Cache inteligente com stale-while-revalidate
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Cache automático por 5 minutos</li>
                  <li>• Retry inteligente para erros de rede</li>
                  <li>• DevTools em desenvolvimento</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">CRUD de Tarefas</CardTitle>
                <CardDescription>
                  Operações completas com validação e otimização
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Criar, editar e deletar tarefas</li>
                  <li>• Formulários com validação Zod</li>
                  <li>• Atualizações otimistas</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageContent>
    </PageContainer>
  );
}

