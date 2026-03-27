import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  { path: '/admin', label: 'لوحة التحكم', icon: '📊', exact: true },
  { path: '/admin/products', label: 'المنتجات', icon: '📦' },
  { path: '/admin/orders', label: 'الطلبات', icon: '📋' },
  { path: '/admin/users', label: 'المستخدمين', icon: '👥' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 right-0 w-64 bg-white border-l border-gray-200 z-30">
        <div className="p-6 border-b border-gray-100">
          <Link to="/admin" className="text-2xl font-bold text-rose-600">
            مسؤول Infinity
          </Link>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = item.exact
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-rose-50 text-rose-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 mr-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
          <div className="px-6 py-4 flex items-center justify-between">
            <h1 className="text-lg font-bold text-gray-900">
              {navItems.find((item) =>
                item.exact
                  ? location.pathname === item.path
                  : location.pathname.startsWith(item.path)
              )?.label || 'لوحة التحكم'}
            </h1>
            <div className="flex items-center gap-4">
              <Link to="/" className="text-sm text-gray-500 hover:text-rose-600">
                عرض الموقع
              </Link>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold text-sm">
                  {user?.name?.[0]}
                </div>
                <span className="text-sm font-medium text-gray-700">{user?.name}</span>
              </div>
              <button onClick={handleLogout} className="text-sm text-red-500 hover:text-red-700">
                تسجيل الخروج
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
