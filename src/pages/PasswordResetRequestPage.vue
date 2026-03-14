<template>
  <form class="space-y-4" @submit.prevent="handleSubmit">
    <div class="space-y-1.5">
      <label class="block text-xs font-medium text-slate-300">Email</label>
      <input
        v-model="email"
        type="email"
        required
        class="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
        placeholder="you@example.com"
      />
    </div>

    <p v-if="successMessage" class="text-xs text-emerald-400">
      {{ successMessage }}
    </p>
    <p v-if="errorMessage" class="text-xs text-red-400">
      {{ errorMessage }}
    </p>

    <button
      type="submit"
      class="w-full mt-2 inline-flex items-center justify-center rounded-md bg-sky-500 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors disabled:opacity-60"
      :disabled="isSubmitting"
    >
      {{ isSubmitting ? 'Sending...' : 'Send reset link' }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { authService } from '@/services/authService';

const email = ref<string>('');
const isSubmitting = ref(false);
const successMessage = ref<string | null>(null);
const errorMessage = ref<string | null>(null);

const handleSubmit = async () => {
  isSubmitting.value = true;
  successMessage.value = null;
  errorMessage.value = null;

  try {
    await authService.requestPasswordReset(email.value);
    successMessage.value = 'If this email exists, a reset link has been sent.';
  } catch (error) {
    errorMessage.value = 'Unable to send reset link. Please try again.';
    console.error(error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

