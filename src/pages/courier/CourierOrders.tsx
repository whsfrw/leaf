import { useState, useEffect } from 'react';
import { ordersApi } from '../../api/orders';
import type { Order } from '../../types';
import Loader from '../../components/ui/Loader';
import EmptyState from '../../components/ui/EmptyState';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';

export default function CourierOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    const { data } = await ordersApi.list();
    setOrders(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: number, status: string) => {
    setActionLoading(id);
    await ordersApi.updateStatusCourier(id, status);
    await load();
    setActionLoading(null);
  };

  const active = orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled');
  const history = orders.filter((o) => o.status === 'delivered' || o.status === 'cancelled');

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Мои заказы</h1>
      {loading ? <Loader /> : orders.length === 0 ? (
        <EmptyState title="Заказов пока нет" description="Новые заказы появятся здесь" />
      ) : (
        <>
          {active.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Активные</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {active.map((o) => (
                  <div key={o.id} className="bg-white rounded-xl border border-gray-100 p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-lg">#{o.id}</span>
                      <StatusBadge status={o.status} />
                    </div>
                    <div className="text-sm text-gray-700 space-y-1 mb-4">
                      <div><strong>Адрес:</strong> {o.deliveryAddress}</div>
                      <div><strong>Сумма:</strong> {o.total} ₽</div>
                    </div>
                    <div className="flex gap-2">
                      {o.status === 'assigned' && (
                        <Button onClick={() => updateStatus(o.id, 'in_progress')} disabled={actionLoading === o.id}>
                          {actionLoading === o.id ? '...' : 'Взять в работу'}
                        </Button>
                      )}
                      {o.status === 'in_progress' && (
                        <Button variant="secondary" onClick={() => updateStatus(o.id, 'delivered')} disabled={actionLoading === o.id}>
                          {actionLoading === o.id ? '...' : '✓ Доставлено'}
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
          {history.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">История</h2>
              <div className="space-y-2">
                {history.map((o) => (
                  <div key={o.id} className="bg-white rounded-lg border border-gray-100 p-4 flex items-center justify-between">
                    <div>
                      <span className="font-semibold">#{o.id}</span>
                      <span className="text-sm text-gray-500 ml-2">{o.deliveryAddress}</span>
                    </div>
                    <StatusBadge status={o.status} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}