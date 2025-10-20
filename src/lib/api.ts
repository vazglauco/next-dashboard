import { User, Todo } from './types'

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