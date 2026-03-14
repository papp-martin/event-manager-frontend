<template>
  <div class="space-y-4">
    <header class="flex items-center justify-between">
      <div>
        <h2 class="text-lg font-semibold tracking-tight">Events</h2>
        <p class="text-xs text-slate-400">Overview of upcoming and past events</p>
      </div>
      <RouterLink
        :to="{ name: 'create-event' }"
        class="inline-flex items-center rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-medium text-slate-950 hover:bg-emerald-400 transition-colors"
      >
        Create event
      </RouterLink>
    </header>

    <div v-if="eventsStore.loading" class="text-center text-slate-400 py-8">
      Loading events...
    </div>

    <div v-else-if="eventsStore.error" class="bg-red-900/20 border border-red-800 rounded-md p-4 text-red-400 text-sm">
      {{ eventsStore.error }}
    </div>

    <div v-else-if="events.length === 0" class="text-center text-slate-400 py-8">
      No events yet. Create one to get started!
    </div>

    <div v-else class="space-y-3">
      <div
        v-for="event in events"
        :key="event.id"
        class="border border-slate-800 rounded-lg bg-slate-950/60 p-4 hover:bg-slate-900/60 transition-colors"
      >
        <div class="flex justify-between items-start gap-4">
          <div class="flex-1">
            <h3 class="font-semibold text-sm mb-1">{{ event.title }}</h3>
            <p class="text-xs text-slate-400 mb-2">{{ formatDate(event.occurrence) }}</p>
            <p class="text-sm text-slate-300">{{ event.description }}</p>
          </div>
          <div class="flex gap-2 flex-shrink-0">
            <RouterLink
              :to="{ name: 'edit-event', params: { id: event.id } }"
              class="px-2.5 py-1.5 rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-medium transition-colors"
            >
              Edit
            </RouterLink>
            <button
              @click="handleDelete(event.id)"
              :disabled="eventsStore.loading"
              class="px-2.5 py-1.5 rounded-md border border-red-800 text-red-400 hover:bg-red-900/30 text-xs font-medium transition-colors disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <ConfirmationModal
    :isOpen="showDeleteConfirm"
    title="Delete this event?"
    :onConfirm="confirmDelete"
    :onCancel="cancelDelete"
  />
</template>

<script setup lang="ts">
import { onMounted, computed, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useEventsStore } from '@/stores/events';
import type { EventItem } from '@/stores/events';
import ConfirmationModal from '@/components/ConfirmationModal.vue';

const router = useRouter();
const eventsStore = useEventsStore();

const events = computed<EventItem[]>(() => eventsStore.events);
const showDeleteConfirm = ref(false);
const eventToDelete = ref<number | null>(null);

const formatDate = (occurrence: string): string => {
  const date = new Date(occurrence);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const handleDelete = (id: number) => {
  eventToDelete.value = id;
  showDeleteConfirm.value = true;
};

const confirmDelete = async () => {
  if (eventToDelete.value !== null) {
    try {
      await eventsStore.deleteEvent(eventToDelete.value);
      showDeleteConfirm.value = false;
      eventToDelete.value = null;
    } catch (error) {
      console.error('Failed to delete event:', error);
    }
  }
};

const cancelDelete = () => {
  showDeleteConfirm.value = false;
  eventToDelete.value = null;
};

onMounted(() => {
  eventsStore.fetchEvents();
});
</script>

