'use client'

import { ArrowLeft, MapPin, Phone, Mail, Globe, Building, Check, X } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/components/card'
import { Badge } from '@/ui/components/badge'
import { Separator } from '@/ui/components/separator'
import { NavigationButton } from '@/ui/components/navigation-button'
import { useUser, useTodosByUser } from '@/core/hooks/use-users'
import { User, Todo } from '@/core/types'

interface UserDetailClientProps {
  initialUser: User
  initialTodos: Todo[]
}

export function UserDetailClient({ initialUser, initialTodos }: UserDetailClientProps) {
  const { data: user } = useUser(initialUser.id, initialUser)
  const { data: todos } = useTodosByUser(initialUser.id, initialTodos)

  if (!user) {
    return null
  }

  const completedTodos = todos?.filter(todo => todo.completed) || []
  const pendingTodos = todos?.filter(todo => !todo.completed) || []
  const completionRate = todos?.length ? Math.round((completedTodos.length / todos.length) * 100) : 0

  return (
    <div className="space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
      {/* Header com navegação */}
      <div className="flex items-center gap-4 animate-in slide-in-from-left-1 duration-300">
        <NavigationButton 
          href="/users"
          variant="outline" 
          size="sm"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </NavigationButton>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{user.name}</h1>
          <p className="text-muted-foreground">
            @{user.username} • {todos?.length || 0} tarefas
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Informações do Usuário */}
        <Card className="animate-in slide-in-from-left-1 duration-400 delay-100">
          <CardHeader>
            <CardTitle>Informações Pessoais</CardTitle>
            <CardDescription>
              Dados de contato e localização
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Nome</p>
                <p className="font-medium">{user.name}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Username</p>
                <p className="font-mono text-sm">@{user.username}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Mail className="h-3 w-3" />
                  Email
                </p>
                <p className="text-sm">{user.email}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  Telefone
                </p>
                <p className="text-sm">{user.phone}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  Website
                </p>
                <p className="text-sm">{user.website}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Building className="h-3 w-3" />
                  Empresa
                </p>
                <p className="text-sm">{user.company.name}</p>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                Endereço
              </p>
              <div className="text-sm space-y-1">
                <p>{user.address.street}, {user.address.suite}</p>
                <p>{user.address.city} - {user.address.zipcode}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Empresa</p>
              <div className="text-sm space-y-1">
                <p className="font-medium">{user.company.name}</p>
                <p className="italic">&ldquo;{user.company.catchPhrase}&rdquo;</p>
                <p className="text-muted-foreground">{user.company.bs}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tarefas do Usuário */}
        <Card className="animate-in slide-in-from-right-1 duration-400 delay-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Tarefas</CardTitle>
                <CardDescription>
                  {todos?.length || 0} tarefas • {completionRate}% concluídas
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary">
                  {completedTodos.length} feitas
                </Badge>
                <Badge variant="outline">
                  {pendingTodos.length} pendentes
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {!todos || todos.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                Nenhuma tarefa encontrada para este usuário.
              </p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className={`flex items-start gap-3 p-3 border rounded-lg transition-colors ${
                      todo.completed
                        ? 'bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800'
                        : 'bg-gray-50 border-gray-200 dark:bg-gray-950 dark:border-gray-800'
                    }`}
                  >
                    <div className="shrink-0 mt-0.5">
                      {todo.completed ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <X className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          todo.completed
                            ? 'line-through text-muted-foreground'
                            : 'text-foreground'
                        }`}
                      >
                        {todo.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        ID: {todo.id}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
