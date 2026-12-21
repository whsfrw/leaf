import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);
  const navigate = useNavigate();

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({}); setServerError('');
    const ne: Record<string, string> = {};
    if (!form.name) ne.name = 'Введите имя';
    else if (form.name[0] !== form.name[0].toUpperCase()) ne.name = 'Имя должно начинаться с заглавной буквы';
    if (!form.email) ne.email = 'Введите e-mail';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) ne.email = 'Некорректный e-mail';
    if (!form.phone) ne.phone = 'Введите телефон';
    else if (!/^\+7 \d{3} \d{3}-\d{2}-\d{2}$/.test(form.phone)) ne.phone = 'Формат: +7 XXX XXX-XX-XX';
    if (!form.password) ne.password = 'Введите пароль';
    else if (form.password.length < 3) ne.password = 'Минимум 3 символа';
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) ne.password = 'Нужны строчная, заглавная и цифра';
    if (Object.keys(ne).length) { setErrors(ne); return; }

    setLoading(true);
    try {
      await register(form);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      const apiErr = err?.response?.data;
      if (apiErr?.error?.errors) {
        const flat: Record<string, string> = {};
        for (const k in apiErr.error.errors) flat[k] = apiErr.error.errors[k][0];
        setErrors(flat);
      } else {
        setServerError('Ошибка регистрации');
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Регистрация успешна!</h2>
          <p className="text-gray-600">Перенаправляем на вход...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Регистрация в Leaf</h1>
          <p className="text-gray-600 text-sm mt-1">Присоединяйтесь к нам</p>
        </div>
        {serverError && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">{serverError}</div>}
        <form onSubmit={handleSubmit}>
          <Input label="Имя" value={form.name} onChange={(e) => update('name', e.target.value)} error={errors.name} placeholder="Alexey" />
          <Input label="E-mail" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} error={errors.email} placeholder="you@example.com" />
          <Input label="Телефон" value={form.phone} onChange={(e) => update('phone', e.target.value)} error={errors.phone} placeholder="+7 900 000-00-00" />
          <Input label="Пароль" type="password" value={form.password} onChange={(e) => update('password', e.target.value)} error={errors.password} placeholder="Минимум 3 символа" />
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Регистрируем...' : 'Зарегистрироваться'}</Button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-6">
          Уже есть аккаунт? <Link to="/login" className="text-leaf-green-deeper font-medium hover:underline">Войти</Link>
        </p>
      </div>
    </div>
  );
}