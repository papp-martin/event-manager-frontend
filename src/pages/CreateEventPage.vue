<template>
  <div class="max-w-xl space-y-4">
    <header>
      <h2 class="text-lg font-semibold tracking-tight">Create event</h2>
      <p class="text-xs text-slate-400">Define basic details for a new event</p>
    </header>

    <div v-if="error" class="bg-red-900/20 border border-red-800 rounded-md p-4 text-red-400 text-sm">
      {{ error }}
    </div>

    <form class="space-y-4" @submit.prevent="handleSubmit">
      <div class="space-y-1.5">
        <label class="block text-xs font-medium text-slate-300">Title</label>
        <input
          v-model="form.title"
          required
          class="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
          placeholder="Product launch, meetup..."
        />
      </div>

      <div class="space-y-1.5">
        <label class="block text-xs font-medium text-slate-300">Occurrence</label>
        <input
          v-model="form.occurrence"
          type="datetime-local"
          required
          class="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
        />
      </div>

      <div class="space-y-1.5">
        <label class="block text-xs font-medium text-slate-300">Description</label>
        <textarea
          v-model="form.description"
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
          :disabled="loading"
          class="inline-flex items-center rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-medium text-slate-950 hover:bg-emerald-400 transition-colors disabled:opacity-50"
        >
          {{ loading ? 'Saving...' : 'Save event' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useEventsStore } from '@/stores/events';
import type { EventItem } from '@/stores/events';

const router = useRouter();
const eventsStore = useEventsStore();

const loading = ref(false);
const error = ref<string | null>(null);

type CreateEventPayload = Omit<EventItem, 'id'>;

const form = reactive<CreateEventPayload>({
  title: '',
  occurrence: '',
  description: ''
});

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;
  try {
    await eventsStore.createEvent({ ...form });
    router.push({ name: 'events' });
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to create event';
  } finally {
    loading.value = false;
  }
};
</script>

