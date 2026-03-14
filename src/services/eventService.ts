import httpClient from '@/api/httpClient';
import type { EventItem } from '@/stores/events';

export const eventService = {
  fetchEvents: () => httpClient.get<EventItem[]>('/events'),

  createEvent: (payload: Omit<EventItem, 'id'>) =>
    httpClient.post<EventItem>('/events', payload),

  updateEvent: (id: number, payload: Partial<Omit<EventItem, 'id'>>) =>
    httpClient.patch<EventItem>(`/events/${id}`, payload),

  deleteEvent: (id: number) => httpClient.delete(`/events/${id}`)
}

