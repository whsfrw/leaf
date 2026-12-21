import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/orders';
import Loader from '../../components/ui/Loader';

type Stats = { new: number; in_progress: number; delivered: number; cancelled: number };

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.dashboard().then(({ data }) => setStats(data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!stats) return null;

  const cards = [
    { label: 'Новые заказы', value: stats.new, color: 'bg-leaf-yellow-light', link: '/admin/orders' },
    { label: 'В работе', value: stats.in_progress, color: 'bg-orange-50', link: '/admin/orders' },
    { label: 'Доставлено', value: stats.delivered, color: 'bg-leaf-green-light', link: '/admin/orders' },
    { label: 'Отменено', value: stats.cancelled, color: 'bg-red-50', link: '/admin/orders' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Панель администратора</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <Link key={c.label} to={c.link} className={`${c.color} rounded-xl p-5 hover:shadow-md transition`}>
            <div className="text-3xl font-bold text-gray-900">{c.value}</div>
            <div className="text-sm text-gray-700">{c.label}</div>
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/admin/products" className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition">
          <h3 className="text-xl font-bold text-gray-900 mb-1">Управление товарами</h3>
          <p className="text-gray-600 text-sm">Добавление, редактирование и удаление блюд</p>
        </Link>
        <Link to="/admin/orders" className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition">
          <h3 className="text-xl font-bold text-gray-900 mb-1">Управление заказами</h3>
          <p className="text-gray-600 text-sm">Назначение курьеров, смена статусов</p>
        </Link>
      </div>
    </div>
  );
}