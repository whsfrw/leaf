import { storage } from './storage';
import type { Product } from '../types';

export const productsApi = {
  list: async (params?: { q?: string; page?: number; limit?: number; is_active?: boolean }) => {
    await storage.delay();
    let items = storage.getProducts();
    if (params?.q) {
      const q = params.q.toLowerCase();
      items = items.filter((p) => p.title.toLowerCase().includes(q));
    }
    if (params?.is_active !== undefined) {
      items = items.filter((p) => p.is_active === params.is_active);
    } else {
      items = items.filter((p) => p.is_active);
    }
    const page = params?.page || 1;
    const limit = params?.limit || items.length;
    const start = (page - 1) * limit;
    const data = items.slice(start, start + limit);
    return { data: { data, meta: { page, limit, total: items.length } } };
  },

  getById: async (id: number) => {
    await storage.delay();
    const p = storage.getProducts().find((x) => x.id === id);
    if (!p) throw { response: { status: 404 } };
    return { data: { data: p } };
  },

  create: async (data: Partial<Product> & { is_active: boolean }) => {
    await storage.delay();
    const products = storage.getProducts();
    const newP: Product = {
      id: storage.nextId(),
      title: data.title || '',
      description: data.description || '',
      price: data.price || 0,
      image_url: data.image_url || '',
      is_active: data.is_active,
    };
    products.push(newP);
    storage.setProducts(products);
    return { data: { data: newP } };
  },

  update: async (id: number, data: Partial<Product>) => {
    await storage.delay();
    const products = storage.getProducts();
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) throw { response: { status: 404 } };
    products[idx] = { ...products[idx], ...data };
    storage.setProducts(products);
    return { data: { data: products[idx] } };
  },

  remove: async (id: number) => {
    await storage.delay();
    const products = storage.getProducts().filter((p) => p.id !== id);
    storage.setProducts(products);
    return { data: null };
  },
};