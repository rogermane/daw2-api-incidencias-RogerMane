import { string } from 'joi';
import { IIncident, CreateIncidentDto } from '../interfaces/incident.interface.js';
import { incidents, generateId } from '../repositories/incident.repository.js';

export class IncidentService {
  static getAll(): IIncident[] {
    return incidents;
  }

  static getById(id: number): IIncident | undefined {
    return incidents.find((incident) => incident.id === id);
  }

  static create(data: Pick<IIncident, 'title' | 'priority'>): IIncident {
    const trimmedTitle = data.title ? data.title.trim() : '';

    if (!trimmedTitle) {
      throw new Error('El título no puede estar vacío.');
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
