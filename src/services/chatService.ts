import httpClient from '@/api/httpClient';

export type ChatSender = 'user' | 'agent';

export interface ChatMessage {
  id: number;
  sender: ChatSender;
  message: string;
  createdAt: string;
  chatId: number;
}

export interface Chat {
  id: number;
  createdAt: string;
  userId: number;
  messages?: ChatMessage[];
  user?: {
    id: number;
    email: string;
  };
}

export const chatService = {
  async loadChats(isAgent: boolean): Promise<Chat[]> {
    const endpoint = isAgent ? '/agent/chats' : '/chats';
    const response = await httpClient.get<Chat[]>(endpoint);
    return response.data;
  },

  async loadChatMessages(chatId: number): Promise<Chat> {
    const response = await httpClient.get<Chat>(`/chats/${chatId}`);
    return response.data;
  },

  async sendMessage(chatId: number, message: string, isAgent: boolean): Promise<ChatMessage> {
    const endpoint = isAgent 
      ? `/agent/chats/${chatId}/messages`
      : `/chats/${chatId}/messages`;
    
    const response = await httpClient.post<ChatMessage>(endpoint, { message });
    return response.data;
  },

  async createNewChat(message: string): Promise<Chat> {
    const response = await httpClient.post<Chat>('/chats', { message });
    return response.data;
  }
};
