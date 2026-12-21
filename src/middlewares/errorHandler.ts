import { Request, Response, NextFunction } from 'express';
import { HttpError } from './http-error.js';

export function errorHandler(
  err: Error | HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err instanceof HttpError ? err.statusCode : 500;
  res.status(statusCode).json({ error: err.message });
}
