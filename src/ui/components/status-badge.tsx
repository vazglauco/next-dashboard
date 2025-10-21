import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Badge } from '@/ui/components/badge'
import { cn } from '@/core/utils'
import { CheckCircle, Circle, AlertCircle, Clock, XCircle } from 'lucide-react'

const statusBadgeVariants = cva(
  'inline-flex items-center gap-1.5',
  {
    variants: {
      status: {
        success: 'bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400',
        pending: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400',
        error: 'bg-red-100 text-red-800 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400',
        warning: 'bg-orange-100 text-orange-800 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400',
        info: 'bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400',
        default: '',
      },
    },
    defaultVariants: {
      status: 'default',
    },
  }
)

const statusIcons = {
  success: CheckCircle,
  pending: Clock,
  error: XCircle,
  warning: AlertCircle,
  info: Circle,
  default: Circle,
}

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  children: React.ReactNode
  showIcon?: boolean
  className?: string
}

export function StatusBadge({ 
  children, 
  status = 'default', 
  showIcon = true, 
  className 
}: StatusBadgeProps) {
  const Icon = statusIcons[status || 'default']

  return (
    <Badge className={cn(statusBadgeVariants({ status }), className)}>
      {showIcon && <Icon className="h-3 w-3" />}
      {children}
    </Badge>
  )
}
