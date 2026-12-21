import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Role } from '../types';
import { initialUsers } from '../mocks/users';

type AuthState = {
  users: User[];
  currentUser: User | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  register: (data: { name: string; email: string; phone: string; password: string }) => { success: boolean; error?: string };
  logout: () => void;
};

const loadUsers = (): User[] => {
  const stored = localStorage.getItem('leaf-users');
  return stored ? JSON.parse(stored) : initialUsers;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: loadUsers(),
      currentUser: null,

      login: (email, password) => {
        const user = get().users.find((u) => u.email === email && u.password === password);
        if (!user) {
          return { success: false, error: 'Неверный e-mail или пароль' };
        }
        set({ currentUser: user });
        return { success: true };
      },

      register: (data) => {
        const users = get().users;
        if (users.find((u) => u.email === data.email)) {
          return { success: false, error: 'Пользователь с таким e-mail уже существует' };
        }

        const newUser: User = {
          id: Math.max(...users.map((u) => u.id), 0) + 1,
          name: data.name,
          email: data.email,
          phone: data.phone,
          password: data.password,
          role: 'client',
        };

        const updatedUsers = [...users, newUser];
        localStorage.setItem('leaf-users', JSON.stringify(updatedUsers));
        set({ users: updatedUsers });
        return { success: true };
      },

      logout: () => {
        set({ currentUser: null });
      },
    }),
    {
      name: 'leaf-auth',
      partialize: (state) => ({ currentUser: state.currentUser }),
    }
  )
);