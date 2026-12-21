export type Priority = 'low' | 'high';

export interface IIncident {
  id: number;
  title: string;
  priority: Priority;
  resolved: boolean;
}

export type CreateIncidentDto = Pick<IIncident, 'title' | 'priority'>;
