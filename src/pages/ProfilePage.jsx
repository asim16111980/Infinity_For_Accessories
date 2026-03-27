import { useState, useEffect } from 'react';
import { orderApi } from '../services/api';
import { useAuth } from '../context/AuthContext.jsx';

const statusMap = {
  pending: { label: 'قيد الانتظار', color: 'bg-amber-100 text-amber-700' },
  confirmed: { label: 'مؤكد', color: 'bg-blue-100 text-blue-700' },
  shipped: { label: 'تم الشحن', color: 'bg-purple-100 text-purple-700' },
  delivered: { label: 'تم التسليم', color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'ملغي', color: 'bg-red-100 text-red-700' },
};

export default function ProfilePage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi.getMyOrders()
      .then(r => setOrders(r.data.orders))
      .catch((error) => {
        console.error('Failed to load orders:', error);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container-padding section-padding">
      {/* Profile header */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 shadow-sm flex items-center gap-5 mb-8">
        <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 text-2xl font-bold">
          {user?.name?.[0]}
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{user?.name}</h1>
          <p className="text-gray-400 text-sm">{user?.email}</p>
        </div>
      </div>

      {/* Orders */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-bold text-gray-800 mb-5">طلباتي</h2>
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card animate-pulse-slow">
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-gray-100 rounded-full w-1/3" />
                  <div className="h-4 bg-gray-100 rounded-full w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3 className="empty-state-title">لا توجد طلبات بعد</h3>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => {
              const st = statusMap[order.status] || statusMap.pending;
              return (
                <div key={order._id} className="card">
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">رقم الطلب</p>
                        <p className="font-mono text-sm text-gray-700">{order._id.slice(-8).toUpperCase()}</p>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${st.color}`}>{st.label}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5 text-sm text-gray-700">
                          <span>{item.name}</span>
                          <span className="text-gray-400">×{item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{new Date(order.createdAt).toLocaleDateString('ar-EG')}</span>
                      <span className="font-bold text-gray-900">{order.total.toFixed(0)} ج.م</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
