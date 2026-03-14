<template>
  <form class="space-y-4" @submit.prevent="handleSubmit">
    <div class="space-y-1.5">
      <label class="block text-xs font-medium text-slate-300">New password</label>
      <input
        v-model="password"
        type="password"
        required
        class="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
        placeholder="Enter a new password"
      />
    </div>

    <div class="space-y-1.5">
      <label class="block text-xs font-medium text-slate-300">Confirm password</label>
      <input
        v-model="confirmPassword"
        type="password"
        required
        :class="[
          'w-full rounded-md bg-slate-900 border px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500',
          passwordsMatch || !confirmPassword
            ? 'border-slate-700 focus:border-sky-500'
            : 'border-red-500 focus:border-red-500'
        ]"
        placeholder="Confirm your password"
      />
      <p v-if="!passwordsMatch && confirmPassword" class="text-xs text-red-400">
        Passwords do not match
      </p>
    </div>

    <p v-if="!token" class="text-xs text-red-400">
      Reset token is missing. Please use the link from your email.
    </p>

    <p v-if="successMessage" class="text-xs text-emerald-400">
      {{ successMessage }}
    </p>
    <p v-if="errorMessage" class="text-xs text-red-400">
      {{ errorMessage }}
    </p>

    <button
      type="submit"
      class="w-full mt-2 inline-flex items-center justify-center rounded-md bg-sky-500 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors disabled:opacity-60"
      :disabled="isSubmitting || !token || !passwordsMatch"
    >
      {{ isSubmitting ? 'Updating...' : 'Reset password' }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { authService } from '@/services/authService';

const route = useRoute();
const router = useRouter();

const password = ref<string>('');
const confirmPassword = ref<string>('');
const isSubmitting = ref(false);
const successMessage = ref<string | null>(null);
const errorMessage = ref<string | null>(null);

const token = computed(() => {
  const raw = route.query.token;
  return typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : '';
});

const passwordsMatch = computed(() => {
  return password.value === confirmPassword.value && password.value.length > 0;
});

const handleSubmit = async () => {
  if (!token.value || !passwordsMatch.value) return;

  isSubmitting.value = true;
  successMessage.value = null;
  errorMessage.value = null;

  try {
    await authService.resetPassword(token.value, password.value);
    successMessage.value = 'Your password has been updated. Redirecting to login...';
    setTimeout(() => {
      router.push({ name: 'login' });
    }, 1500);
  } catch (error) {
    errorMessage.value = 'Unable to reset password. The link may have expired.';
    console.error(error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

