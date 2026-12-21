import { useState, useEffect } from 'react';
import { ordersApi, adminApi } from '../../api/orders';
import type { Order } from '../../types';
import Loader from '../../components/ui/Loader';
import StatusBadge from '../../components/ui/StatusBadge';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';

const STATUSES = ['', 'new', 'cooking', 'assigned', 'in_progress', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState<Order | null>(null);
  const [couriers, setCouriers] = useState<{ id: number; name: string; email: string }[]>([]);
  const [selectedCourier, setSelectedCourier] = useState<number>(0);

  const load = async () => {
    setLoading(true);
    const [o, c] = await Promise.all([ordersApi.list(), adminApi.couriers()]);
    setOrders(o.data.data);
    setCouriers(c.data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = filter ? orders.filter((o) => o.status === filter) : orders;

  const assign = async () => {
    if (!selected || !selectedCourier) return;
    await adminApi.assignCourier(selected.id, selectedCourier);
    await load();
    setSelected(null);
    setSelectedCourier(0);
  };

  const changeStatus = async (id: number, status: string) => {
    await adminApi.updateOrderStatus(id, status);
    await load();
    setSelected(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Заказы</h1>
      <div className="flex flex-wrap gap-2 mb-6">
        {STATUSES.map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition ${filter === s ? 'bg-leaf-green text-white' : 'bg-white border border-gray-200 hover:bg-leaf-green-light'}`}>
            {s || 'Все'}
          </button>
        ))}
      </div>

      {loading ? <Loader /> : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-leaf-green-light">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold">#</th>
                  <th className="text-left p-3 text-sm font-semibold">Адрес</th>
                  <th className="text-left p-3 text-sm font-semibold">Сумма</th>
                  <th className="text-left p-3 text-sm font-semibold">Статус</th>
                  <th className="text-right p-3 text-sm font-semibold">Действия</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} className="border-t border-gray-100">
                    <td className="p-3 font-medium">#{o.id}</td>
                    <td className="p-3 text-sm">{o.deliveryAddress}</td>
                    <td className="p-3">{o.total} ₽</td>
                    <td className="p-3"><StatusBadge status={o.status} /></td>
                    <td className="p-3 text-right">
                      <button onClick={() => { setSelected(o); setSelectedCourier(o.courierId || 0); }} className="text-leaf-green-deeper hover:underline text-sm">Подробнее</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
            </div>
            <div className="border-t pt-3">
              <h4 className="font-semibold mb-2">Состав</h4>
              {selected.items.map((it) => (
                <div key={it.id} className="flex justify-between text-sm py-1">
                  <span>{it.title} × {it.quantity}</span>
                  <span>{it.lineTotal} ₽</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2 flex justify-between font-bold">
                <span>Итого:</span>
                <span className="text-leaf-green-deeper">{selected.total} ₽</span>
              </div>
            </div>
            <div className="border-t pt-3 space-y-3">
              <div>
                <label className="label">Назначить курьера</label>
                <select value={selectedCourier} onChange={(e) => setSelectedCourier(Number(e.target.value))} className="input">
                  <option value={0}>— не выбран —</option>
                  {couriers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.email})</option>)}
                </select>
                <Button onClick={assign} className="mt-2" disabled={!selectedCourier}>Назначить</Button>
              </div>
              <div>
                <label className="label">Изменить статус</label>
                <div className="flex flex-wrap gap-2">
                  {['new', 'cooking', 'assigned', 'in_progress', 'delivered', 'cancelled'].map((s) => (
                    <button key={s} onClick={() => changeStatus(selected.id, s)} className="px-3 py-1.5 rounded-lg text-sm bg-leaf-green-light hover:bg-leaf-green transition">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}