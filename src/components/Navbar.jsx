import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-rose-600 tracking-tight">
          لمسة
        </Link>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-rose-600 transition-colors">الرئيسية</Link>
          <Link to="/products" className="hover:text-rose-600 transition-colors">المنتجات</Link>
          <Link to="/products?category=necklaces" className="hover:text-rose-600 transition-colors">قلائد</Link>
          <Link to="/products?category=bracelets" className="hover:text-rose-600 transition-colors">أساور</Link>
          <Link to="/products?category=rings" className="hover:text-rose-600 transition-colors">خواتم</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link to="/cart" className="relative p-2 hover:text-rose-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="badge-dot" aria-label={`${totalItems} عناصر في السلة`}>
                {totalItems}
              </span>
            )}
          </Link>

          {/* Auth */}
          {user ? (
            <div className="relative">
              <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-rose-600">
                <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold">
                  {user.name[0]}
                </div>
              </button>
              {menuOpen && (
                <div className="absolute left-0 mt-2 w-40 bg-white border border-gray-100 rounded-xl shadow-lg py-1 text-sm">
                  <Link to="/profile" onClick={() => setMenuOpen(false)} className="block px-4 py-2 hover:bg-rose-50 text-gray-700">حسابي</Link>
                  <button onClick={handleLogout} className="w-full text-right px-4 py-2 hover:bg-rose-50 text-gray-700">تسجيل الخروج</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn-primary text-sm py-2 px-4">دخول</Link>
          )}
        </div>
      </div>
    </header>
  );
}
