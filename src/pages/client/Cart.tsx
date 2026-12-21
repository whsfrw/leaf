import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../../stores/cartStore';
import { ordersApi } from '../../api/orders';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import EmptyState from '../../components/ui/EmptyState';
import Modal from '../../components/ui/Modal';
import StatusBadge from '../../components/ui/StatusBadge';

export default function Cart() {
  const { items, updateQuantity, removeItem, clear, total } = useCartStore();
  const [address, setAddress] = useState('');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState<any>(null);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!address.trim()) { setError('Укажите адрес доставки'); return; }
    setLoading(true); setError('');
    try {
      const { data } = await ordersApi.create({
        delivery_address: address,
        comment: comment || undefined,
        items: items.map((i) => ({ product_id: i.id, quantity: i.quantity })),
      });
      setSuccessOrder(data.data);
      clear();
      setConfirmOpen(false);
    } catch (err: any) {
      setError(err?.message || 'Ошибка оформления заказа');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !successOrder) {
    return (
      <div className="container mx-auto px-4 py-12">
        <EmptyState title="Корзина пуста" description="Добавьте блюда из каталога"
          action={<Link to="/"><Button>Перейти в каталог</Button></Link>} />
      </div>
    );
  }

  if (successOrder) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Заказ оформлен!</h2>
          <p className="text-gray-600 mb-6">Номер заказа: <span className="font-bold">#{successOrder.id}</span></p>
          <div className="bg-leaf-green-light rounded-lg p-4 mb-6 inline-block">
            <span className="text-sm text-gray-700">Статус: </span><StatusBadge status={successOrder.status} />
          </div>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => navigate('/orders')}>Мои заказы</Button>
            <Button variant="outline" onClick={() => { setSuccessOrder(null); navigate('/'); }}>В каталог</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Корзина</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4">
              <img src={item.imageUrl} alt={item.name} className="w-20 h-20 rounded-lg object-cover bg-leaf-green-light" />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-leaf-green-deeper font-bold">{item.price} ₽</p>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded bg-leaf-green-light hover:bg-leaf-green text-gray-900">−</button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded bg-leaf-green-light hover:bg-leaf-green text-gray-900">+</button>
                  <button onClick={() => removeItem(item.id)} className="ml-auto text-red-500 hover:text-red-700 text-sm">Удалить</button>
                </div>
              </div>
              <div className="text-right font-bold text-gray-900">{item.price * item.quantity} ₽</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-6 h-fit sticky top-24">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Оформление</h2>
          <Input label="Адрес доставки" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="г. Москва, ул. Ленина, д. 1" />
          <div className="mb-4">
            <label className="label">Комментарий</label>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} className="input min-h-[80px]" placeholder="Домофон, пожелания..." />
          </div>
          <div className="border-t border-gray-100 pt-4 mb-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Итого:</span>
              <span className="text-leaf-green-deeper">{total()} ₽</span>
            </div>
          </div>
          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          <Button className="w-full" onClick={() => setConfirmOpen(true)}>Оформить заказ</Button>
        </div>
      </div>

      <Modal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} title="Подтверждение заказа">
        <div className="space-y-3 mb-4">
          <p className="text-gray-700"><strong>Адрес:</strong> {address}</p>
          {comment && <p className="text-gray-700"><strong>Комментарий:</strong> {comment}</p>}
          <div className="border-t pt-3">
            {items.map((i) => (
              <div key={i.id} className="flex justify-between text-sm py-1">
                <span>{i.name} × {i.quantity}</span>
                <span className="font-medium">{i.price * i.quantity} ₽</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3 flex justify-between text-lg font-bold">
            <span>Итого:</span>
            <span className="text-leaf-green-deeper">{total()} ₽</span>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setConfirmOpen(false)} className="flex-1">Отмена</Button>
          <Button onClick={handleCheckout} disabled={loading} className="flex-1">{loading ? 'Оформляем...' : 'Подтвердить'}</Button>
        </div>
      </Modal>
    </div>
  );
}