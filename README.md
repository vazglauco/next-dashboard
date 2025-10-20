# Next Dashboard

Painel administrativo minimalista construído com Next.js, TypeScript, Tailwind CSS e shadcn/ui.

## 🚀 Fases Implementadas

### ✅ Fase 1 - Listagem de Usuários (Concluída)
- **React Query** para gerenciamento de estado de servidor
- **React Table** para tabela headless com filtros e ordenação
- **App Router** com loading.tsx e error.tsx nativos
- Cache automático com 5min stale time
- Tabela responsiva com filtro global e ordenação
- Estados de loading, erro e vazio tratados pelo Next.js

### ✅ Fase 2 - Navegação e Relação Users ↔ Todos (Concluída)
- **Roteamento dinâmico** com `/users/[id]`
- **Server Components** para SSR de detalhes do usuário
- **Fetch paralelo** de usuário + tarefas no servidor
- **Cache compartilhado** entre lista e detalhes
- UI completa para visualização de tarefas por usuário
- Loading e error states específicos para cada página

## 🛠️ Stack Tecnológica

- **Framework:** Next.js 15 (App Router + TypeScript)
- **UI Library:** shadcn/ui + Tailwind CSS
- **Estado:** @tanstack/react-query
- **Tabela:** @tanstack/react-table
- **Ícones:** lucide-react
- **Notifications:** sonner

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css             # Estilos globais
│   ├── layout.tsx              # Layout raiz com providers  
│   ├── page.tsx                # Homepage com navegação
│   └── users/
│       ├── page.tsx            # Lista de usuários
│       ├── loading.tsx         # Loading para lista
│       ├── error.tsx           # Error boundary para lista
│       └── [id]/
│           ├── page.tsx        # Detalhes do usuário (dinâmico)
│           ├── loading.tsx     # Loading para detalhes
│           └── error.tsx       # Error boundary para detalhes
├── components/
│   ├── providers/
│   │   └── query-provider.tsx  # Provider do React Query
│   ├── ui/                     # Componentes shadcn/ui
│   └── users/
│       ├── users-list.tsx      # Tabela com navegação
│       ├── users-list-server.tsx     # Server data fetching (lista)
│       ├── user-detail-server.tsx    # Server data fetching (detalhes)
│       └── user-detail-client.tsx    # UI de detalhes + todos
└── lib/
    ├── api.ts              # Funções de API (users + todos) 
    ├── hooks/
    │   └── use-users.ts    # Hooks personalizados (users + todos)
    ├── types.ts            # Tipos TypeScript (User + Todo)
    └── utils.ts            # Utilitários (shadcn)
```

## 🔧 Como Executar

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar produção
npm start
```

Acesse [http://localhost:3000](http://localhost:3000) (ou a porta disponível).

## 🧠 Conceitos Implementados

### Server State vs Client State
- **Server State:** Gerenciado pelo React Query (dados da API)
- **Client State:** Estado local dos filtros e ordenação da tabela

### Cache Strategy
- **Stale Time:** 5 minutos (dados considerados "frescos")
- **GC Time:** 10 minutos (tempo no cache após não utilizado)
- **Background Refetch:** Apenas em development

### Chaves de Query Padronizadas
```typescript
userKeys = {
  all: ['users'],
  lists: () => [...userKeys.all, 'list'],
  list: (filters) => [...userKeys.lists(), { filters }],
  details: () => [...userKeys.all, 'detail'],
  detail: (id) => [...userKeys.details(), id],
}
```

## 🎯 Próximas Fases

- **Fase 3:** CRUD completo de tarefas (criar, editar, deletar todos)
- **Fase 4:** Sistema de autenticação e login
- **Fase 5:** Dashboard com gráficos e métricas

## 📊 Performance

- Cache automático reduz requisições desnecessárias
- Tabela virtual para grandes volumes de dados
- Lazy loading de componentes
- Build otimizado com Next.js 15

## 🔍 DevTools

O React Query DevTools está habilitado em desenvolvimento para:
- Visualizar cache de queries
- Debug de estados de loading/error
- Análise de performance das requisições
