import { z } from 'zod'

// Schema para criação de nova tarefa
export const createTodoSchema = z.object({
  title: z
    .string()
    .min(1, 'Título é obrigatório')
    .min(3, 'Título deve ter pelo menos 3 caracteres')
    .max(100, 'Título deve ter no máximo 100 caracteres'),
  userId: z
    .number()
    .min(1, 'Usuário é obrigatório')
    .max(10, 'ID do usuário deve ser entre 1 e 10'),
  completed: z.boolean(),
})

// Schema para edição de tarefa existente
export const updateTodoSchema = z.object({
  id: z.number().min(1, 'ID é obrigatório'),
  title: z
    .string()
    .min(1, 'Título é obrigatório')
    .min(3, 'Título deve ter pelo menos 3 caracteres') 
    .max(100, 'Título deve ter no máximo 100 caracteres'),
  userId: z
    .number()
    .min(1, 'Usuário é obrigatório')
    .max(10, 'ID do usuário deve ser entre 1 e 10'),
  completed: z.boolean(),
})

// Tipos inferidos dos schemas
export type CreateTodoData = z.infer<typeof createTodoSchema>
export type UpdateTodoData = z.infer<typeof updateTodoSchema>
