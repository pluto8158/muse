import { useState } from 'react';
import { useAuth } from '../store/authStore';

const SettingsPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('account');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    marketing: false,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-xl md:text-2xl font-medium text-[#1C1917] mb-6">设置</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab('account')}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-lg transition-colors ${
                    activeTab === 'account'
                      ? 'bg-[#E8DFD9] text-[#8F4C30]'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  账户设置
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-lg transition-colors ${
                    activeTab === 'notifications'
                      ? 'bg-[#E8DFD9] text-[#8F4C30]'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  通知设置
                </button>
                <button
                  onClick={() => setActiveTab('privacy')}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-lg transition-colors ${
                    activeTab === 'privacy'
                      ? 'bg-[#E8DFD9] text-[#8F4C30]'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  隐私设置
                </button>
              </nav>
            </div>
          </div>

          <div className="md:col-span-3">
            {activeTab === 'account' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-sm font-medium text-[#1C1917] mb-6">账户设置</h2>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#E8DFD9] rounded-full flex items-center justify-center">
                      <span className="text-lg font-medium text-[#8F4C30]">
                        {user?.username.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <button className="text-sm text-[#8F4C30] hover:underline">
                        更换头像
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">用户名</label>
                      <input
                        type="text"
                        defaultValue={user?.username}
                        className="w-full h-10 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">邮箱</label>
                      <input
                        type="email"
                        defaultValue={user?.email}
                        className="w-full h-10 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                      />
                    </div>
                  </div>

                  <button className="w-full h-10 text-sm font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors">
                    保存更改
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-sm font-medium text-[#1C1917] mb-6">通知设置</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-[#1C1917]">邮件通知</h3>
                      <p className="text-xs text-gray-500">接收重要更新和消息</p>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, email: !notifications.email })}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        notifications.email ? 'bg-[#8F4C30]' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${
                          notifications.email ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-[#1C1917]">推送通知</h3>
                      <p className="text-xs text-gray-500">接收浏览器推送通知</p>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, push: !notifications.push })}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        notifications.push ? 'bg-[#8F4C30]' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${
                          notifications.push ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-[#1C1917]">营销邮件</h3>
                      <p className="text-xs text-gray-500">接收促销活动和优惠信息</p>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, marketing: !notifications.marketing })}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        notifications.marketing ? 'bg-[#8F4C30]' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${
                          notifications.marketing ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-sm font-medium text-[#1C1917] mb-6">隐私设置</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-[#1C1917]">公开个人资料</h3>
                      <p className="text-xs text-gray-500">允许其他用户查看您的个人资料</p>
                    </div>
                    <span className="text-xs text-green-600 font-medium">已开启</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-[#1C1917]">活动状态</h3>
                      <p className="text-xs text-gray-500">显示您的在线状态</p>
                    </div>
                    <span className="text-xs text-green-600 font-medium">已开启</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-[#1C1917]">收藏可见性</h3>
                      <p className="text-xs text-gray-500">允许其他用户查看您的收藏</p>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">已关闭</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
