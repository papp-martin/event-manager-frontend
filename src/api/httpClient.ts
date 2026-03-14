import axios, { type AxiosInstance } from 'axios';
import pinia from '@/stores';
import { useAuthStore } from '@/stores/auth';

const httpClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  timeout: 15000
});

httpClient.interceptors.request.use((config) => {
  const authStore = useAuthStore(pinia);

  if (authStore.token) {
    config.headers = config.headers ?? {};
    (config.headers as Record<string, string>).Authorization = `Bearer ${authStore.token}`;
  }

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Central place for error logging / toast integration
    return Promise.reject(error);
  }
);

export default httpClient;

