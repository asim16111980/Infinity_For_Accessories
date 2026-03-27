import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container-padding section-padding-lg">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-3">لمسة</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              اكسسوارات نسائية راقية تُبرز جمالك وأناقتك في كل مناسبة.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-rose-400 transition-colors">جميع المنتجات</Link></li>
              <li><Link to="/products?category=necklaces" className="hover:text-rose-400 transition-colors">قلائد</Link></li>
              <li><Link to="/products?category=rings" className="hover:text-rose-400 transition-colors">خواتم</Link></li>
              <li><Link to="/products?category=bracelets" className="hover:text-rose-400 transition-colors">أساور</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">تواصل معنا</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>info@lamsa-store.com</li>
              <li>+20 100 000 0000</li>
              <li>القاهرة، مصر</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-xs text-gray-500">
        © 2025 لمسة — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
