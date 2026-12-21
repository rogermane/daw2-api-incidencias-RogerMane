import type { NextFunction, Request, Response } from 'express';
import type { ObjectSchema, ValidationResult } from 'joi';
import { HttpError } from '../errors/http-error.js';
import { createIncidentSchema } from '../validators/incident.validator.js';

export function validateBody(schema: ObjectSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    // Check if body is absent
    if (!req.body) {
      next(new HttpError(400, 'El body es obligatorio'));
      return;
    }

    const result: ValidationResult<unknown> = schema.validate(req.body);
    const error = result.error;

    if (error) {
      next(new HttpError(400, error.message));
      return;
    }

    req.body = result.value;
    next();
  };
}

// VERSION CENTRALIZADA: Usa el schema reutilizable
export function validateIncidentBody(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const result: ValidationResult<unknown> = createIncidentSchema.validate(
    req.body
  );

  if (result.error) {
    next(new HttpError(400, result.error.message));
    return;
  }

  req.body = result.value;
  next();
}