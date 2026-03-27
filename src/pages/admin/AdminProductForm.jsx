import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productApi } from '../../services/api';

const categories = [
  'necklaces',
  'bracelets',
  'rings',
  'earrings',
  'bags',
  'scarves',
];

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    nameAr: '',
    nameEn: '',
    descriptionAr: '',
    descriptionEn: '',
    price: '',
    discount: '',
    stock: '',
    images: '',
    category: categories[0],
  });
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      productApi.getProduct(id)
        .then(res => {
          const p = res.data.product;
          setForm({
            nameAr: p.nameAr,
            nameEn: p.nameEn || '',
            descriptionAr: p.descriptionAr,
            descriptionEn: p.descriptionEn || '',
            price: p.price.toString(),
            discount: (p.discount || 0).toString(),
            stock: p.stock.toString(),
            images: p.images.join('\n'),
            category: p.category,
          });
        })
        .catch(err => {
          setError('فشل في تحميل المنتج');
          console.error(err);
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const images = form.images
        .split('\n')
        .map(img => img.trim())
        .filter(img => img.length > 0);

      const productData = {
        nameAr: form.nameAr,
        nameEn: form.nameEn || undefined,
        descriptionAr: form.descriptionAr,
        descriptionEn: form.descriptionEn || undefined,
        price: parseFloat(form.price),
        discount: form.discount ? parseFloat(form.discount) : 0,
        stock: parseInt(form.stock, 10),
        images,
        category: form.category,
      };

      if (isEdit) {
        await productApi.updateProduct(id, productData);
      } else {
        await productApi.createProduct(productData);
      }

      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء الحفظ');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-100 rounded w-1/3" />
          <div className="h-64 bg-gray-100 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {isEdit ? 'تعديل المنتج' : 'إضافة منتج جديد'}
      </h2>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
        {/* Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الاسم بالعربية *
            </label>
            <input
              type="text"
              value={form.nameAr}
              onChange={(e) => handleChange('nameAr', e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الاسم بالإنجليزية
            </label>
            <input
              type="text"
              value={form.nameEn}
              onChange={(e) => handleChange('nameEn', e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        {/* Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الوصف بالعربية *
            </label>
            <textarea
              value={form.descriptionAr}
              onChange={(e) => handleChange('descriptionAr', e.target.value)}
              className="input-field min-h-[100px]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الوصف بالإنجليزية
            </label>
            <textarea
              value={form.descriptionEn}
              onChange={(e) => handleChange('descriptionEn', e.target.value)}
              className="input-field min-h-[100px]"
            />
          </div>
        </div>

        {/* Price, Discount, Stock, Category */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              السعر *
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => handleChange('price', e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الخصم %
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={form.discount}
              onChange={(e) => handleChange('discount', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              المخزون *
            </label>
            <input
              type="number"
              min="0"
              value={form.stock}
              onChange={(e) => handleChange('stock', e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الفئة *
            </label>
            <select
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="input-field"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Images */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            روابط الصور (واحد في كل سطر) *
          </label>
          <textarea
            value={form.images}
            onChange={(e) => handleChange('images', e.target.value)}
            className="input-field min-h-[100px] font-mono text-sm"
            placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
            required
          />
        </div>

        {/* Submit */}
        <div className="flex gap-4 pt-4 border-t">
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="btn-secondary"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={saving}
            className="btn-primary"
          >
            {saving ? 'جارٍ الحفظ...' : isEdit ? 'حفظ التغييرات' : 'إضافة المنتج'}
          </button>
        </div>
      </form>
    </div>
  );
}
