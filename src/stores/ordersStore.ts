import { create } from 'zustand';
import type { Order, OrderItem } from '../types';
import { initialOrders } from '../mocks/orders';

type OrdersState = {
  orders: Order[];
  createOrder: (userId: number, items: OrderItem[], deliveryAddress: string, comment: string | null) => Order;
  updateOrderStatus: (id: number, status: Order['status']) => void;
  assignCourier: (orderId: number, courierId: number) => void;
  cancelOrder: (id: number, reason: string) => void;
  getOrdersByUser: (userId: number) => Order[];
  getOrdersByCourier: (courierId: number) => Order[];
};

const loadOrders = (): Order[] => {
  const stored = localStorage.getItem('leaf-orders');
  return stored ? JSON.parse(stored) : initialOrders;
};

const saveOrders = (orders: Order[]) => {
  localStorage.setItem('leaf-orders', JSON.stringify(orders));
};

export const useOrdersStore = create<OrdersState>((set, get) => ({
  orders: loadOrders(),

  createOrder: (userId, items, deliveryAddress, comment) => {
    const orders = get().orders;
    const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const newOrder: Order = {
      id: Math.max(...orders.map((o) => o.id), 0) + 1,
      userId,
      courierId: null,
      status: 'new',
      deliveryAddress,
      comment,
      total,
      cancelReason: null,
      createdAt: new Date().toISOString(),
      items,
    };
    const updated = [...orders, newOrder];
    saveOrders(updated);
    set({ orders: updated });
    return newOrder;
  },

  updateOrderStatus: (id, status) => {
    const orders = get().orders.map((o) =>
      o.id === id ? { ...o, status } : o
    );
    saveOrders(orders);
    set({ orders });
  },

  assignCourier: (orderId, courierId) => {
    const orders = get().orders.map((o) =>
      o.id === orderId ? { ...o, courierId, status: 'assigned' as const } : o
    );
    saveOrders(orders);
    set({ orders });
  },

  cancelOrder: (id, reason) => {
    const orders = get().orders.map((o) =>
      o.id === id ? { ...o, status: 'cancelled' as const, cancelReason: reason } : o
    );
    saveOrders(orders);
    set({ orders });
  },

  getOrdersByUser: (userId) => {
    return get().orders.filter((o) => o.userId === userId);
  },

  getOrdersByCourier: (courierId) => {
    return get().orders.filter((o) => o.courierId === courierId);
  },
}));