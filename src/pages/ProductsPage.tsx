import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productApi } from '../services/api';
import type { Product } from '../services/api';
import ProductCard from '../components/ProductCard.jsx';

const categories = [
  { key: 'necklaces', label: 'قلائد' },
  { key: 'bracelets', label: 'أساور' },
  { key: 'rings', label: 'خواتم' },
  { key: 'earrings', label: 'أقراط' },
  { key: 'bags', label: 'حقائب' },
  { key: 'scarves', label: 'أوشحة' },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category');

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params: { page: number; limit: number; category?: string } = { page: 1, limit: 12 };
        if (category) params.category = category;
        const { data } = await productApi.getProducts(params);
        setProducts(data.products);
        setPagination({
          page: data.pagination.page,
          totalPages: data.pagination.totalPages,
        });
        setError('');
      } catch (err: unknown) {
        const error = err as { response?: { data?: { message?: string } } };
        setError(error.response?.data?.message || 'فشل في تحميل المنتجات');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  const handleCategoryChange = (cat: string | null) => {
    if (cat) {
      searchParams.set('category', cat);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">المنتجات</h1>

      {/* Category filter */}
      <div className="mb-8 overflow-x-auto">
        <div className="flex gap-3 pb-2">
          <button
            onClick={() => handleCategoryChange(null)}
            className={`btn-filter whitespace-nowrap ${
              !category ? 'bg-rose-600 text-white border-rose-600' : ''
            }`}
          >
            الكل
          </button>
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => handleCategoryChange(cat.key)}
              className={`btn-filter whitespace-nowrap ${
                category === cat.key ? 'bg-rose-600 text-white border-rose-600' : ''
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <div className="text-center py-20">
          <p className="text-red-500 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="btn-primary">
            إعادة المحاولة
          </button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="card-product animate-pulse-slow">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-50" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-100 rounded-full w-3/4" />
                <div className="h-3 bg-gray-100 rounded-full w-full" />
                <div className="flex justify-between items-center pt-2">
                  <div className="h-5 bg-gray-100 rounded-full w-1/3" />
                  <div className="h-8 w-8 bg-gray-100 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">لا توجد منتجات</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => {
                    const params = new URLSearchParams(searchParams);
                    params.set('page', page.toString());
                    setSearchParams(params);
                  }}
                  className={`btn-pagination ${
                    pagination.page === page ? 'bg-rose-600 text-white border-rose-600' : ''
                  }`}
                  aria-current={pagination.page === page ? 'page' : undefined}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
