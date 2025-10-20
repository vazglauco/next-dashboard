# Next Dashboard

Painel administrativo minimalista construído com Next.js, TypeScript, Tailwind CSS e shadcn/ui.

## 🚀 Fase 1 - Listagem de Usuários (Concluída)

Implementação de listagem de usuários com cache inteligente usando:

- **React Query** para gerenciamento de estado de servidor
- **React Table** para tabela headless com filtros e ordenação
- **shadcn/ui** para componentes consistentes
- **JSONPlaceholder API** como fonte de dados

### ✨ Features Implementadas

- ✅ Cache automático com React Query (5 min stale time)
- ✅ Tabela responsiva com filtro global em tempo real
- ✅ Ordenação por colunas (ID, Nome, Username, Email, Empresa, Cidade)
- ✅ Estados de loading, erro e vazio
- ✅ Retry inteligente para erros de rede
- ✅ DevTools do React Query em desenvolvimento
- ✅ Toast notifications para feedbacks
- ✅ Acessibilidade com ARIA labels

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
│   ├── globals.css          # Estilos globais
│   ├── layout.tsx           # Layout raiz com providers
│   ├── page.tsx             # Homepage com navegação
│   └── users/
│       └── page.tsx         # Página de listagem de usuários
├── components/
│   ├── providers/
│   │   └── query-provider.tsx  # Provider do React Query
│   ├── ui/                     # Componentes shadcn/ui
│   └── users/
│       └── users-list.tsx      # Componente da tabela de usuários
└── lib/
    ├── api.ts              # Funções de API
    ├── hooks/
    │   └── use-users.ts    # Hooks personalizados
    ├── types.ts            # Tipos TypeScript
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

- **Fase 2:** Sistema de autenticação e login
- **Fase 3:** CRUD completo de tarefas
- **Fase 4:** Dashboard com gráficos e métricas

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
