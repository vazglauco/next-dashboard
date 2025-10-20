'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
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
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === 'development' && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  )
}