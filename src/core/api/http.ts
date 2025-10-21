import { User, Todo } from '../types'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${API_BASE_URL}/users`)
  
  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`)
  }
  
  return response.json()
}

export async function fetchUserById(id: number): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/users/${id}`)
  
  if (!response.ok) {
    throw new Error(`Failed to fetch user ${id}: ${response.status} ${response.statusText}`)
  }
  
  return response.json()
}

export async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch(`${API_BASE_URL}/todos`)
  
  if (!response.ok) {
    throw new Error(`Failed to fetch todos: ${response.status} ${response.statusText}`)
  }
  
  return response.json()
}

export async function fetchTodosByUserId(userId: number): Promise<Todo[]> {
  const response = await fetch(`${API_BASE_URL}/todos?userId=${userId}`)
  
  if (!response.ok) {
    throw new Error(`Failed to fetch todos for user ${userId}: ${response.status} ${response.statusText}`)
  }
  
  return response.json()
}

export async function fetchTodoById(id: number): Promise<Todo> {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`)
  
  if (!response.ok) {
    throw new Error(`Failed to fetch todo ${id}: ${response.status} ${response.statusText}`)
  }
  
  return response.json()
}

// Mutations para CRUD de todos
export async function createTodo(todo: Omit<Todo, 'id'>): Promise<Todo> {
  const response = await fetch(`${API_BASE_URL}/todos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todo),
  })
  
  if (!response.ok) {
    throw new Error(`Failed to create todo: ${response.status} ${response.statusText}`)
  }
  
  return response.json()
}

export async function updateTodo(todo: Todo): Promise<Todo> {
  const response = await fetch(`${API_BASE_URL}/todos/${todo.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todo),
  })
  
  if (!response.ok) {
    throw new Error(`Failed to update todo ${todo.id}: ${response.status} ${response.statusText}`)
  }
  
  return response.json()
}

export async function deleteTodo(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  })
  
  if (!response.ok) {
    throw new Error(`Failed to delete todo ${id}: ${response.status} ${response.statusText}`)
  }
}

export async function toggleTodoComplete(id: number, completed: boolean): Promise<Todo> {
  // Primeiro busca o todo atual
  const currentTodo = await fetchTodoById(id)
  
  // Atualiza apenas o status completed
  const updatedTodo = {
    ...currentTodo,
    completed
  }
  
  return updateTodo(updatedTodo)
}
