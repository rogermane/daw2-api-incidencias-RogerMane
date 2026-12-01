import { HttpError } from '../middlewares/http-error.js';
import { IIncident, CreateIncidentDto } from '../interfaces/incident.interface.js';
import {
  incidents,
  generateId,
  findById,
  findByTitle,
} from '../repositories/incident.repository.js';

export class IncidentService {
  static getAll(): IIncident[] {
    return incidents;
  }

  static getById(id: number): IIncident {
    const incident = findById(id);
    if (!incident) {
      throw new HttpError('Incidencia no encontrada.', 404);
    }
    return incident;
  }

  static create(data: CreateIncidentDto): IIncident {
    const trimmedTitle = data.title.trim();

    if (!trimmedTitle) {
      throw new HttpError('El título no puede estar vacío.', 400);
    }

    const existing = findByTitle(trimmedTitle);
    if (existing) {
      throw new HttpError('Ya existe una incidencia con ese título.', 409);
    }

    const newIncident: IIncident = {
      id: generateId(),
      title: trimmedTitle,
      priority: data.priority,
      resolved: false,
    };

    incidents.push(newIncident);
    return newIncident;
  }
}
