import type { NextFunction, Request, Response } from 'express';
import type {
  CreateIncidentDTO,
  UpdateIncidentDTO,
  Priority,
} from '../interfaces/incident.interface.js';
import { HttpError } from '../errors/http-error.js';
import { incidentService } from '../services/incident.service.js';

// DETERMINAR QUE EL CUERPO DE LA PETICION ES UN JSON
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// DETERMINAR QUE EL VALOR DE PRIORIDAD EN LA PETICIÓN ES VÁLIDO
function isPriority(value: unknown): value is Priority {
  return value === 'low' || value === 'high';
}

export class IncidentController {
  // VERIFICAR DATOS PETICION LISTA INCIDENCIA
  getAll(_req: Request, res: Response, next: NextFunction): void {
    try {
      const incidents = incidentService.getAll();
      res.status(200).json({ data: incidents });
    } catch (error: unknown) {
      next(error);
    }
  }

  // VERIFICAR DATOS PETICION INCIDENCIA POR ID
  getById(req: Request, res: Response, next: NextFunction): void {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        next(new HttpError(400, 'El ID debe ser un entero positivo'));
        return;
      }

      const incident = incidentService.getById(id);
      res.status(200).json({ data: incident });
    } catch (error: unknown) {
      next(error);
    }
  }

  // VERIFICAR DATOS PETICION INCCIDENCIA CREADA
  create(req: Request, res: Response, next: NextFunction): void {
    try {
      const input = req.body as CreateIncidentDTO;

      const incident = incidentService.create(input);
      res.status(201).json({ data: incident });
    } catch (error: unknown) {
      next(error);
    }
  }

  // VERIFICAR DATOS PETICION INCIDENCIA ACTUALIZADA
  update(req: Request, res: Response, next: NextFunction): void {
    try {
      const body: unknown = req.body;
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        next(new HttpError(400, 'El ID debe ser un entero positivo'));
        return;
      }

      if (!isRecord(body)) {
        next(new HttpError(400, 'El body debe ser un objeto JSON'));
        return;
      }

      const resolved = body.resolved;

      if (typeof resolved !== 'boolean') {
        next(
          new HttpError(
            400,
            'El campo resolved debe ser un booleano (true o false)'
          )
        );
        return;
      }

      const boolResolved = resolved.valueOf();

      const input: UpdateIncidentDTO = {
        id,
        resolved: boolResolved,
      };

      const incident = incidentService.update(input);
      res.status(200).json({ data: incident });
    } catch (error: unknown) {
      next(error);
    }
  }

  // VERIFICAR DATOS PETICION INCIDENCIA ELIMINADA
  delete(req: Request, res: Response, next: NextFunction): void {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        next(new HttpError(400, 'El ID debe ser un entero positivo'));
        return;
      }

      const incident = incidentService.delete(id);
      res.status(200).json({ data: incident });
    } catch (error: unknown) {
      next(error);
    }
  }
}

export const incidentController = new IncidentController();
