import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuthStore } from '../../stores/authStore';
import { useCartStore } from '../../stores/cartStore';

export default function Header() {
  const { user, logout } = useAuthStore();
  const count = useCartStore((s) => s.count());
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="bg-gradient-to-r from-leaf-green-light to-leaf-yellow-light border-b border-leaf-green sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.svg" alt="Leaf" className="h-10 w-10" />
            <span className="text-2xl font-bold text-gray-900">Leaf</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-800 hover:text-leaf-green-deeper font-medium">Каталог</Link>
            {user?.role === 'admin' && (
              <>
                <Link to="/admin" className="text-gray-800 hover:text-leaf-green-deeper font-medium">Панель</Link>
                <Link to="/admin/products" className="text-gray-800 hover:text-leaf-green-deeper font-medium">Товары</Link>
                <Link to="/admin/orders" className="text-gray-800 hover:text-leaf-green-deeper font-medium">Заказы</Link>
              </>
            )}
            {user?.role === 'courier' && (
              <Link to="/courier" className="text-gray-800 hover:text-leaf-green-deeper font-medium">Мои заказы</Link>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link to="/cart" className="relative p-2">
                  {count > 0 && (
                    <span className="absolute -top-1 -right-1 bg-leaf-yellow-dark text-gray-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {count}
                    </span>
                  )}
                </Link>
                <Link to="/orders" className="hidden md:inline text-gray-800 hover:text-leaf-green-deeper font-medium">Заказы</Link>
                <span className="hidden md:inline text-sm text-gray-700">{user.name}</span>
                <button onClick={handleLogout} className="btn-outline text-sm">Выйти</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-sm hidden sm:inline">Войти</Link>
                <Link to="/register" className="btn-primary text-sm">Регистрация</Link>
              </>
            )}
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню">
              <span className="text-2xl">{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden mt-4 pb-2 flex flex-col gap-2 border-t border-leaf-green pt-3">
            <Link to="/" onClick={() => setMenuOpen(false)} className="py-2 text-gray-800">Каталог</Link>
            {user && (
              <>
                <Link to="/orders" onClick={() => setMenuOpen(false)} className="py-2 text-gray-800">Мои заказы</Link>
                <Link to="/cart" onClick={() => setMenuOpen(false)} className="py-2 text-gray-800">Корзина ({count})</Link>
              </>
            )}
            {user?.role === 'admin' && (
              <>
                <Link to="/admin" onClick={() => setMenuOpen(false)} className="py-2 text-gray-800">Панель</Link>
                <Link to="/admin/products" onClick={() => setMenuOpen(false)} className="py-2 text-gray-800">Товары</Link>
                <Link to="/admin/orders" onClick={() => setMenuOpen(false)} className="py-2 text-gray-800">Заказы</Link>
              </>
            )}
            {user?.role === 'courier' && (
              <Link to="/courier" onClick={() => setMenuOpen(false)} className="py-2 text-gray-800">Мои заказы</Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}