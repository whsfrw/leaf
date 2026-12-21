import { useState, useEffect } from 'react';
import { productsApi } from '../../api/products';
import type { Product } from '../../types';
import Loader from '../../components/ui/Loader';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';

const empty = { title: '', description: '', price: 0, image_url: '', is_active: true };

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data } = await productsApi.list({ limit: 500 });
    setProducts(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(empty); setModalOpen(true); };
  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({ title: p.title, description: p.description, price: p.price, image_url: p.image_url, is_active: p.is_active });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.title || form.price <= 0) { alert('Заполните название и укажите цену больше 0'); return; }
    setSaving(true);
    if (editing) await productsApi.update(editing.id, form);
    else await productsApi.create({ ...form, price: Number(form.price) });
    setModalOpen(false);
    await load();
    setSaving(false);
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Удалить "${p.title}"?`)) return;
    await productsApi.remove(p.id);
    await load();
  };

  const filtered = search ? products.filter((p) => p.title.toLowerCase().includes(search.toLowerCase())) : products;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Товары</h1>
        <Button onClick={openCreate}>+ Добавить товар</Button>
      </div>
      <input type="text" placeholder="Поиск..." value={search} onChange={(e) => setSearch(e.target.value)} className="input max-w-md mb-6" />

      {loading ? <Loader /> : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-leaf-green-light">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold">Фото</th>
                  <th className="text-left p-3 text-sm font-semibold">Название</th>
                  <th className="text-left p-3 text-sm font-semibold">Цена</th>
                  <th className="text-left p-3 text-sm font-semibold">Статус</th>
                  <th className="text-right p-3 text-sm font-semibold">Действия</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t border-gray-100">
                    <td className="p-3"><img src={p.image_url} alt={p.title} className="w-12 h-12 rounded object-cover bg-leaf-green-light" /></td>
                    <td className="p-3 font-medium">{p.title}</td>
                    <td className="p-3">{p.price} ₽</td>
                    <td className="p-3">
                      <span className={`badge ${p.is_active ? 'bg-leaf-green-light text-green-900' : 'bg-gray-200 text-gray-700'}`}>
                        {p.is_active ? 'В наличии' : 'Нет'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button onClick={() => openEdit(p)} className="text-leaf-green-deeper hover:underline mr-3 text-sm">Изменить</button>
                      <button onClick={() => handleDelete(p)} className="text-red-500 hover:underline text-sm">Удалить</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Редактирование' : 'Новый товар'} size="md">
        <Input label="Название" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <div className="mb-4">
          <label className="label">Описание</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input min-h-[80px]" />
        </div>
        <Input label="Цена" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
        <Input label="URL изображения" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
        <label className="flex items-center gap-2 mb-4">
          <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
          <span>В наличии</span>
        </label>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setModalOpen(false)} className="flex-1">Отмена</Button>
          <Button onClick={handleSave} disabled={saving} className="flex-1">{saving ? '...' : 'Сохранить'}</Button>
        </div>
      </Modal>
    </div>
  );
}