import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderApi } from '../services/api';
import { useCart } from '../context/CartContext.jsx';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal > 500 ? 0 : 50;
  const [form, setForm] = useState({ name: '', phone: '', street: '', city: '' });
  const [paymentMethod, setPaymentMethod] = useState('cash_on_delivery');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const orderItems = items.map(i => ({
        product: i._id,
        name: i.nameAr,
        image: i.images?.[0],
        price: i.price,
        quantity: i.quantity,
      }));
      await orderApi.createOrder({
        items: orderItems,
        shippingAddress: { ...form },
        paymentMethod,
      });
      clearCart();
      navigate(`/profile`);
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء تأكيد الطلب');
      console.error('Order submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">إتمام الطلب</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="font-bold text-gray-700 text-lg">بيانات التوصيل</h2>
          {error && <div className="bg-red-50 text-red-600 text-sm rounded-xl px-4 py-3">{error}</div>}
          {[
            { key: 'name', label: 'الاسم الكامل', type: 'text' },
            { key: 'phone', label: 'رقم الهاتف', type: 'tel' },
            { key: 'street', label: 'العنوان التفصيلي', type: 'text' },
            { key: 'city', label: 'المدينة', type: 'text' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
              <input type={f.type} className="input-field" required
                value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          ))}

          <h2 className="font-bold text-gray-700 text-lg pt-2">طريقة الدفع</h2>
          <div className="radio-group">
            {[
              { value: 'cash_on_delivery', label: 'الدفع عند الاستلام' },
              { value: 'online', label: 'بطاقة ائتمان / فودافون كاش' },
            ].map(opt => (
              <label key={opt.value} className="radio-option">
                <input type="radio" name="payment" value={opt.value} checked={paymentMethod === opt.value}
                  onChange={() => setPaymentMethod(opt.value)} />
                <span className="font-medium text-gray-700">{opt.label}</span>
              </label>
            ))}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-4">
            {loading ? 'جارٍ تأكيد الطلب...' : 'تأكيد الطلب'}
          </button>
        </form>

        {/* Order summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm h-fit">
          <h2 className="font-bold text-gray-800 mb-4">ملخص طلبك</h2>
          <div className="space-y-3 mb-6">
            {items.map(item => (
              <div key={item._id} className="flex justify-between text-sm text-gray-600">
                <span>{item.nameAr} × {item.quantity}</span>
                <span>{(item.price * item.quantity).toFixed(0)} ج.م</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>المجموع الفرعي</span><span>{subtotal.toFixed(0)} ج.م</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>الشحن</span>
              <span>{shipping === 0 ? 'مجاني' : `${shipping} ج.م`}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t">
              <span>الإجمالي</span><span>{(subtotal + shipping).toFixed(0)} ج.م</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
