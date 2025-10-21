import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { createTodo, updateTodo, deleteTodo, toggleTodoComplete } from '@/core/api/http'
import { todoKeys } from '@/core/types'
import { Todo } from '@/core/types'
import { CreateTodoData, UpdateTodoData } from '@/features/todos/schemas/todo-schemas'

export function useCreateTodo() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (data: CreateTodoData) => createTodo(data),
    onMutate: async (newTodo) => {
      // Cancela queries outgoing para evitar conflitos
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() })
      
      // Snapshot do estado anterior
      const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists())
      
      // Atualização otimista
      const optimisticTodo: Todo = {
        id: Date.now(), // ID temporário
        ...newTodo,
      }
      
      queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) => 
        old ? [optimisticTodo, ...old] : [optimisticTodo]
      )
      
      return { previousTodos }
    },
    onError: (err, newTodo, context) => {
      // Reverte em caso de erro
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.lists(), context.previousTodos)
      }
      toast.error('Erro ao criar tarefa', {
        description: err.message,
      })
    },
    onSuccess: () => {
      toast.success('Tarefa criada com sucesso!')
    },
    onSettled: () => {
      // Invalida queries para sincronizar com servidor
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

export function useUpdateTodo() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (data: UpdateTodoData) => updateTodo(data),
    onMutate: async (updatedTodo) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() })
      
      const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists())
      
      // Atualização otimista
      queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) =>
        old?.map((todo) => 
          todo.id === updatedTodo.id ? { ...todo, ...updatedTodo } : todo
        ) || []
      )
      
      return { previousTodos }
    },
    onError: (err, updatedTodo, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.lists(), context.previousTodos)
      }
      toast.error('Erro ao atualizar tarefa', {
        description: err.message,
      })
    },
    onSuccess: () => {
      toast.success('Tarefa atualizada com sucesso!')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

export function useDeleteTodo() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (id: number) => deleteTodo(id),
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() })
      
      const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists())
      
      // Atualização otimista - remove da lista
      queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) =>
        old?.filter((todo) => todo.id !== deletedId) || []
      )
      
      return { previousTodos }
    },
    onError: (err, deletedId, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.lists(), context.previousTodos)
      }
      toast.error('Erro ao deletar tarefa', {
        description: err.message,
      })
    },
    onSuccess: () => {
      toast.success('Tarefa deletada com sucesso!')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

export function useToggleTodo() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) =>
      toggleTodoComplete(id, completed),
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() })
      
      const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists())
      
      // Atualização otimista - toggle completed
      queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) =>
        old?.map((todo) => 
          todo.id === id ? { ...todo, completed } : todo
        ) || []
      )
      
      return { previousTodos }
    },
    onError: (err, variables, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.lists(), context.previousTodos)
      }
      toast.error('Erro ao atualizar status da tarefa', {
        description: err.message,
      })
    },
    onSuccess: (data) => {
      toast.success(
        data.completed 
          ? 'Tarefa marcada como concluída!' 
          : 'Tarefa marcada como pendente!'
      )
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

// Hook consolidado que retorna todas as mutations
export function useTodoMutations() {
  const createTodo = useCreateTodo()
  const updateTodo = useUpdateTodo()
  const deleteTodo = useDeleteTodo()
  const toggleTodo = useToggleTodo()
  
  return {
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    isCreating: createTodo.isPending,
    isUpdating: updateTodo.isPending,
    isDeleting: deleteTodo.isPending,
    isToggling: toggleTodo.isPending,
  }
}
