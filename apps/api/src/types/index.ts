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
}

export interface CreateTaskDto {
  columnId: string
  title: string
}

export interface MoveTaskDto {
  columnId: string
  position?: number
}
