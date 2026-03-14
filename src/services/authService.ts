import httpClient from '@/api/httpClient';

export interface User {
  id: number;
  email: string;
  role: 'USER' | 'AGENT';
}

export interface LoginResponse {
  token: string;
  email?: string;
  user: User;
}

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    const { data } = await httpClient.post<LoginResponse>('/auth/login', {
      email,
      password
    });
    return data;
  },

  async requestPasswordReset(email: string): Promise<void> {
    await httpClient.post('/auth/password-reset-request', {
      email
    });
  },

  async resetPassword(token: string, password: string): Promise<void> {
    await httpClient.post('/auth/reset-password', {
      token,
      password
    });
  }
};
