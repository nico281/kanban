import { Router } from 'express'
import createError from 'http-errors'
import { randomUUID } from 'crypto'
import { tasks, columns } from './columns.js'
import type { CreateTaskDto, MoveTaskDto } from '../types/index.js'

const router = Router()

// POST /api/tasks - Crear tarea
router.post('/', (req, res) => {
  const { columnId, title } = req.body as CreateTaskDto

  if (!columnId || !title?.trim()) {
    throw createError(400, 'columnId y title son requeridos')
  }

  const columnExists = columns.find(c => c.id === columnId)
  if (!columnExists) {
    throw createError(404, 'Columna no encontrada')
  }

  const columnTasks = tasks.filter(t => t.columnId === columnId)
  
  const newTask = {
    id: randomUUID(),
    columnId,
    title: title.trim(),
    position: columnTasks.length
  }

  tasks.push(newTask)
  res.status(201).json(newTask)
})

// PATCH /api/tasks/:id - Mover tarea
router.patch('/:id', (req, res) => {
  const { id } = req.params
  const { columnId, position } = req.body as MoveTaskDto

  const taskIndex = tasks.findIndex(t => t.id === id)
  if (taskIndex === -1) {
    throw createError(404, 'Tarea no encontrada')
  }

  if (columnId) {
    const columnExists = columns.find(c => c.id === columnId)
    if (!columnExists) {
      throw createError(404, 'Columna no encontrada')
    }
    tasks[taskIndex].columnId = columnId
  }

  if (typeof position === 'number') {
    tasks[taskIndex].position = position
  }

  res.json(tasks[taskIndex])
})

// DELETE /api/tasks/:id - Eliminar tarea
router.delete('/:id', (req, res) => {
  const { id } = req.params

  const taskIndex = tasks.findIndex(t => t.id === id)
  if (taskIndex === -1) {
    throw createError(404, 'Tarea no encontrada')
  }

  tasks.splice(taskIndex, 1)
  res.status(204).send()
})

export default router
