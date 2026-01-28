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
  tasks?: Task[]
}
