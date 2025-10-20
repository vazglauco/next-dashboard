'use client'

import { useState } from 'react'
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DataTable } from '@/components/ui/data-table'
import { Todo } from '@/lib/types'
import { useTodoMutations } from '@/lib/hooks/use-todo-mutations'
import { CreateTodoForm } from './create-todo-form'
import { EditTodoForm } from './edit-todo-form'
import { Trash2, Edit, Plus, MoreHorizontal, CheckCircle, Circle } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface TodosListClientProps {
  initialTodos: Todo[]
}

export function TodosListClient({ initialTodos }: TodosListClientProps) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')

  // Estados dos filtros para controlar os selects
  const [userIdFilter, setUserIdFilter] = useState<string>('all')
  const [completedFilter, setCompletedFilter] = useState<string>('all')

  // Estados dos modais
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null)

  const {
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    isCreating,
    isUpdating,
    isDeleting,
    isToggling,
  } = useTodoMutations()

  const handleCreateTodo = (data: { title: string; userId: number; completed: boolean }) => {
    createTodo.mutate(data, {
      onSuccess: () => {
        setCreateModalOpen(false)
      },
    })
  }

  const handleUpdateTodo = (data: { id: number; title: string; userId: number; completed: boolean }) => {
    updateTodo.mutate(data, {
      onSuccess: () => {
        setEditModalOpen(false)
        setSelectedTodo(null)
      },
    })
  }

  const handleDeleteTodo = () => {
    if (selectedTodo) {
      deleteTodo.mutate(selectedTodo.id, {
        onSuccess: () => {
          setDeleteDialogOpen(false)
          setSelectedTodo(null)
        },
      })
    }
  }

  const handleToggleTodo = (todo: Todo) => {
    toggleTodo.mutate({
      id: todo.id,
      completed: !todo.completed,
    })
  }

  const openEditModal = (todo: Todo) => {
    setSelectedTodo(todo)
    setEditModalOpen(true)
  }

  const openDeleteDialog = (todo: Todo) => {
    setSelectedTodo(todo)
    setDeleteDialogOpen(true)
  }

  const columns: ColumnDef<Todo>[] = [
    {
      accessorKey: 'id',
      header: 'ID',
      size: 80,
    },
    {
      accessorKey: 'title',
      header: 'Título',
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate font-medium">
          {row.getValue('title')}
        </div>
      ),
    },
    {
      accessorKey: 'userId',
      header: 'Usuário',
      cell: ({ row }) => (
        <Badge variant="secondary">
          Usuário {row.getValue('userId')}
        </Badge>
      ),
      filterFn: (row, id, value) => {
        return row.getValue(id) === value
      },
      size: 100,
    },
    {
      accessorKey: 'completed',
      header: 'Status',
      cell: ({ row }) => {
        const completed = row.getValue('completed') as boolean
        return (
          <div className="flex items-center space-x-2">
            {completed ? (
              <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                <CheckCircle className="mr-1 h-3 w-3" />
                Concluída
              </Badge>
            ) : (
              <Badge variant="secondary">
                <Circle className="mr-1 h-3 w-3" />
                Pendente
              </Badge>
            )}
          </div>
        )
      },
      filterFn: (row, id, value) => {
        return row.getValue(id) === value
      },
      size: 120,
    },
    {
      id: 'actions',
      header: 'Ações',
      cell: ({ row }) => {
        const todo = row.original
        return (
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleToggleTodo(todo)}
              disabled={isToggling}
              className="h-8 w-8 p-0"
            >
              {todo.completed ? (
                <Circle className="h-4 w-4" />
              ) : (
                <CheckCircle className="h-4 w-4" />
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => openEditModal(todo)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => openDeleteDialog(todo)}
                  className="text-destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Excluir
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )
      },
      size: 100,
    },
  ]

  const table = useReactTable({
    data: initialTodos,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  })

  return (
    <div className="space-y-4">
      {/* Header com filtros e botão de criar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Filtrar tarefas..."
            value={globalFilter}
            onChange={(event) => setGlobalFilter(event.target.value)}
            className="max-w-sm"
          />
          <Select
            value={userIdFilter}
            onValueChange={(value) => {
              setUserIdFilter(value)
              table.getColumn('userId')?.setFilterValue(value === 'all' ? undefined : parseInt(value))
            }}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrar por usuário" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os usuários</SelectItem>
              {Array.from({ length: 10 }, (_, i) => (
                <SelectItem key={i + 1} value={(i + 1).toString()}>
                  Usuário {i + 1}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={completedFilter}
            onValueChange={(value) => {
              setCompletedFilter(value)
              table.getColumn('completed')?.setFilterValue(
                value === 'all' ? undefined : value === 'true'
              )
            }}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="true">Concluídas</SelectItem>
              <SelectItem value="false">Pendentes</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={() => setCreateModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nova Tarefa
        </Button>
      </div>

      {/* Tabela */}
      <DataTable table={table} />

      {/* Modais */}
      <CreateTodoForm
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
        onSubmit={handleCreateTodo}
        isLoading={isCreating}
      />

      {selectedTodo && (
        <EditTodoForm
          todo={selectedTodo}
          open={editModalOpen}
          onOpenChange={setEditModalOpen}
          onSubmit={handleUpdateTodo}
          isLoading={isUpdating}
        />
      )}

      {/* Dialog de confirmação de exclusão */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. A tarefa será permanentemente excluída.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteTodo}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? 'Excluindo...' : 'Excluir'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}