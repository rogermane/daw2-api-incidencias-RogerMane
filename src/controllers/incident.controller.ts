import { Request, Response, NextFunction } from 'express';
import { IncidentService } from '../services/incident.service.js';
import { HttpError } from '../middlewares/http-error.js';

export class IncidentController {
  // GET /incidents
  static getIncidents(req: Request, res: Response): void {
    const incidents = IncidentService.getAll();
    res.status(200).json({ data: incidents });
  }

  // GET /incidents/:id
  static getIncidentById(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      next(new HttpError('El ID debe ser un entero positivo.', 400));
      return;
    }

    try {
      const incident = IncidentService.getById(id);
      res.status(200).json({ data: incident });
    } catch (err) {
      if (err instanceof HttpError) {
        next(err);
        return;
      }
      next(new HttpError('Error interno del servidor.', 500));
    }
  }

  // POST /incidents
  static postIncident(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    const body = req.body as Record<string, unknown>;

    const title =
      typeof body.title === 'string' ? body.title : undefined;
    const priority = body.priority;

    if (typeof title !== 'string') {
      next(new HttpError('El título es obligatorio y debe ser texto.', 400));
      return;
    }

    if (priority !== 'low' && priority !== 'high') {
      next(new HttpError('La prioridad debe ser "low" o "high".', 400));
      return;
    }

    try {
      const newIncident = IncidentService.create({ title, priority });
      res.status(201).json({ data: newIncident });
    } catch (err) {
      if (err instanceof HttpError) {
        next(err);
        return;
      }
      next(new HttpError('Error interno del servidor.', 500));
    }
  }

  // PATCH /incidents/:id
  static patchIncidentById(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      next(new HttpError('El ID debe ser un entero positivo.', 400));
      return;
    }

    const body = req.body as Record<string, unknown>;
    const resolved = body.resolved;

    if (typeof resolved !== 'boolean') {
      next(new HttpError('El campo resolved debe ser booleano.', 400));
      return;
    }

    try {
      const updated = IncidentService.updateResolved(id, resolved);
      res.status(200).json({ data: updated });
    } catch (err) {
      if (err instanceof HttpError) {
        next(err);
        return;
      }
      next(new HttpError('Error interno del servidor.', 500));
    }
  }

  // DELETE /incidents/:id
  static deleteIncidentById(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      next(new HttpError('El ID debe ser un entero positivo.', 400));
      return;
    }

    try {
      const deleted = IncidentService.deleteIncident(id);
      res.status(200).json({ data: deleted });
    } catch (err) {
      if (err instanceof HttpError) {
        next(err);
        return;
      }
      next(new HttpError('Error interno del servidor.', 500));
    }
  }
}
