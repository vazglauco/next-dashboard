# Next Dashboard

Painel administrativo moderno construído com Next.js 15, TypeScript, React Query e shadcn/ui. Aplicação completa com gerenciamento de usuários e sistema CRUD de tarefas.

## Funcionalidades

### 👥 Gerenciamento de Usuários
- **Listagem completa** com React Table (filtros, ordenação, busca)
- **Detalhes de usuário** com visualização de tarefas associadas
- **Busca em tempo real** por nome, email ou empresa
- **Navegação fluida** entre páginas com loading states

### ✅ Sistema de Tarefas (CRUD Completo)
- **Criar tarefas** com formulários validados (React Hook Form + Zod)
- **Editar e excluir** com confirmações e feedback visual
- **Alternar status** (pendente/concluída) com atualizações otimistas
- **Filtros avançados** por usuário, status e busca global
- **Atualizações em tempo real** com cache inteligente

### 🎨 Interface e UX
- **Design responsivo** mobile-first com Tailwind CSS
- **Componentes acessíveis** baseados em shadcn/ui
- **Loading states** e error boundaries para melhor experiência
- **Toasts informativos** para feedback de ações
- **Navegação centralizada** com estados ativos

## 🛠️ Stack Técnica

- **Next.js 15** - App Router com Server/Client Components
- **TypeScript** - Tipagem forte em todo o projeto
- **React Query** - Cache inteligente e gerenciamento de estado servidor
- **React Table** - Tabelas avançadas com filtros e ordenação
- **Tailwind CSS** - Estilização utilitária e responsiva
- **shadcn/ui** - Design system consistente e acessível
- **React Hook Form + Zod** - Formulários performáticos com validação

## 📦 Instalação e Execução

```bash
# Clonar o repositório
git clone <repo-url>
cd next-dashboard

# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador.

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    # Páginas e rotas (App Router)
│   ├── users/             # Gerenciamento de usuários
│   ├── todos/             # Sistema de tarefas
│   └── layout.tsx         # Layout principal
├── core/                  # Lógica de negócio compartilhada
│   ├── api/              # Cliente HTTP e endpoints
│   ├── hooks/            # Hooks customizados React Query
│   └── utils/            # Utilitários e types
├── features/             # Módulos por funcionalidade
│   ├── users/            # Componentes de usuários
│   └── todos/            # Componentes CRUD de tarefas
└── ui/                   # Interface e layout
    ├── components/       # shadcn/ui components
    └── layout/          # Header e estrutura
```

## 🎯 Recursos Avançados

### Performance
- **Cache automático** de 5 minutos com React Query
- **Atualizações otimistas** para ações instantâneas
- **Lazy loading** com Suspense e loading states
- **Bundle otimizado** com Next.js 15

### Experiência do Usuário
- **Feedback visual** com toasts para todas as ações
- **Estados de loading** durante carregamento de dados
- **Error boundaries** para recuperação automática
- **Navegação suave** entre páginas

### Qualidade de Código
- **TypeScript rigoroso** sem uso de `any`
- **Validação de formulários** com Zod schemas
- **Componentes reutilizáveis** e bem tipados
- **Arquitetura Feature-Sliced Design**

## 🔄 Funcionalidades em Destaque

### Data Fetching Inteligente
- Cache automático com invalidação estratégica
- Retry automático em caso de falhas
- Background updates sem impacto na UX
- DevTools para debugging de queries

### Formulários Avançados
- Validação em tempo real com feedback visual
- Controle de estado performático
- Acessibilidade completa (ARIA, focus management)
- Integração seamless com React Query mutations

### Tabelas Interativas
- Ordenação por qualquer coluna
- Filtros múltiplos e busca global
- Estados de loading por seção
- Responsividade completa

## � API e Dados

- **JSONPlaceholder** - API externa para demonstração
- **React Query** - Cache inteligente com stale-while-revalidate
- **Optimistic Updates** - Interface sempre responsiva
- **Error Handling** - Recuperação automática e manual

## 🎨 Design System

Baseado em **shadcn/ui** com:
- Componentes acessíveis e reutilizáveis
- Tokens de design consistentes
- Suporte completo a Tailwind CSS
- Preparado para tema dark/light (futuro)

## 📱 Responsividade

- **Mobile-first** design adaptativo
- **Breakpoints otimizados** para todos os dispositivos
- **Touch-friendly** interfaces em mobile
- **Navigation adaptativa** desktop/mobile

## 🧪 Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento com hot reload
npm run build    # Build otimizado para produção
npm run start    # Executar build de produção
npm run lint     # Verificar qualidade do código
```

## 🚀 Deploy

Compatível com:
- **Vercel** (recomendado para Next.js)
- **Netlify**
- **Railway**
- **Docker** (configuração disponível)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.
