import { config } from '../config/api';
import type { Todo, CreateTodoDto, UpdateTodoDto, ApiResponse } from '../types/todo';

class TodoService {
  private baseUrl = config.apiUrl;

  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      const data = await response.json() as ApiResponse<T>;

      if (!response.ok) {
        throw new Error((data as any).error || 'An error occurred');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async getAllTodos(completed?: boolean): Promise<ApiResponse<Todo[]>> {
    const query = completed !== undefined ? `?completed=${completed}` : '';
    return this.request<Todo[]>(`/todos${query}`);
  }

  async getTodoById(id: number): Promise<ApiResponse<Todo>> {
    return this.request<Todo>(`/todos/${id}`);
  }

  async createTodo(data: CreateTodoDto): Promise<ApiResponse<Todo>> {
    return this.request<Todo>('/todos', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateTodo(id: number, data: UpdateTodoDto): Promise<ApiResponse<Todo>> {
    return this.request<Todo>(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteTodo(id: number): Promise<ApiResponse<void>> {
    return this.request<void>(`/todos/${id}`, {
      method: 'DELETE',
    });
  }

  async toggleTodo(id: number): Promise<ApiResponse<Todo>> {
    return this.request<Todo>(`/todos/${id}/toggle`, {
      method: 'PATCH',
    });
  }
}

export const todoService = new TodoService();
