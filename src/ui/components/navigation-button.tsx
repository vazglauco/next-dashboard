'use client'

import { Button } from '@/ui/components/button'
import { Loader2 } from 'lucide-react'
import { useNavigation } from '@/core/hooks/use-navigation'
import { ReactNode } from 'react'

interface NavigationButtonProps {
  href: string
  children: ReactNode
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  className?: string
}

export function NavigationButton({ 
  href, 
  children, 
  variant = 'outline', 
  size = 'sm',
  className 
}: NavigationButtonProps) {
  const { navigateTo, isNavigating } = useNavigation()
  const isLoading = isNavigating(href)

  const handleClick = () => {
    navigateTo(href)
  }

  return (
    <Button 
      variant={variant} 
      size={size} 
      onClick={handleClick}
      disabled={isLoading}
      className={className}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          Carregando...
        </>
      ) : (
        children
      )}
    </Button>
  )
}
