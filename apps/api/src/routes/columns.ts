import { Router } from 'express'
import { randomUUID } from 'crypto'
import { db } from '../db/index.js'
import { columns, tasks } from '../db/schema.js'

const router = Router()

// GET /api/columns - Obtener columnas con tareas
router.get('/', async (_req, res) => {
  const allColumns = await db.select().from(columns).orderBy(columns.position)
  const allTasks = await db.select().from(tasks).orderBy(tasks.position)

  const columnsWithTasks = allColumns.map(col => ({
    ...col,
    tasks: allTasks.filter(t => t.columnId === col.id)
  }))

  res.json(columnsWithTasks)
})

// POST /api/columns - Crear columna
router.post('/', async (req, res) => {
  const { name, position } = req.body

  const [newColumn] = await db.insert(columns).values({
    id: randomUUID(),
    name,
    position: position ?? 0
  }).returning()

  res.status(201).json(newColumn)
})

export default router
