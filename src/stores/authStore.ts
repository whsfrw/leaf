import { create } from 'zustand';
import { authApi } from '../api/auth';
import type { User } from '../types';

type AuthState = {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; phone: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  init: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('leaf_token'),

  init: () => {
    const user = authApi.getCurrentUser();
    set({ user });
  },

  login: async (email, password) => {
    const { data } = await authApi.login({ email, password });
    localStorage.setItem('leaf_token', data.token);
    set({ token: data.token, user: data.user as User });
  },

  register: async (payload) => {
    await authApi.register(payload);
  },

  logout: async () => {
    await authApi.logout();
    set({ token: null, user: null });
  },
}));