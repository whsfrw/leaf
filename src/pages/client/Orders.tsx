import { useState, useEffect } from 'react';
import { ordersApi } from '../../api/orders';
import type { Order } from '../../types';
import Loader from '../../components/ui/Loader';
import EmptyState from '../../components/ui/EmptyState';
import StatusBadge from '../../components/ui/StatusBadge';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const STATUSES = [
  { value: '', label: 'Все' },
  { value: 'new', label: 'Новые' },
  { value: 'cooking', label: 'Готовятся' },
  { value: 'assigned', label: 'Назначенные' },
  { value: 'in_progress', label: 'В работе' },
  { value: 'delivered', label: 'Доставленные' },
  { value: 'cancelled', label: 'Отменённые' },
];

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState<Order | null>(null);

  const load = async () => {
    setLoading(true);
    const { data } = await ordersApi.list();
    setOrders(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = filter ? orders.filter((o) => o.status === filter) : orders;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Мои заказы</h1>
      <div className="flex flex-wrap gap-2 mb-6">
        {STATUSES.map((s) => (
          <button key={s.value} onClick={() => setFilter(s.value)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition ${filter === s.value ? 'bg-leaf-green text-white' : 'bg-white border border-gray-200 text-gray-700 hover:bg-leaf-green-light'}`}>
            {s.label}
          </button>
        ))}
      </div>

      {loading ? <Loader /> : filtered.length === 0 ? (
        <EmptyState title="Заказов пока нет" description="Оформите первый заказ в каталоге"
          action={<Link to="/"><Button>В каталог</Button></Link>} />
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <div key={order.id} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <span className="text-lg font-bold text-gray-900">Заказ #{order.id}</span>
                  <span className="text-sm text-gray-500 ml-3">{new Date(order.createdAt).toLocaleString('ru-RU')}</span>
                </div>
                <StatusBadge status={order.status} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-gray-600">
                  <div>{order.deliveryAddress}</div>
                  <div>{order.items.length} поз. · <span className="font-bold text-leaf-green-deeper">{order.total} ₽</span></div>
                </div>
                <Button variant="outline" onClick={() => setSelected(order)}>Подробнее</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Заказ #${selected?.id}`} size="lg">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500">Статус:</span> <StatusBadge status={selected.status} /></div>
              <div><span className="text-gray-500">Дата:</span> {new Date(selected.createdAt).toLocaleString('ru-RU')}</div>
              <div className="col-span-2"><span className="text-gray-500">Адрес:</span> {selected.deliveryAddress}</div>
              {selected.comment && <div className="col-span-2"><span className="text-gray-500">Комментарий:</span> {selected.comment}</div>}
              {selected.cancelReason && <div className="col-span-2 text-red-600"><span className="text-gray-500">Причина отмены:</span> {selected.cancelReason}</div>}
            </div>
            <div className="border-t pt-3">
              <h4 className="font-semibold mb-2">Состав заказа</h4>
              {selected.items.map((it) => (
                <div key={it.id} className="flex justify-between text-sm py-1">
                  <span>{it.title} × {it.quantity}</span>
                  <span className="font-medium">{it.lineTotal} ₽</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2 flex justify-between font-bold">
                <span>Итого:</span>
                <span className="text-leaf-green-deeper">{selected.total} ₽</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}