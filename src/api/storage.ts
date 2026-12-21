import { initialProducts } from '../mocks/products';
import { initialUsers } from '../mocks/users';
import { initialOrders } from '../mocks/orders';
import type { Product, User, Order } from '../types';

const KEYS = {
  products: 'leaf_products',
  users: 'leaf_users',
  orders: 'leaf_orders',
  nextId: 'leaf_next_id',
};

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

function init<T>(key: string, initial: T[]): T[] {
  const raw = localStorage.getItem(key);
  if (raw) return JSON.parse(raw);
  localStorage.setItem(key, JSON.stringify(initial));
  return initial;
}

export const storage = {
  getProducts: (): Product[] => init(KEYS.products, initialProducts),
  setProducts: (p: Product[]) => localStorage.setItem(KEYS.products, JSON.stringify(p)),

  getUsers: (): User[] => init(KEYS.users, initialUsers),
  setUsers: (u: User[]) => localStorage.setItem(KEYS.users, JSON.stringify(u)),

  getOrders: (): Order[] => init(KEYS.orders, initialOrders),
  setOrders: (o: Order[]) => localStorage.setItem(KEYS.orders, JSON.stringify(o)),

  nextId: (): number => {
    const raw = localStorage.getItem(KEYS.nextId);
    const id = raw ? Number(raw) : 100;
    localStorage.setItem(KEYS.nextId, String(id + 1));
    return id;
  },

  reset: () => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  },

  delay,
};