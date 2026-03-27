import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../services/api';
import ProductCard from '../components/ProductCard.jsx';
import EmptyState from '../components/EmptyState.jsx';

const categoryIcons = {
  necklaces: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  bracelets: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  rings: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  ),
  earrings: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  bags: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  scarves: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
};

const categories = [
  { key: 'necklaces', label: 'قلائد' },
  { key: 'bracelets', label: 'أساور' },
  { key: 'rings', label: 'خواتم' },
  { key: 'earrings', label: 'أقراط' },
  { key: 'bags', label: 'حقائب' },
  { key: 'scarves', label: 'أوشحة' },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi.getFeaturedProducts()
      .then(r => setFeatured(r.data))
      .catch((error) => {
        console.error('Failed to load featured products:', error);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-rose-100 via-white to-rose-50 overflow-hidden">
        {/* Decorative floating elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed" />

        <div className="relative container-padding section-padding-lg">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <p className="text-rose-500 font-semibold mb-4 tracking-wider text-sm uppercase">مجموعة 2025</p>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              اكسسواراتك تحكي<br />
              <span className="gradient-text">قصتك</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              قطع مختارة بعناية تُضيف لمسة أناقة لإطلالتك في كل مناسبة
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/products" className="btn-lg btn-primary flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                تسوّquina الآن
              </Link>
              <Link to="/products?category=necklaces" className="btn-lg btn-secondary flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                مجموعات جديدة
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="section-header inline-block">تسوّquina حسب الفئة</h2>
          <p className="section-subtitle">استكشفي مجموعتنا المتنوعة</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map(cat => (
            <Link
              key={cat.key}
              to={`/products?category=${cat.key}`}
              className="group relative flex flex-col items-center gap-4 p-6 bg-white rounded-2xl hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200 hover:scale-105"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-amber-100 rounded-full scale-0 group-hover:scale-110 transition-transform duration-300" />
                <div className="relative text-amber-500 w-10 h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {categoryIcons[cat.key]}
                </div>
              </div>
              <span className="text-base font-semibold text-gray-700 group-hover:text-rose-600 transition-colors">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        {/* Decorative divider */}
        <div className="relative">
          <div className="absolute -top-10 left-0 right-0 h-px bg-gradient-to-l from-transparent via-rose-200 to-transparent" />
        </div>

        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="section-header mb-2">منتجات مميزة</h2>
            <p className="section-subtitle">أختارناها لك بعناية</p>
          </div>
          <Link
            to="/products"
            className="btn-primary flex items-center gap-2 group"
          >
            عرض الكل
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card animate-pulse-slow">
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-50" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-full" />
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-5 bg-gray-100 rounded w-1/3" />
                    <div className="h-8 w-8 bg-gray-100 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featured.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        ) : (
          <EmptyState
            icon="📦"
            title="لا توجد منتجات مميزة"
            description="حاولي لاحقاً أو تصفحي جميع المنتجات"
            action={{
              label: 'تصفح المنتجات',
              to: '/products',
              variant: 'primary'
            }}
          />
        )}
      </section>

      {/* Banner */}
      <section className="relative bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 overflow-hidden section-padding-lg container-padding">
        {/* Pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/10 rounded-full blur-2xl" />

        <div className="relative max-w-4xl mx-auto text-center animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            عرض محدود
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            شحن مجاني للطلبات فوق<br />
            <span className="text-amber-200">500 ج.م</span>
          </h2>
          <p className="text-rose-100 text-lg mb-10 max-w-xl mx-auto">
            أضيفي المزيد لسلتك واستمتعي بالشحن المجاني
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/products"
              className="bg-white text-rose-600 font-bold px-8 py-4 rounded-full hover:bg-rose-50 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 text-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              تسوّquina الآن
            </Link>
            <Link
              to="/cart"
              className="bg-transparent border-2 border-white/50 text-white px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              سلة المشتريات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
