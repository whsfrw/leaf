import type { Order } from '../types';

export const initialOrders: Order[] = [
  {
    id: 1,
    userId: 4,
    courierId: 2,
    status: 'assigned',
    deliveryAddress: 'г. Москва, ул. Ленина, д. 1',
    comment: 'Домофон 12',
    total: 830,
    cancelReason: null,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    items: [
      { id: 1, productId: 1, title: 'Боул с киноа и авокадо', price: 450, quantity: 1, lineTotal: 450 },
      { id: 2, productId: 2, title: 'Фалафель-ролл', price: 380, quantity: 1, lineTotal: 380 },
    ],
  },
  {
    id: 2,
    userId: 4,
    courierId: null,
    status: 'new',
    deliveryAddress: 'г. Москва, ул. Пушкина, д. 10',
    comment: null,
    total: 1030,
    cancelReason: null,
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    items: [
      { id: 3, productId: 3, title: 'Паста с овощами гриль', price: 520, quantity: 1, lineTotal: 520 },
      { id: 4, productId: 7, title: 'Пицца Маргарита', price: 550, quantity: 1, lineTotal: 550 },
    ],
  },
  {
    id: 3,
    userId: 4,
    courierId: 3,
    status: 'delivered',
    deliveryAddress: 'г. Москва, ул. Гагарина, д. 5',
    comment: 'Не звонить',
    total: 450,
    cancelReason: null,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    items: [
      { id: 5, productId: 1, title: 'Боул с киноа и авокадо', price: 450, quantity: 1, lineTotal: 450 },
    ],
  },
];