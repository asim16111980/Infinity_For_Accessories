import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productApi } from '../services/api';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    productApi.getProduct(id)
      .then(r => setProduct(r.data.product))
      .catch((err) => {
        console.error('Failed to load product:', err);
        navigate('/products');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 animate-pulse-slow" />
        <div className="space-y-4">
          <div className="h-8 bg-gray-100 rounded-full w-3/4 animate-pulse-slow" />
          <div className="h-6 bg-gray-100 rounded-full w-1/3 animate-pulse-slow" />
          <div className="h-24 bg-gray-100 rounded-2xl animate-pulse-slow" />
        </div>
      </div>
    </div>
  );

  if (!product) return null;

  const price = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-4">
            <img
              src={product.images?.[selectedImg] || '/placeholder.jpg'}
              alt={product.nameAr}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${
                    selectedImg === i ? 'border-rose-500' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.nameAr}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-amber-400' : 'text-gray-200'}`}
                  fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-400">({product.numReviews} تقييم)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-gray-900">{price.toFixed(0)} ج.م</span>
            {product.discount > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">{product.price} ج.م</span>
                <span className="bg-rose-100 text-rose-700 text-sm font-bold px-2 py-0.5 rounded-full">
                  خصم {product.discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{product.descriptionAr}</p>

          {/* Stock */}
          <p className={`text-sm font-medium mb-6 ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
            {product.stock > 0 ? `✓ متوفر — ${product.stock} قطعة` : '✗ نفدت الكمية'}
          </p>

          {/* Quantity & Add */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <div className="quantity-selector text-lg">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span className="px-4">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <button
                onClick={handleAdd}
                className={`flex-1 py-3 rounded-full font-semibold transition-all duration-300 ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'btn-primary'
                }`}
              >
                {added ? '✓ تمت الإضافة' : 'أضيفي للسلة'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
