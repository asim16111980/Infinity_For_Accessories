import { useState, useEffect } from 'react';
import { orderApi } from '../../services/api';

const statusMap = {
  pending: { label: 'قيد الانتظار', color: 'bg-amber-100 text-amber-700' },
  confirmed: { label: 'مؤكد', color: 'bg-blue-100 text-blue-700' },
  shipped: { label: 'تم الشحن', color: 'bg-purple-100 text-purple-700' },
  delivered: { label: 'تم التسليم', color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'ملغي', color: 'bg-red-100 text-red-700' },
};

const statusOptions = Object.entries(statusMap).map(([value, { label }]) => ({
  value,
  label,
}));

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await orderApi.getAllOrders();
      setOrders(data.orders || data);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const { data } = await orderApi.updateOrderStatus(orderId, newStatus);
      setOrders(orders.map(o => o._id === orderId ? data.order : o));
    } catch (error) {
      alert('فشل في تحديث الحالة: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">الطلبات</h2>

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 animate-pulse">
              <div className="h-5 bg-gray-100 rounded w-1/3 mb-3" />
              <div className="h-4 bg-gray-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-gray-400">
          <p className="text-lg">لا توجد طلبات بعد</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const st = statusMap[order.status] || statusMap.pending;
            return (
              <div key={order._id} className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">رقم الطلب</p>
                    <p className="font-mono text-sm text-gray-700">{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className={`text-sm font-semibold px-3 py-1 rounded-full border-0 ${st.color}`}
                    >
                      {statusOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <span className="font-bold text-gray-900">
                      {order.total.toFixed(0)} ج.م
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">العميل</p>
                  <p className="text-sm text-gray-600">{order.user.name}</p>
                  <p className="text-sm text-gray-400">{order.user.email}</p>
                </div>

                <div className="border-t border-gray-100 mt-4 pt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">العنوان</p>
                  <p className="text-sm text-gray-600">
                    {order.shippingAddress.name} - {order.shippingAddress.phone}
                  </p>
                  <p className="text-sm text-gray-400">
                    {order.shippingAddress.street}, {order.shippingAddress.city}
                  </p>
                </div>

                <div className="border-t border-gray-100 mt-4 pt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">المنتجات</p>
                  <div className="flex flex-wrap gap-2">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5 text-sm">
                        {item.image && (
                          <img src={item.image} alt="" className="w-6 h-6 rounded object-cover" />
                        )}
                        <span className="text-gray-700">{item.name}</span>
                        <span className="text-gray-400">×{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 text-xs text-gray-400">
                  طريقة الدفع: {order.paymentMethod === 'cash_on_delivery' ? 'الدفع عند الاستلام' : 'أونلاين'}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
