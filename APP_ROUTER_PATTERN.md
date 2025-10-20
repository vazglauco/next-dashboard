# App Router Pattern - Loading e Error Handling

## 📁 Estrutura Implementada

```
src/app/users/
├── page.tsx      # Página principal com Suspense
├── loading.tsx   # Loading UI automático
└── error.tsx     # Error Boundary automático
```

## 🔄 Fluxo de Carregamento

### 1. **Server Component (page.tsx)**
```tsx
export default function UsersPage() {
  return (
    <Suspense>
      <UsersListServer />
    </Suspense>
  )
}
```

### 2. **Server Data Fetching (users-list-server.tsx)**
```tsx
export async function UsersListServer() {
  const users = await fetchUsers() // Fetch no servidor
  return <UsersList initialData={users} />
}
```

### 3. **Client Hydration (users-list.tsx)**
```tsx
export function UsersList({ initialData }) {
  const { data: users } = useUsers(initialData) // Hidrata com dados do servidor
  // ... resto da lógica da tabela
}
```

## ⚡ Benefícios da Abordagem

### **Loading States**
- ✅ `loading.tsx` é exibido automaticamente durante SSR
- ✅ Suspense boundary captura estados de loading
- ✅ Skeleton UI consistente sem código duplicado

### **Error Handling**
- ✅ `error.tsx` captura erros tanto de servidor quanto cliente
- ✅ Error boundaries automáticos do Next.js
- ✅ Reset function para retry nativo
- ✅ Debug information em desenvolvimento

### **Performance**
- ✅ **Server-side rendering** com dados pré-carregados
- ✅ **Hydration** instantânea no cliente
- ✅ **Cache de dados** compartilhado entre SSR e CSR
- ✅ **No fetch duplicado** entre servidor e cliente

### **Developer Experience**
- ✅ Menos código boilerplate nos componentes
- ✅ Separação clara de responsabilidades
- ✅ Error handling centralizado
- ✅ Loading states declarativos

## 🎯 Diferenças da Abordagem Anterior

| Aspecto | Anterior (Client-only) | Novo (App Router) |
|---------|----------------------|-------------------|
| **Loading** | `if (isLoading)` no componente | `loading.tsx` automático |
| **Error** | `if (isError)` no componente | `error.tsx` + Error Boundary |
| **Data** | Fetch apenas no cliente | SSR + hidratação no cliente |
| **Cache** | Apenas React Query | React Query + Next.js cache |
| **SEO** | Dados não indexados | Dados pré-renderizados |
| **Performance** | Waterfall de requests | Paralelo + pre-fetch |

## 🔧 Configuração do React Query

```tsx
// Hook modificado para aceitar dados iniciais
export function useUsers(initialData?: User[]) {
  return useQuery({
    queryKey: userKeys.lists(),
    queryFn: fetchUsers,
    initialData, // Dados do servidor são usados como initial data
  })
}
```

## 🏗️ Arquitetura Final

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   page.tsx      │───▶│  loading.tsx     │───▶│   error.tsx     │
│ (Server Component)    │ (Loading UI)     │    │ (Error Boundary)│
└─────────────────┘    └──────────────────┘    └─────────────────┘
          │
          ▼
┌─────────────────┐    ┌──────────────────┐
│users-list-server│───▶│  users-list      │
│   (SSR Fetch)   │    │ (Client Hydration)│
└─────────────────┘    └──────────────────┘
```

Esta implementação segue as **melhores práticas do Next.js 15** com App Router, proporcionando uma experiência de usuário superior com loading states nativos, error handling robusto e performance otimizada através de SSR + hydration.