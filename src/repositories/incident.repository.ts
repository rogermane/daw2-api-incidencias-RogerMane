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

export function findById(id: number): IIncident | null {
  return incidents.find((incident) => incident.id === id) ?? null;
}

export function findByTitle(title: string): IIncident | null {
  const normalized = title.trim().toLowerCase();
  return (
    incidents.find(
      (incident) => incident.title.trim().toLowerCase() === normalized
    ) ?? null
  );
}
