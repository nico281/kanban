import { Router } from 'express'
import type { Column, Task } from '../types/index.js'

const router = Router()

// Datos en memoria (después conectás con Drizzle)
const columns: Column[] = [
  { id: '1', name: 'To Do', position: 0 },
  { id: '2', name: 'In Progress', position: 1 },
  { id: '3', name: 'Done', position: 2 }
]

const tasks: Task[] = []

// GET /api/columns - Obtener columnas con tareas
router.get('/', (_req, res) => {
  const columnsWithTasks = columns.map(column => ({
    ...column,
    tasks: tasks
      .filter(t => t.columnId === column.id)
      .sort((a, b) => a.position - b.position)
  }))

  res.json(columnsWithTasks)
})

export default router
export { columns, tasks }
