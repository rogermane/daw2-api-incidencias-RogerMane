import { Request, Response } from 'express';
import { IncidentService } from '../services/incident.service.js';

export class IncidentController {
  // GET /incidents
  static getIncidents(req: Request, res: Response): void {
    const incidents = IncidentService.getAll();
    res.status(200).json({ data: incidents });
  }

  // GET /incidents/:id
  static getIncidentById(req: Request, res: Response): void {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ error: 'El ID proporcionado no es válido.' });
      return;
    }

    const incident = IncidentService.getById(id);

    if (!incident) {
      res.status(404).json({ error: 'Incidencia no encontrada.' });
      return;
    }

    res.status(200).json({ data: incident });
  }

}
