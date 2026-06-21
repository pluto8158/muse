import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#1C1917] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-[#C87A5A] text-2xl">palette</span>
              <span className="text-xl font-medium tracking-tight">MUSE</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              MUSE 是一个数字化艺术画廊平台，致力于连接全球艺术家与艺术爱好者。
              我们提供高品质的原创艺术品展示、购买与收藏服务，让艺术触手可及。
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4">平台</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/discover" className="text-sm text-gray-400 hover:text-white transition-colors">
                  发现艺术品
                </Link>
              </li>
              <li>
                <Link to="/artists" className="text-sm text-gray-400 hover:text-white transition-colors">
                  艺术家入驻
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-gray-400 hover:text-white transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4">支持</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/faq" className="text-sm text-gray-400 hover:text-white transition-colors">
                  常见问题
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm text-gray-400 hover:text-white transition-colors">
                  使用条款
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm text-gray-400 hover:text-white transition-colors">
                  隐私政策
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-sm text-gray-400 hover:text-white transition-colors">
                  帮助中心
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; 2024 MUSE Digital Gallery. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button className="text-sm text-gray-400 hover:text-white transition-colors">
              Instagram
            </button>
            <button className="text-sm text-gray-400 hover:text-white transition-colors">
              Twitter
            </button>
            <button className="text-sm text-gray-400 hover:text-white transition-colors">
              Facebook
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
