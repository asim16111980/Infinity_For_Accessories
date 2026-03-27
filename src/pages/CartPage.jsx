import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  if (items.length === 0) return (
    <div className="max-w-xl mx-auto px-4 py-32 text-center">
      <p className="text-6xl mb-6">🛍️</p>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">سلتك فارغة</h2>
      <p className="text-gray-400 mb-8">أضيفي منتجات لتبدأ التسوق</p>
      <Link to="/products" className="btn-primary">تصفح المنتجات</Link>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">سلة التسوق ({items.length})</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Items */}
        <div className="md:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item._id} className="bg-white rounded-2xl p-4 flex gap-4 shadow-sm">
              <img
                src={item.images?.[0] || '/placeholder.jpg'}
                alt={item.nameAr}
                className="w-20 h-20 rounded-xl object-cover bg-gray-50"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{item.nameAr}</h3>
                <p className="text-rose-600 font-bold mt-1">{item.price} ج.م</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="quantity-selector text-sm">
                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                  </div>
                  <button onClick={() => removeItem(item._id)} className="text-gray-400 hover:text-red-500 text-sm transition-colors">
                    حذف
                  </button>
                </div>
              </div>
              <div className="text-left font-bold text-gray-900">
                {(item.price * item.quantity).toFixed(0)} ج.م
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm h-fit">
          <h2 className="font-bold text-gray-800 mb-6 text-lg">ملخص الطلب</h2>
          <div className="space-y-3 text-sm text-gray-600 mb-6">
            <div className="flex justify-between">
              <span>المجموع الفرعي</span>
              <span>{subtotal.toFixed(0)} ج.م</span>
            </div>
            <div className="flex justify-between">
              <span>الشحن</span>
              <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                {shipping === 0 ? 'مجاني' : `${shipping} ج.م`}
              </span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-gray-400">أضيفي {(500 - subtotal).toFixed(0)} ج.م للشحن المجاني</p>
            )}
            <div className="border-t pt-3 flex justify-between font-bold text-gray-900 text-base">
              <span>الإجمالي</span>
              <span>{total.toFixed(0)} ج.م</span>
            </div>
          </div>
          <Link to="/checkout" className="btn-primary w-full text-center block">
            إتمام الطلب
          </Link>
          <Link to="/products" className="text-center text-sm text-gray-400 hover:text-rose-500 mt-4 block transition-colors">
            متابعة التسوق
          </Link>
        </div>
      </div>
    </div>
  );
}
