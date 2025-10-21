'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from '@/ui/components/theme-toggle'
import { NavigationLink } from '@/ui/components/navigation-link'
import { Home, Users, CheckSquare } from 'lucide-react'
import { cn } from '@/core/utils'

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: Home,
  },
  {
    name: 'Usuários',
    href: '/users',
    icon: Users,
  },
  {
    name: 'Tarefas',
    href: '/todos',
    icon: CheckSquare,
  },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto h-16 px-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-full gap-4">
          {/* Logo - Esquerda */}
          <div className="flex items-center justify-start">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <CheckSquare className="h-6 w-6" />
              <span className="hidden font-bold sm:inline-block">
                Next Dashboard
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Centro EXATO */}
          <nav className="hidden md:flex items-center">
            <div className="flex items-center gap-6">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
                
                return (
                  <NavigationLink
                    key={item.href}
                    href={item.href}
                    showLoadingState={false}
                    className={cn(
                      'flex items-center space-x-2 px-3 py-2 rounded-md transition-all duration-200 hover:bg-accent hover:text-accent-foreground',
                      isActive 
                        ? 'bg-accent text-accent-foreground font-medium' 
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{item.name}</span>
                  </NavigationLink>
                )
              })}
            </div>
          </nav>

          {/* Theme Toggle - Direita */}
          <div className="flex items-center justify-end">
            <ThemeToggle />
          </div>
        </div>
      </div>
      
      {/* Mobile navigation menu */}
      <div className="border-t md:hidden">
        <div className="container mx-auto grid grid-cols-3 gap-2 py-3 px-4">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
            
            return (
              <NavigationLink
                key={item.href}
                href={item.href}
                showLoadingState={false}
                className={cn(
                  'flex flex-col items-center justify-center space-y-1 p-3 rounded-lg transition-all duration-200',
                  isActive 
                    ? 'bg-accent text-accent-foreground' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium">{item.name}</span>
              </NavigationLink>
            )
          })}
        </div>
      </div>
    </header>
  )
}
