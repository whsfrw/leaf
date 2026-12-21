import { storage } from './storage';
import type { User } from '../types';

export const authApi = {
  register: async (data: { name: string; email: string; phone: string; password: string }) => {
    await storage.delay();
    const users = storage.getUsers();
    if (users.find((u) => u.email === data.email)) {
      throw { response: { data: { error: { errors: { email: ['field email already exists'] } } } } };
    }
    if (data.name[0] !== data.name[0].toUpperCase()) {
      throw { response: { data: { error: { errors: { name: ['field name must start with uppercase letter'] } } } } };
    }
    if (!/^\+7 \d{3} \d{3}-\d{2}-\d{2}$/.test(data.phone)) {
      throw { response: { data: { error: { errors: { phone: ['field phone must match format +7 XXX XXX-XX-XX'] } } } } };
    }
    if (data.password.length < 3 || !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(data.password)) {
      throw { response: { data: { error: { errors: { password: ['field password must contain lowercase, uppercase and digit'] } } } } };
    }

    const newUser: User = {
      id: storage.nextId(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: 'client',
    };
    users.push(newUser);
    storage.setUsers(users);
    return { data: newUser };
  },

  login: async (data: { email: string; password: string }) => {
    await storage.delay();
    const users = storage.getUsers();
    const user = users.find((u) => u.email === data.email && u.password === data.password);
    if (!user) {
      throw { response: { data: { message: 'Login failed' } } };
    }
    const token = `mock-jwt-${user.id}-${Date.now()}`;
    localStorage.setItem('leaf_token', token);
    localStorage.setItem('leaf_user_id', String(user.id));
    return { data: { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token } };
  },

  logout: async () => {
    await storage.delay(100);
    localStorage.removeItem('leaf_token');
    localStorage.removeItem('leaf_user_id');
  },

  getCurrentUser: (): User | null => {
    const id = localStorage.getItem('leaf_user_id');
    if (!id) return null;
    return storage.getUsers().find((u) => u.id === Number(id)) || null;
  },
};