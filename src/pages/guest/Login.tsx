import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({}); setServerError('');
    const ne: Record<string, string> = {};
    if (!email) ne.email = 'Введите e-mail';
    if (!password) ne.password = 'Введите пароль';
    if (Object.keys(ne).length) { setErrors(ne); return; }

    setLoading(true);
    try {
      await login(email, password);
      const u = useAuthStore.getState().user;
      if (u?.role === 'admin') navigate('/admin');
      else if (u?.role === 'courier') navigate('/courier');
      else navigate('/');
    } catch (err: any) {
      setServerError(err?.response?.data?.message || 'Неверный e-mail или пароль');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Вход в Leaf</h1>
          <p className="text-gray-600 text-sm mt-1">Рады видеть вас снова</p>
        </div>
        {serverError && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">{serverError}</div>}
        <form onSubmit={handleSubmit}>
          <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" />
          <Input label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} placeholder="••••••••" />
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Входим...' : 'Войти'}</Button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-6">
          Нет аккаунта? <Link to="/register" className="text-leaf-green-deeper font-medium hover:underline">Зарегистрироваться</Link>
        </p>
      </div>
    </div>
  );
}