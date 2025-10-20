# Next Dashboard

Um painel administrativo moderno e minimalista construído com Next.js 15, TypeScript, Tailwind CSS, React Query e shadcn/ui.

## ✨ Funcionalidades Implementadas

### 📋 **Fase 1** - Listagem de Usuários (Completa)
- Interface completa com React Table para filtros, ordenação e busca
- Cache inteligente com React Query (stale-while-revalidate)
- Loading states e error boundaries
- Design responsivo e acessível

### 🚀 **Fase 2** - Navegação e Relação Users ↔ Todos (Completa)
- Páginas dinâmicas com App Router `/users/[id]`
- Detalhes de usuário com tarefas associadas
- Navegação fluida com loading states melhorados
- Transitions suaves entre páginas

### ⚡ **Fase 3** - CRUD de Tarefas (Completa)
- **Create**: Formulários com React Hook Form + Zod validation
- **Read**: Listagem com filtros avançados e busca
- **Update**: Edição inline com atualizações otimistas
- **Delete**: Exclusão com confirmação
- **Toggle**: Alternar status completed/pending
- Atualizações otimistas para UX fluida

## 🛠️ Stack Técnica

### Frontend
- **Next.js 15**: App Router com Server/Client Components
- **TypeScript**: Tipagem forte em todo o projeto
- **Tailwind CSS**: Utilitários para estilização
- **shadcn/ui**: Design system consistente e acessível

### Estado e Dados
- **React Query**: Cache inteligente e gerenciamento de servidor state
- **React Table**: Tabelas headless com filtros e ordenação
- **React Hook Form**: Formulários performáticos com validação
- **Zod**: Schema validation para TypeScript

### Recursos Avançados
- Server/Client Components otimizados
- Loading states e error boundaries
- Atualizações otimistas (Optimistic Updates)
- Cache invalidation inteligente
- Responsive design mobile-first

## 📦 Instalação e Execução

```bash
# Clonar o repositório
git clone <repo-url>
cd next-dashboard

# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build
npm start
```

## 🔧 Estrutura do Projeto

```
src/
├── app/                    # App Router (Next.js 15)
│   ├── users/             # Páginas de usuários
│   │   └── [id]/         # Rotas dinâmicas
│   ├── todos/            # Páginas de tarefas
│   └── layout.tsx        # Layout raiz com providers
├── components/           # Componentes reutilizáveis
│   ├── ui/              # shadcn/ui components
│   ├── users/           # Componentes de usuários
│   └── todos/           # Componentes de tarefas (CRUD)
├── lib/                 # Utilities e configurações
│   ├── hooks/          # React hooks customizados
│   ├── schemas/        # Zod schemas para validação
│   ├── api.ts          # Cliente da API
│   └── types.ts        # Definições de tipos TypeScript
└── styles/             # Estilos globais do Tailwind
```

## 🎯 Funcionalidades Principais

### 👥 Gestão de Usuários
- Listagem com filtros em tempo real
- Busca global por nome, email, empresa
- Ordenação por qualquer coluna
- Detalhes completos de cada usuário
- Tarefas associadas ao usuário

### ✅ CRUD de Tarefas
- **Criar**: Modal com formulário validado
- **Visualizar**: Tabela com filtros por usuário e status
- **Editar**: Modal de edição com dados pré-preenchidos
- **Deletar**: Confirmação antes da exclusão
- **Toggle Status**: Marcar como concluída/pendente
- Feedback visual com toasts para todas as ações

### � Performance e UX
- Cache automático de 5 minutos com revalidação
- Atualizações otimistas para ações instantâneas
- Loading skeletons durante carregamento
- Error boundaries para recuperação de erros
- Navegação suave entre páginas

## 📖 Como Usar

1. **Início**: Acesse `http://localhost:3000` após executar `npm run dev`
2. **Usuários**: Navegue para ver listagem com filtros e busca
3. **Detalhes**: Clique em qualquer usuário para ver informações completas
4. **Tarefas**: Acesse CRUD completo de tarefas com todas as operações
5. **Filtros**: Use filtros avançados por usuário, status, busca global

## 🔄 API e Dados

- **JSONPlaceholder**: API externa para demonstração
- **Cache Inteligente**: React Query com stale-while-revalidate
- **Optimistic Updates**: Atualizações instantâneas na UI
- **Error Handling**: Retry automático e recuperação de erros
- **Invalidação**: Cache invalidation automática após mutations

## 🎨 Design System

- **shadcn/ui**: Componentes base consistentes
- **Tailwind CSS**: Utilitários para customização
- **Acessibilidade**: ARIA labels, focus management, keyboard navigation
- **Responsivo**: Mobile-first design adaptativo
- **Dark/Light**: Preparado para theme switching (futuro)

## 🧪 Qualidade de Código

- **TypeScript**: Tipagem forte sem `any`
- **ESLint**: Linting rigoroso configurado
- **Prettier**: Formatação consistente
- **Arquivo AGENTS.md**: Instruções para desenvolvimento

## 🚀 Próximas Funcionalidades

- [ ] Autenticação e autorização
- [ ] Dashboard com gráficos e métricas
- [ ] Dark/Light theme switching
- [ ] Paginação server-side
- [ ] Upload de arquivos
- [ ] Notificações em tempo real
- [ ] Testes unitários e E2E
- [ ] PWA capabilities

## 🤝 Desenvolvimento

O projeto segue as diretrizes do arquivo `AGENTS.md` para manter:
- Código limpo e tipado
- Componentes reutilizáveis
- Performance otimizada
- Acessibilidade
- Consistência visual

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.
