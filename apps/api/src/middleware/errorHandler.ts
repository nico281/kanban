import { Request, Response, NextFunction } from 'express'
import { HttpError } from 'http-errors'

export function errorHandler(
  err: Error | HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(err)

  // Si es un HttpError (de http-errors)
  if ('status' in err && 'message' in err) {
    return res.status(err.status || 500).json({
      error: err.message,
      status: err.status
    })
  }

  // Error genérico
  return res.status(500).json({
    error: 'Error interno del servidor',
    status: 500
  })
}
