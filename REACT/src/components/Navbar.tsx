import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../store/authStore';
import { useCart } from '../store/cartStore';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartCount = getItemCount();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#8F4C30] text-2xl">palette</span>
              <span className="text-lg font-medium text-[#1C1917] tracking-tight">MUSE</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link 
                to="/discover" 
                className={`text-sm font-medium hover:text-[#8F4C30] transition-colors ${
                  location.pathname === '/discover' ? 'text-[#8F4C30]' : 'text-[#1C1917]'
                }`}
              >
                发现
              </Link>
              <Link 
                to="/artists" 
                className={`text-sm font-medium hover:text-[#8F4C30] transition-colors ${
                  location.pathname === '/artists' ? 'text-[#8F4C30]' : 'text-[#1C1917]'
                }`}
              >
                艺术家
              </Link>
              <Link 
                to="/about" 
                className={`text-sm font-medium hover:text-[#8F4C30] transition-colors ${
                  location.pathname === '/about' ? 'text-[#8F4C30]' : 'text-[#1C1917]'
                }`}
              >
                关于
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <input
                type="text"
                placeholder="搜索艺术品..."
                className="w-48 h-9 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                onClick={() => navigate('/search')}
              />
            </div>

            <button
              onClick={() => navigate('/search')}
              className="sm:hidden p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[#4B5563]">search</span>
            </button>

            <button
              onClick={() => navigate('/cart')}
              className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[#4B5563]">shopping_cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8F4C30] text-white text-xs font-medium rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => navigate('/favorites')}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[#4B5563]">favorite</span>
            </button>

            <button
              onClick={() => navigate('/notifications')}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[#4B5563]">notifications</span>
            </button>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-[#E8DFD9] rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-[#8F4C30]">
                      {user?.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-[#1C1917]">
                    {user?.username}
                  </span>
                  <span className="material-symbols-outlined text-xs text-[#4B5563]">
                    {isMenuOpen ? 'expand_less' : 'expand_more'}
                  </span>
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-[#1C1917] hover:bg-gray-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="material-symbols-outlined text-sm">person</span>
                      个人资料
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-[#1C1917] hover:bg-gray-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="material-symbols-outlined text-sm">settings</span>
                      设置
                    </Link>
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleLogout();
                      }}
                      className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[#EF4444] hover:bg-gray-50"
                    >
                      <span className="material-symbols-outlined text-sm">logout</span>
                      退出登录
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="hidden sm:block text-sm font-medium text-[#1C1917] hover:text-[#8F4C30] transition-colors"
                >
                  登录
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-1.5 text-sm font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors"
                >
                  注册
                </Link>
              </div>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[#4B5563]">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-2">
              <Link
                to="/discover"
                className="px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                发现
              </Link>
              <Link
                to="/artists"
                className="px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                艺术家
              </Link>
              <Link
                to="/about"
                className="px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                关于
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-gray-50 rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  登录
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
