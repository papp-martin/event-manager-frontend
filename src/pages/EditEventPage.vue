<template>
  <div class="max-w-xl space-y-4">
    <header>
      <h2 class="text-lg font-semibold tracking-tight">Edit event</h2>
      <p class="text-xs text-slate-400">Update event details</p>
    </header>

    <div v-if="loading" class="text-center text-slate-400 py-8">
      Loading event...
    </div>

    <div v-else-if="error" class="bg-red-900/20 border border-red-800 rounded-md p-4 text-red-400 text-sm">
      {{ error }}
    </div>

    <div v-else-if="event">
      <form class="space-y-4" @submit.prevent="handleSubmit">
        <div class="space-y-1.5">
          <label class="block text-xs font-medium text-slate-300">Title (readonly)</label>
          <input
            :value="event.title"
            disabled
            class="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none text-slate-400"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block text-xs font-medium text-slate-300">Occurrence (readonly)</label>
          <input
            :value="formatDate(event.occurrence)"
            disabled
            class="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none text-slate-400"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block text-xs font-medium text-slate-300">Description</label>
          <textarea
            v-model="form.description"
            required
            rows="3"
            class="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
            placeholder="What should attendees expect?"
          />
        </div>

        <div class="flex justify-end gap-2 pt-1">
          <RouterLink
            :to="{ name: 'events' }"
            class="text-xs px-3 py-1.5 rounded-md border border-slate-700 text-slate-300 hover:bg-slate-900 transition-colors"
          >
            Cancel
          </RouterLink>
          <button
            type="submit"
            :disabled="submitLoading"
            class="inline-flex items-center rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-medium text-slate-950 hover:bg-emerald-400 transition-colors disabled:opacity-50"
          >
            {{ submitLoading ? 'Saving...' : 'Save changes' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue';
import { useRouter, useRoute, RouterLink } from 'vue-router';
import { useEventsStore } from '@/stores/events';
import type { EventItem } from '@/stores/events';

const router = useRouter();
const route = useRoute();
const eventsStore = useEventsStore();

const loading = ref(true);
const submitLoading = ref(false);
const error = ref<string | null>(null);
const event = ref<EventItem | null>(null);

const form = reactive({
  description: ''
});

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

const handleSubmit = async () => {
  if (!event.value) return;

  submitLoading.value = true;
  error.value = null;
  try {
    await eventsStore.updateEvent(event.value.id, {
      description: form.description
    });
    router.push({ name: 'events' });
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to update event';
  } finally {
    submitLoading.value = false;
  }
};

onMounted(() => {
  const eventId = parseInt(route.params.id as string);
  const foundEvent = eventsStore.events.find(e => e.id === eventId);

  if (foundEvent) {
    event.value = foundEvent;
    form.description = foundEvent.description;
    loading.value = false;
  } else {
    error.value = 'Event not found';
    loading.value = false;
  }
});
</script>
