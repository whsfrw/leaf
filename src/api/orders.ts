import { storage } from './storage';
import type { Order } from '../types';

export const ordersApi = {
  list: async () => {
    await storage.delay();
    const userId = Number(localStorage.getItem('leaf_user_id'));
    const user = storage.getUsers().find((u) => u.id === userId);
    let orders = storage.getOrders();
    if (user?.role === 'client') orders = orders.filter((o) => o.userId === userId);
    if (user?.role === 'courier') orders = orders.filter((o) => o.courierId === userId);
    // admin — все
    return { data: { data: orders } };
  },

  create: async (payload: { delivery_address: string; comment?: string; items: { product_id: number; quantity: number }[] }) => {
    await storage.delay();
    const userId = Number(localStorage.getItem('leaf_user_id'));
    const products = storage.getProducts();
    const items = payload.items.map((it, idx) => {
      const p = products.find((x) => x.id === it.product_id);
      if (!p) throw new Error('Product not found');
      return {
        id: storage.nextId(),
        productId: p.id,
        title: p.title,
        price: p.price,
        quantity: it.quantity,
        lineTotal: p.price * it.quantity,
      };
    });
    const total = items.reduce((s, i) => s + i.lineTotal, 0);
    const order: Order = {
      id: storage.nextId(),
      userId,
      courierId: null,
      status: 'new',
      deliveryAddress: payload.delivery_address,
      comment: payload.comment || null,
      total,
      cancelReason: null,
      createdAt: new Date().toISOString(),
      items,
    };
    const orders = storage.getOrders();
    orders.push(order);
    storage.setOrders(orders);
    return { data: { data: order } };
  },

  cancel: async (id: number, reason?: string) => {
    await storage.delay();
    const orders = storage.getOrders();
    const idx = orders.findIndex((o) => o.id === id);
    if (idx === -1) throw { response: { status: 404 } };
    orders[idx] = { ...orders[idx], status: 'cancelled', cancelReason: reason || null };
    storage.setOrders(orders);
    return { data: { data: orders[idx] } };
  },

  updateStatusCourier: async (id: number, status: string) => {
    await storage.delay();
    const orders = storage.getOrders();
    const idx = orders.findIndex((o) => o.id === id);
    if (idx === -1) throw { response: { status: 404 } };
    orders[idx] = { ...orders[idx], status: status as any };
    storage.setOrders(orders);
    return { data: { data: orders[idx] } };
  },
};

export const adminApi = {
  dashboard: async () => {
    await storage.delay();
    const orders = storage.getOrders();
    return {
      data: {
        data: {
          new: orders.filter((o) => o.status === 'new').length,
          in_progress: orders.filter((o) => ['cooking', 'assigned', 'in_progress'].includes(o.status)).length,
          delivered: orders.filter((o) => o.status === 'delivered').length,
          cancelled: orders.filter((o) => o.status === 'cancelled').length,
        },
      },
    };
  },

  couriers: async () => {
    await storage.delay();
    const couriers = storage.getUsers().filter((u) => u.role === 'courier');
    return { data: { data: couriers.map((c) => ({ id: c.id, name: c.name, email: c.email })) } };
  },

  assignCourier: async (orderId: number, courierId: number) => {
    await storage.delay();
    const orders = storage.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw { response: { status: 404 } };
    orders[idx] = { ...orders[idx], courierId, status: 'assigned' };
    storage.setOrders(orders);
    return { data: { data: orders[idx] } };
  },

  updateOrderStatus: async (orderId: number, status: string) => {
    await storage.delay();
    const orders = storage.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw { response: { status: 404 } };
    orders[idx] = { ...orders[idx], status: status as any };
    storage.setOrders(orders);
    return { data: { data: orders[idx] } };
  },
};