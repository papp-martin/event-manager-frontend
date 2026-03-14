<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-slate-900 border border-slate-800 rounded-lg p-6 max-w-sm w-full mx-4 shadow-lg">
        <h3 class="text-lg font-semibold text-slate-100 mb-4">{{ title }}</h3>
        <div class="flex gap-3 justify-end">
          <button
            @click="handleCancel"
            class="px-4 py-2 rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            @click="handleConfirm"
            class="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 text-sm font-medium transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean;
  title: string;
  onConfirm: () => void | Promise<void>;
  onCancel?: () => void;
}

const props = defineProps<Props>();

const handleConfirm = async () => {
  await props.onConfirm();
};

const handleCancel = () => {
  props.onCancel?.();
};
</script>
