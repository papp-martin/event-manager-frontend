<template>
  <div class="min-h-screen flex bg-slate-950 text-slate-100">
    <aside class="w-64 border-r border-slate-800 bg-slate-900/60 backdrop-blur">
      <div class="px-6 py-4 border-b border-slate-800">
        <h1 class="text-lg font-semibold tracking-tight">Event Manager</h1>
        <p class="text-xs text-slate-400 mt-1">Control center</p>
      </div>
      <nav class="px-3 py-4 space-y-1 text-sm">
        <RouterLink
          to="/events"
          class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800/80 transition-colors"
          active-class="bg-slate-800 text-sky-400"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-sky-400" />
          <span>Events</span>
        </RouterLink>
        <RouterLink
          to="/events/create"
          class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800/80 transition-colors"
          active-class="bg-slate-800 text-sky-400"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Create event</span>
        </RouterLink>
        <RouterLink
          to="/help-desk"
          class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800/80 transition-colors"
          active-class="bg-slate-800 text-sky-400"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>Help Desk</span>
        </RouterLink>
      </nav>
    </aside>

    <main class="flex-1 flex flex-col">
      <header class="h-14 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/80 backdrop-blur">
        <div class="text-sm font-medium text-slate-300">
          <RouterView name="title" />
        </div>
        <button
          type="button"
          class="text-xs px-3 py-1.5 border border-slate-700 rounded-full text-slate-300 hover:bg-slate-800 transition-colors"
          @click="handleLogout"
        >
          Logout
        </button>
      </header>

      <section class="flex-1 px-6 py-4 overflow-y-auto">
        <RouterView />
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = () => {
  authStore.logout();
  router.push({ name: 'login' });
};
</script>

