import { IIncident } from '../interfaces/incident.interface.js';

export const incidents: IIncident[] = [
  {
    id: 1,
    title: 'Proyector sin señal',
    priority: 'high',
    resolved: false,
  },
  {
    id: 2,
    title: 'Ratón sustituido',
    priority: 'low',
    resolved: true,
  },
];

let nextId: number = 3;

export function generateId(): number {
  return nextId++;
}
