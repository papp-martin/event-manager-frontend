<template>
  <div class="grid grid-cols-[260px_minmax(0,1fr)] gap-4 h-full max-h-[calc(100vh-5rem)]">
    <aside class="border border-slate-800 rounded-xl bg-slate-950/60 flex flex-col overflow-hidden">
      <div class="px-4 py-3 border-b border-slate-800">
        <h2 class="text-sm font-semibold tracking-tight">Agent chats</h2>
      </div>
      <div class="flex-1 overflow-y-auto text-sm divide-y divide-slate-800">
        <button
          v-if="loading"
          class="w-full px-4 py-3 text-center text-slate-400"
        >
          Loading chats...
        </button>
        <button
          v-for="chat in chats"
          :key="chat.id"
          type="button"
          class="w-full px-4 py-3 text-left hover:bg-slate-900/70 transition-colors"
          :class="chat.id === activeThreadId ? 'bg-slate-900/80' : ''"
          @click="activeThreadId = chat.id; loadChatMessages(chat.id)"
        >
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-slate-100">Chat #{{ chat.id }} {{ userRole === "AGENT" ? ` with ${chat.user?.email}` : "" }}</span>
          </div>
          <p class="mt-1 text-[11px] text-slate-400 line-clamp-2">
            {{ getLastMessage(chat) || 'No messages' }}
          </p>
        </button>
      </div>

      <form
        v-if="!isAgent"
        class="border-t border-slate-800 px-4 py-3 flex flex-col gap-2"
        @submit.prevent="createNewChat"
      >
        <textarea
          v-model="newChatMessage"
          :disabled="creatingChat"
          placeholder="Start a new chat..."
          class="flex-1 rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 disabled:opacity-50 resize-none"
          rows="3"
        />
        <button
          type="submit"
          :disabled="creatingChat || !newChatMessage.trim()"
          class="inline-flex items-center justify-center rounded-md bg-violet-500 px-3 py-2 text-xs font-medium text-slate-950 hover:bg-violet-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ creatingChat ? 'Creating...' : 'New Chat' }}
        </button>
      </form>
    </aside>

    <section class="border border-slate-800 rounded-xl bg-slate-950/60 flex flex-col overflow-hidden">
      <div class="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h3 class="text-sm font-semibold">
            {{ activeThreadId ? `Chat #${activeThreadId} ${userRole === "AGENT" ? `with ${senderEmail}` : ""}` : 'Select a conversation' }}
          </h3>
          <p class="text-[11px] text-slate-400">
            {{ activeThreadId ? `${messagesLoading ? 'Loading...' : messages.length} messages` : 'Choose a chat from the list on the left.' }}
          </p>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto px-4 py-3 text-sm space-y-3" v-if="activeThreadId">
        <div
          v-if="messagesLoading"
          class="flex items-center justify-center h-full text-slate-400"
        >
          Loading messages...
        </div>
        <div
          v-for="message in messages"
          v-else
          :key="message.id"
          class="flex"
          :class="(message.sender === userRole?.toLowerCase()) ? 'justify-end' : 'justify-start'"
        >
          <div
            class="max-w-sm px-3 py-2 rounded-lg text-xs"
            :class="
              (message.sender === userRole?.toLowerCase())
                ? 'bg-violet-500 text-slate-950 rounded-br-none'
                : 'bg-slate-900 text-slate-100 rounded-bl-none'
            "
          >
            <div class="font-medium mb-0.5">
              {{ (message.sender === userRole?.toLowerCase()) ? 'You' : (message.sender === 'agent' ? 'Agent' : 'User') }}
            </div>
            <p>{{ message.message }}</p>
          </div>
        </div>
      </div>

      <div v-else class="flex-1 flex items-center justify-center text-xs text-slate-500">
        No conversation selected.
      </div>

      <form
        v-if="activeThreadId"
        class="border-t border-slate-800 px-4 py-3 flex gap-2"
        @submit.prevent="sendMessage"
      >
        <input
          v-model="newMessage"
          :disabled="sendingMessage"
          placeholder="Send a message..."
          class="flex-1 rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 disabled:opacity-50"
        />
        <button
          type="submit"
          :disabled="sendingMessage || !newMessage.trim()"
          class="inline-flex items-center rounded-md bg-violet-500 px-3 py-2 text-xs font-medium text-slate-950 hover:bg-violet-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ sendingMessage ? 'Sending...' : 'Send' }}
        </button>
      </form>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { chatService, type Chat, type ChatMessage } from '@/services/chatService';

const authStore = useAuthStore();

// State
const chats = ref<Chat[]>([]);
const messages = ref<ChatMessage[]>([]);
const activeThreadId = ref<number | null>(null);
const loading = ref(true);
const messagesLoading = ref(false);
const sendingMessage = ref(false);
const newMessage = ref('');
const newChatMessage = ref('');
const creatingChat = ref(false);
const senderEmail = ref('');

// Computed
const isAgent = computed(() => authStore.role === 'AGENT');
const userRole = computed(() => authStore.role);

// Methods
const loadChats = async () => {
  try {
    loading.value = true;
    chats.value = await chatService.loadChats(isAgent.value);
    if (chats.value.length > 0) {
      activeThreadId.value = chats.value[0].id;
      await loadChatMessages(chats.value[0].id);
    }
  } catch (error) {
    console.error('Failed to load chats:', error);
  } finally {
    loading.value = false;
  }
};

const loadChatMessages = async (chatId: number) => {
  try {
    messagesLoading.value = true;
    const chat = await chatService.loadChatMessages(chatId);
    messages.value = chat.messages || [];
    senderEmail.value = chat.user?.email || '';
  } catch (error) {
    console.error('Failed to load messages:', error);
  } finally {
    messagesLoading.value = false;
  }
};

const sendMessage = async () => {
  if (!newMessage.value.trim() || !activeThreadId.value) return;

  try {
    sendingMessage.value = true;
    const message = await chatService.sendMessage(activeThreadId.value, newMessage.value, isAgent.value);
    messages.value.push(message);
    newMessage.value = '';
  } catch (error) {
    console.error('Failed to send message:', error);
  } finally {
    sendingMessage.value = false;
  }
};

const getLastMessage = (chat: Chat): string => {
  if (chat.messages && chat.messages.length > 0) {
    const lastMsg = chat.messages[chat.messages.length - 1];
    return lastMsg.message;
  }
  return '';
};

const createNewChat = async () => {
  if (!newChatMessage.value.trim()) return;

  try {
    creatingChat.value = true;
    const chat = await chatService.createNewChat(newChatMessage.value);
    chats.value.unshift(chat);
    activeThreadId.value = chat.id;
    messages.value = chat.messages || [];
    newChatMessage.value = '';
  } catch (error) {
    console.error('Failed to create new chat:', error);
  } finally {
    creatingChat.value = false;
  }
};

// Lifecycle
onMounted(() => {
  loadChats();
});
</script>

