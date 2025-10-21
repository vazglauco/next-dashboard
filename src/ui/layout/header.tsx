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
    href: '/',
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
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <CheckSquare className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block">
              Next Dashboard
            </span>
          </Link>
          <nav className="flex items-center gap-4 text-sm lg:gap-6">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
              
              return (
                <NavigationLink
                  key={item.href}
                  href={item.href}
                  showLoadingState={false}
                  className={cn(
                    'flex items-center space-x-2 transition-colors hover:text-foreground/80',
                    isActive ? 'text-foreground' : 'text-foreground/60'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </NavigationLink>
              )
            })}
          </nav>
        </div>

        {/* Mobile navigation */}
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <div className="flex md:hidden">
              <Link href="/" className="flex items-center space-x-2">
                <CheckSquare className="h-6 w-6" />
                <span className="font-bold">Dashboard</span>
              </Link>
            </div>
          </div>
          <nav className="flex items-center">
            <ThemeToggle />
          </nav>
        </div>
      </div>
      
      {/* Mobile navigation menu */}
      <div className="border-t md:hidden">
        <div className="container flex items-center justify-around py-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
            
            return (
              <NavigationLink
                key={item.href}
                href={item.href}
                showLoadingState={false}
                className={cn(
                  'flex flex-col items-center space-y-1 p-2 text-xs transition-colors hover:text-foreground/80',
                  isActive ? 'text-foreground' : 'text-foreground/60'
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </NavigationLink>
            )
          })}
        </div>
      </div>
    </header>
  )
}
