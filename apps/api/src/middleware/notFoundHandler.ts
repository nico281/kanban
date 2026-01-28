import { Request, Response } from 'express'
import createError from 'http-errors'

export function notFoundHandler(_req: Request, _res: Response) {
  throw createError(404, 'Ruta no encontrada')
}
