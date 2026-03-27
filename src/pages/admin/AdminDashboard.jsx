import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../../services/api';
import { orderApi } from '../../services/api';
import { authApi } from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    revenue: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Run in parallel
        const [productsRes, ordersRes, usersRes] = await Promise.all([
          productApi.getProducts({ limit: 1 }),
          orderApi.getAllOrders(),
          // TODO: create user list endpoint or use different approach
          Promise.resolve({ data: { users: [] } }), // placeholder
        ]);

        const orders = ordersRes.data.orders || ordersRes.data;
        const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

        setStats({
          products: productsRes.data.pagination.total,
          orders: orders.length,
          users: 0, // TODO
          revenue: totalRevenue,
        });
      } catch (error) {
        console.error('Failed to load stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: 'المنتجات', value: stats.products, icon: '📦', color: 'bg-blue-50 text-blue-600' },
    { label: 'الطلبات', value: stats.orders, icon: '📋', color: 'bg-amber-50 text-amber-600' },
    { label: 'المستخدمين', value: stats.users, color: 'bg-green-50 text-green-600' },
    { label: 'الإيرادات', value: `${stats.revenue.toFixed(0)} ج.م`, icon: '💰', color: 'bg-emerald-50 text-emerald-600' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">لوحة التحكم</h2>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm animate-pulse">
              <div className="h-4 bg-gray-100 rounded w-1/2 mb-4" />
              <div className="h-8 bg-gray-100 rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, i) => (
            <div key={i} className={`bg-white rounded-2xl p-6 shadow-sm`}>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-2xl ${card.color.split(' ')[1]}`}>{card.icon}</span>
              </div>
              <p className="text-gray-500 text-sm mb-1">{card.label}</p>
              <p className={`text-2xl font-bold ${card.color.split(' ')[1]}`}>{card.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Quick actions */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">إجراءات سريعة</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/admin/products/new"
            className="flex flex-col items-center gap-2 p-4 bg-rose-50 rounded-xl hover:bg-rose-100 transition-colors"
          >
            <span className="text-2xl">➕</span>
            <span className="text-sm font-medium text-rose-700">إضافة منتج</span>
          </Link>
          <Link
            to="/admin/orders"
            className="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
          >
            <span className="text-2xl">📦</span>
            <span className="text-sm font-medium text-blue-700">عرض الطلبات</span>
          </Link>
          <Link
            to="/admin/products"
            className="flex flex-col items-center gap-2 p-4 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors"
          >
            <span className="text-2xl">✏️</span>
            <span className="text-sm font-medium text-amber-700">تعديل منتج</span>
          </Link>
          <Link
            to="/"
            target="_blank"
            className="flex flex-col items-center gap-2 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
          >
            <span className="text-2xl">👁️</span>
            <span className="text-sm font-medium text-green-700">عرض الموقع</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
