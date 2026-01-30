import { Router } from 'express'
import createError from 'http-errors'
import { randomUUID } from 'crypto'
import { eq } from 'drizzle-orm'
import { db } from '../db/index.js'
import { tasks, columns } from '../db/schema.js'
import type { CreateTaskDto, MoveTaskDto } from '../types/index.js'

const router = Router()

// POST /api/tasks - Crear tarea
router.post('/', async (req, res) => {
  const { columnId, title } = req.body as CreateTaskDto

  if (!columnId || !title?.trim()) {
    throw createError(400, 'columnId y title son requeridos')
  }

  const [columnExists] = await db.select().from(columns).where(eq(columns.id, columnId))
  if (!columnExists) {
    throw createError(404, 'Columna no encontrada')
  }

  const columnTasks = await db.select().from(tasks).where(eq(tasks.columnId, columnId))

  const [newTask] = await db.insert(tasks).values({
    id: randomUUID(),
    columnId,
    title: title.trim(),
    position: columnTasks.length
  }).returning()

  res.status(201).json(newTask)
})

// PATCH /api/tasks/:id - Mover tarea
router.patch('/:id', async (req, res) => {
  const { id } = req.params
  const { columnId, position } = req.body as MoveTaskDto

  const [task] = await db.select().from(tasks).where(eq(tasks.id, id))
  if (!task) {
    throw createError(404, 'Tarea no encontrada')
  }

  const newColumnId = columnId ?? task.columnId

  if (columnId) {
    const [columnExists] = await db.select().from(columns).where(eq(columns.id, columnId))
    if (!columnExists) {
      throw createError(404, 'Columna no encontrada')
    }
  }

  // Actualizar tarea
  const [updated] = await db.update(tasks)
    .set({
      columnId: newColumnId,
      position: position ?? task.position,
      updatedAt: new Date()
    })
    .where(eq(tasks.id, id))
    .returning()

  // Reordenar otras tareas en la columna
  if (typeof position === 'number') {
    const columnTasks = await db.select().from(tasks)
      .where(eq(tasks.columnId, newColumnId))
      .orderBy(tasks.position)

    for (let i = 0; i < columnTasks.length; i++) {
      const t = columnTasks[i]
      if (t.id !== id && t.position >= position) {
        await db.update(tasks).set({ position: i }).where(eq(tasks.id, t.id))
      }
    }
  }

  res.json(updated)
})

// DELETE /api/tasks/:id - Eliminar tarea
router.delete('/:id', async (req, res) => {
  const { id } = req.params

  const [task] = await db.select().from(tasks).where(eq(tasks.id, id))
  if (!task) {
    throw createError(404, 'Tarea no encontrada')
  }

  await db.delete(tasks).where(eq(tasks.id, id))
  res.status(204).send()
})

export default router
