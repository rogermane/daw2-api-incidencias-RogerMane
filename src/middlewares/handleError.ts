import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../errors/http-error.js';

export function handleError(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (error instanceof HttpError) {
    res.status(error.statusCode).json({ error: error.message });
    return;
  }

  // JSON MAL FORMADO EN EL BODY (LO LANZA express.json())
  if (error instanceof SyntaxError) {
    res.status(400).json({ error: 'El body no es un JSON válido' });
    return;
  }

  res.status(500).json({ error: 'Error interno del servidor' });
}