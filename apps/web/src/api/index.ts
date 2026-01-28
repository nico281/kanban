const API_URL = '/api'

export interface Task {
  id: string
  columnId: string
  title: string
  position: number
}

export interface Column {
  id: string
  name: string
  position: number
  tasks: Task[]
}

export interface CreateTaskDto {
  columnId: string
  title: string
}

export interface MoveTaskDto {
  columnId: string
  position?: number
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new ApiError(response.status, error.message || 'Error en la petición')
  }
  
  if (response.status === 204) {
    return {} as T
  }
  
  return response.json()
}

export const api = {
  // Columns
  getColumns: (): Promise<Column[]> =>
    fetch(`${API_URL}/columns`).then(handleResponse),

  // Tasks
  createTask: (data: CreateTaskDto): Promise<Task> =>
    fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handleResponse),

  moveTask: (id: string, data: MoveTaskDto): Promise<Task> =>
    fetch(`${API_URL}/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handleResponse),

  deleteTask: (id: string): Promise<void> =>
    fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE'
    }).then(handleResponse)
}
