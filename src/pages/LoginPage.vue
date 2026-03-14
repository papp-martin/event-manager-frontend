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
    <div class="space-y-1.5">
      <label class="block text-xs font-medium text-slate-300">Password</label>
      <input
        v-model="password"
        type="password"
        required
        class="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
        placeholder="••••••••"
      />
    </div>

    <p v-if="errorMessage" class="text-xs text-red-400">
      {{ errorMessage }}
    </p>

    <button
      type="submit"
      class="w-full mt-2 inline-flex items-center justify-center rounded-md bg-sky-500 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors disabled:opacity-60"
      :disabled="isSubmitting"
    >
      {{ isSubmitting ? 'Signing in...' : 'Continue' }}
    </button>

    <div class="flex justify-end pt-1">
      <button
        type="button"
        class="text-[11px] text-sky-400 hover:text-sky-300 hover:underline"
        @click="goToPasswordResetRequest"
      >
        Forgot password?
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const email = ref<string>('');
const password = ref<string>('');
const isSubmitting = ref(false);
const errorMessage = ref<string | null>(null);

const handleSubmit = async () => {
  isSubmitting.value = true;
  errorMessage.value = null;

  try {
    const data = await authService.login(email.value, password.value);
    authStore.login(data.token, data.user.email ?? email.value, data.user.role ?? 'USER');
    router.push({ name: 'events' });
  } catch (error) {
    errorMessage.value = 'Invalid email or password.';
    console.error(error);
  } finally {
    isSubmitting.value = false;
  }
};

const goToPasswordResetRequest = () => {
  router.push({ name: 'password-reset-request' });
};
</script>

