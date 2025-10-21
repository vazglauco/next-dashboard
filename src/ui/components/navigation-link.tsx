'use client'

import { useNavigation } from '@/core/hooks/use-navigation'
import { cn } from '@/core/utils'
import { Loader2 } from 'lucide-react'
import { ReactNode } from 'react'

interface NavigationLinkProps {
  href: string
  children: ReactNode
  className?: string
  showLoadingState?: boolean
}

export function NavigationLink({ 
  href, 
  children, 
  className,
  showLoadingState = true
}: NavigationLinkProps) {
  const { navigateTo, isNavigating } = useNavigation()
  const isLoading = isNavigating(href)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    navigateTo(href)
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={cn(
        'text-left disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
    >
      {isLoading && showLoadingState ? (
        <div className="flex items-center space-x-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Carregando...</span>
        </div>
      ) : (
        children
      )}
    </button>
  )
}
