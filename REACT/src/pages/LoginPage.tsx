import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/authStore';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate('/');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!username || !password) {
      setError('请输入用户名和密码');
      setIsLoading(false);
      return;
    }

    const success = await login(username, password);
    if (success) {
      navigate('/');
    } else {
      setError('用户名或密码错误');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="material-symbols-outlined text-[#8F4C30] text-3xl">palette</span>
            <span className="text-2xl font-medium text-[#1C1917]">MUSE</span>
          </div>
          <h1 className="text-xl font-medium text-[#1C1917] mb-2">欢迎回来</h1>
          <p className="text-sm text-gray-500">登录您的账户，继续探索艺术世界</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-[#1C1917] mb-2">用户名</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full h-11 px-4 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C87A5A] transition-colors"
              placeholder="请输入用户名"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1C1917] mb-2">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-4 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:border-[#C87A5A] transition-colors"
              placeholder="请输入密码"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 px-4 py-3 rounded-xl">
              <span className="material-symbols-outlined text-sm">error</span>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 text-sm font-medium text-white bg-[#8F4C30] rounded-xl hover:bg-[#7A3D28] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '登录中...' : '登录'}
          </button>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-500 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#8F4C30]" />
              记住我
            </label>
            <Link to="/forgot-password" className="text-[#8F4C30] hover:underline">
              忘记密码？
            </Link>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            还没有账户？{' '}
            <Link to="/register" className="text-[#8F4C30] font-medium hover:underline">
              立即注册
            </Link>
          </p>
        </div>

        <div className="mt-8 p-4 bg-[#FDFBF9] border border-[#E8DFD9] rounded-xl">
          <p className="text-xs text-[#8F4C30] mb-2">测试账户：</p>
          <div className="text-xs text-gray-600 space-y-1">
            <p>用户名：admin</p>
            <p>密码：123456</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
