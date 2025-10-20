import { QueryClient } from '@tanstack/react-query'

// Configuração global do React Query
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache por 5 minutos por padrão
      staleTime: 5 * 60 * 1000,
      // Dados ficam no cache por 10 minutos
      gcTime: 10 * 60 * 1000,
      // Retry automático apenas para erros de rede
      retry: (failureCount, error) => {
        if (failureCount >= 3) return false
        if (error instanceof Error && error.message.includes('404')) return false
        return true
      },
      // Refetch em focus apenas em desenvolvimento
      refetchOnWindowFocus: process.env.NODE_ENV === 'development',
    },
  },
})