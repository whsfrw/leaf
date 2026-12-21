import { useCartStore } from '../stores/cartStore';
import type { Product } from '../types';
import Button from './ui/Button';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  return (
    <div className="card flex flex-col">
      <div className="relative h-48 bg-leaf-green-light overflow-hidden">
        <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.title}</h3>
        <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-leaf-green-deeper">{product.price} ₽</span>
          <Button onClick={() => addItem({ id: product.id, name: product.title, price: product.price, imageUrl: product.image_url })}>
            В корзину
          </Button>
        </div>
      </div>
    </div>
  );
}