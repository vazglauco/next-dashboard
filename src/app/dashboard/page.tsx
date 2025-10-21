import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/components/card";
import { NavigationButton } from "@/ui/components/navigation-button";
import { PageContainer, PageContent } from "@/ui/components/page-layout";
import { Users, CheckSquare, Database, Zap, Shield, Palette } from "lucide-react";

export default function Home() {
  return (
    <PageContainer>
      <PageContent>
        {/* Header */}
        <div className="text-center space-y-6 mb-12">
          <h1 className="text-4xl font-bold tracking-tight">
            Next Dashboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Painel administrativo moderno construído com Next.js 15, TypeScript, React Query e shadcn/ui.
            Arquitetura limpa seguindo Feature-Sliced Design para máxima escalabilidade.
          </p>
        </div>

        {/* Cards de navegação - Apenas 2 módulos */}
        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                Gerenciamento de Usuários
              </CardTitle>
              <CardDescription className="text-base">
                Visualização e navegação completa de usuários com interface otimizada e dados dinâmicos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground space-y-2">
                <div>• <strong>Listagem paginada</strong> com React Table</div>
                <div>• <strong>Busca em tempo real</strong> nos dados</div>
                <div>• <strong>Detalhes completos</strong> do perfil</div>
                <div>• <strong>Navegação fluida</strong> entre páginas</div>
              </div>
              <NavigationButton 
                href="/users"
                variant="default" 
                className="w-full mt-4"
              >
                Explorar Usuários
              </NavigationButton>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                  <CheckSquare className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                Sistema de Tarefas
              </CardTitle>
              <CardDescription className="text-base">
                CRUD completo de tarefas com formulários validados e atualizações em tempo real
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground space-y-2">
                <div>• <strong>Criar, editar e deletar</strong> tarefas</div>
                <div>• <strong>Validação robusta</strong> com Zod</div>
                <div>• <strong>Filtros por status</strong> e prioridade</div>
                <div>• <strong>Atualizações otimistas</strong> de estado</div>
              </div>
              <NavigationButton 
                href="/todos"
                variant="default" 
                className="w-full mt-4"
              >
                Gerenciar Tarefas
              </NavigationButton>
            </CardContent>
          </Card>
        </div>

        {/* Features técnicas implementadas */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold mb-4">Tecnologias e Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Implementação moderna seguindo as melhores práticas de desenvolvimento frontend
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Zap className="h-5 w-5 text-yellow-500" />
                  React Query
                </CardTitle>
                <CardDescription>
                  Gerenciamento de estado servidor com cache inteligente
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• <strong>Cache automático</strong> por 5 minutos</li>
                  <li>• <strong>Retry inteligente</strong> para falhas de rede</li>
                  <li>• <strong>Invalidação otimizada</strong> de dados</li>
                  <li>• <strong>DevTools</strong> para debugging</li>
                  <li>• <strong>Background refetching</strong> automático</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Database className="h-5 w-5 text-blue-500" />
                  React Table
                </CardTitle>
                <CardDescription>
                  Tabelas avançadas com funcionalidades completas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• <strong>Ordenação</strong> por múltiplas colunas</li>
                  <li>• <strong>Filtros globais</strong> e por coluna</li>
                  <li>• <strong>Paginação</strong> customizável</li>
                  <li>• <strong>Seleção de linhas</strong> interativa</li>
                  <li>• <strong>Responsividade</strong> nativa</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5 text-green-500" />
                  Validação & Forms
                </CardTitle>
                <CardDescription>
                  Formulários robustos com validação em tempo real
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• <strong>React Hook Form</strong> performático</li>
                  <li>• <strong>Schemas Zod</strong> type-safe</li>
                  <li>• <strong>Validação em tempo real</strong></li>
                  <li>• <strong>Mensagens de erro</strong> personalizadas</li>
                  <li>• <strong>Acessibilidade</strong> completa</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Palette className="h-5 w-5 text-purple-500" />
                  UI Moderna
                </CardTitle>
                <CardDescription>
                  Interface elegante e responsiva com shadcn/ui
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• <strong>Design System</strong> consistente</li>
                  <li>• <strong>Tema claro/escuro</strong> automático</li>
                  <li>• <strong>Componentes acessíveis</strong></li>
                  <li>• <strong>Animações fluidas</strong></li>
                  <li>• <strong>Mobile-first</strong> approach</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-indigo-500" />
                  Arquitetura
                </CardTitle>
                <CardDescription>
                  Estrutura escalável com Feature-Sliced Design
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• <strong>Feature-Sliced Design</strong> pattern</li>
                  <li>• <strong>TypeScript</strong> 100% tipado</li>
                  <li>• <strong>Separação de responsabilidades</strong></li>
                  <li>• <strong>Componentes reutilizáveis</strong></li>
                  <li>• <strong>Hooks customizados</strong></li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CheckSquare className="h-5 w-5 text-emerald-500" />
                  Performance
                </CardTitle>
                <CardDescription>
                  Otimizações avançadas para melhor experiência
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• <strong>Next.js 15</strong> com App Router</li>
                  <li>• <strong>Server Components</strong> otimizados</li>
                  <li>• <strong>Lazy loading</strong> de componentes</li>
                  <li>• <strong>Atualizações otimistas</strong></li>
                  <li>• <strong>Bundle size</strong> otimizado</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageContent>
    </PageContainer>
  );
}

