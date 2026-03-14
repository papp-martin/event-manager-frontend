import { eventService } from '@/services/eventService';
import { defineStore } from 'pinia';

export interface EventItem {
  id: number;
  title: string;
  occurrence: string;
  description: string;
}

export interface EventsState {
  events: EventItem[];
  loading: boolean;
  error: string | null;
}

export const useEventsStore = defineStore('events', {
  state: (): EventsState => ({
    events: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchEvents() {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await eventService.fetchEvents();
        this.events = data || [];
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch events';
        this.events = [];
      } finally {
        this.loading = false;
      }
    },

    async createEvent(payload: Omit<EventItem, 'id'>) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await eventService.createEvent(payload);
        this.events.unshift(data);
        return data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to create event';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateEvent(id: number, payload: Partial<Omit<EventItem, 'id'>>) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await eventService.updateEvent(id, payload);
        const index = this.events.findIndex(e => e.id === id);
        if (index !== -1) {
          this.events[index] = data;
        }
        return data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update event';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteEvent(id: number) {
      this.loading = true;
      this.error = null;
      try {
        await eventService.deleteEvent(id);
        const index = this.events.findIndex(e => e.id === id);
        if (index !== -1) {
          this.events.splice(index, 1);
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to delete event';
        throw error;
      } finally {
        this.loading = false;
      }
    }
  }
});

