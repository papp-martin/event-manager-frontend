<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 px-4">
    <div class="max-w-md w-full space-y-6">
      <div class="text-center">
        <h1 class="text-2xl font-semibold tracking-tight">Event Manager</h1>
        <p class="text-sm text-slate-400 mt-1">Sign in to your workspace</p>
      </div>
      <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-6 shadow-xl shadow-slate-950/60">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>

