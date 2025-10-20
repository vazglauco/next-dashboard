'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(false)
  const [currentPath, setCurrentPath] = useState(pathname)

  useEffect(() => {
    if (pathname !== currentPath) {
      setIsLoading(true)
      
      // Simula um pequeno delay para mostrar a transição
      const timer = setTimeout(() => {
        setCurrentPath(pathname)
        setIsLoading(false)
      }, 150)

      return () => clearTimeout(timer)
    }
  }, [pathname, currentPath])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] animate-in fade-in-0 duration-200">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Carregando página...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
      {children}
    </div>
  )
}