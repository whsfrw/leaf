import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsApi } from '../../api/products';
import type { Product } from '../../types';
import ProductCard from '../../components/ProductCard';
import Loader from '../../components/ui/Loader';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import Button from '../../components/ui/Button';

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await productsApi.list({ q: search || undefined, limit: 100 });
      let filtered = data.data;
      if (minPrice) filtered = filtered.filter((p) => p.price >= Number(minPrice));
      if (maxPrice) filtered = filtered.filter((p) => p.price <= Number(maxPrice));
      setProducts(filtered);
    } catch {
      setError('Не удалось загрузить каталог');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [search]);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="bg-gradient-to-br from-leaf-green-light to-leaf-yellow-light rounded-2xl p-8 md:p-12 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Свежая вегетарианская еда</h1>
        <p className="text-lg text-gray-700 mb-6 max-w-2xl">
          Натуральные блюда из свежих овощей, фруктов и злаков. Доставим за 40 минут.
        </p>
        <Link to="#catalog" className="btn-primary inline-block">Смотреть меню</Link>
      </section>

      <section id="catalog" className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <input type="text" placeholder="Поиск блюд..." value={search} onChange={(e) => setSearch(e.target.value)} className="input" />
          </div>
          <input type="number" placeholder="Цена от" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="input" />
          <input type="number" placeholder="Цена до" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="input" />
        </div>
      </section>

      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : products.length === 0 ? (
        <EmptyState
          title="Ничего не найдено"
          description="Попробуйте изменить параметры поиска"
          action={<Button onClick={() => { setSearch(''); setMinPrice(''); setMaxPrice(''); }}>Сбросить фильтры</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}