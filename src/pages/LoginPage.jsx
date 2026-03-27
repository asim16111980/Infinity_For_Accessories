import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ، حاولي مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">مرحباً بعودتك</h1>
        <p className="text-gray-400 text-sm text-center mb-8">سجّلي الدخول للمتابعة</p>
        {error && <div className="bg-red-50 text-red-600 text-sm rounded-xl px-4 py-3 mb-6">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">البريد الإلكتروني</label>
            <input type="email" className="input-field" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">كلمة المرور</label>
            <input type="password" className="input-field" value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
            {loading ? 'جارٍ الدخول...' : 'تسجيل الدخول'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          ليس لديكِ حساب؟{' '}
          <Link to="/register" className="text-rose-600 font-medium hover:underline">سجّلي الآن</Link>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.phone);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ، حاولي مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">إنشاء حساب جديد</h1>
        <p className="text-gray-400 text-sm text-center mb-8">انضمي لعائلة لمسة</p>
        {error && <div className="bg-red-50 text-red-600 text-sm rounded-xl px-4 py-3 mb-6">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { key: 'name', label: 'الاسم', type: 'text' },
            { key: 'email', label: 'البريد الإلكتروني', type: 'email' },
            { key: 'phone', label: 'رقم الهاتف', type: 'tel' },
            { key: 'password', label: 'كلمة المرور', type: 'password' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
              <input type={f.type} className="input-field" value={form[f.key]}
                onChange={e => setForm({ ...form, [f.key]: e.target.value })} required={f.key !== 'phone'} />
            </div>
          ))}
          <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
            {loading ? 'جارٍ التسجيل...' : 'إنشاء الحساب'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          لديكِ حساب؟{' '}
          <Link to="/login" className="text-rose-600 font-medium hover:underline">سجّلي الدخول</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
