import { create } from 'zustand';
import type { Product } from '../types';
import { initialProducts } from '../mocks/products';

type ProductsState = {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, data: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
};

const loadProducts = (): Product[] => {
  const stored = localStorage.getItem('leaf-products');
  return stored ? JSON.parse(stored) : initialProducts;
};

const saveProducts = (products: Product[]) => {
  localStorage.setItem('leaf-products', JSON.stringify(products));
};

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: loadProducts(),

  addProduct: (product) => {
    const products = get().products;
    const newProduct: Product = {
      ...product,
      id: Math.max(...products.map((p) => p.id), 0) + 1,
    };
    const updated = [...products, newProduct];
    saveProducts(updated);
    set({ products: updated });
  },

  updateProduct: (id, data) => {
    const products = get().products.map((p) =>
      p.id === id ? { ...p, ...data } : p
    );
    saveProducts(products);
    set({ products });
  },

  deleteProduct: (id) => {
    const products = get().products.filter((p) => p.id !== id);
    saveProducts(products);
    set({ products });
  },
}));