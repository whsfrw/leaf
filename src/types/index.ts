export type Role = 'client' | 'courier' | 'admin';

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  image_url: string;
  is_active: boolean;
};

export type OrderItem = {
  id: number;
  productId: number;
  title: string;
  price: number;
  quantity: number;
  lineTotal: number;
};

export type Order = {
  id: number;
  userId: number;
  courierId: number | null;
  status: 'new' | 'cooking' | 'assigned' | 'in_progress' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  comment: string | null;
  total: number;
  cancelReason: string | null;
  createdAt: string;
  items: OrderItem[];
};

export type CartItem = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};