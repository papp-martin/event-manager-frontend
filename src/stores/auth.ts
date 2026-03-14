import { defineStore } from 'pinia';

const TOKEN_KEY = 'auth_token';
const USER_EMAIL_KEY = 'user_email';
const USER_ROLE_KEY = 'user_role';

export interface AuthState {
  token: string | null;
  userEmail: string | null;
  role: 'USER' | 'AGENT' | null;
}

export const useAuthStore = defineStore<
  'auth',
  AuthState,
  {
    isAuthenticated: (state: AuthState) => boolean;
  },
  {
    login: (token: string, email?: string, role?: 'USER' | 'AGENT') => void;
    logout: () => void;
  }
>('auth', {
  state: (): AuthState => ({
    token: typeof localStorage !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null,
    userEmail: typeof localStorage !== 'undefined' ? localStorage.getItem(USER_EMAIL_KEY) : null,
    role: typeof localStorage !== 'undefined' ? (localStorage.getItem(USER_ROLE_KEY) as 'USER' | 'AGENT' | null) : null
  }),
  getters: {
    isAuthenticated: (state) => !!state.token
  },
  actions: {
    login(token: string, email?: string, role: 'USER' | 'AGENT' = 'USER') {
      this.token = token;
      this.role = role;
      if (email) {
        this.userEmail = email;
      }
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_EMAIL_KEY, email || '');
      localStorage.setItem(USER_ROLE_KEY, role);
    },
    logout() {
      this.token = null;
      this.userEmail = null;
      this.role = null;
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_EMAIL_KEY);
      localStorage.removeItem(USER_ROLE_KEY);
    }
  }
});

