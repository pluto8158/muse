import { useState } from 'react';

const notifications = [
  {
    id: '1',
    type: 'like',
    title: '新的点赞',
    content: '用户 xxx 点赞了您的作品',
    time: '2分钟前',
    read: false,
  },
  {
    id: '2',
    type: 'comment',
    title: '新的评论',
    content: '用户 xxx 评论了您的作品："非常棒的作品！"',
    time: '15分钟前',
    read: false,
  },
  {
    id: '3',
    type: 'follow',
    title: '新的关注',
    content: '用户 xxx 关注了您',
    time: '1小时前',
    read: true,
  },
  {
    id: '4',
    type: 'order',
    title: '订单更新',
    content: '您的订单 #12345 已发货',
    time: '3小时前',
    read: true,
  },
  {
    id: '5',
    type: 'promotion',
    title: '限时优惠',
    content: '精选艺术品限时8折，快来选购！',
    time: '1天前',
    read: true,
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'like':
      return 'favorite';
    case 'comment':
      return 'comment';
    case 'follow':
      return 'person_add';
    case 'order':
      return 'shopping_bag';
    case 'promotion':
      return 'gift';
    default:
      return 'notifications';
  }
};

const NotificationsPage = () => {
  const [notifs, setNotifs] = useState(notifications);

  const markAllAsRead = () => {
    setNotifs(notifs.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifs(notifs.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl md:text-2xl font-medium text-[#1C1917]">通知</h1>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-sm text-[#8F4C30] hover:underline"
            >
              全部标为已读
            </button>
          )}
        </div>

        <div className="space-y-3">
          {notifs.map((notif) => (
            <div
              key={notif.id}
              className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer transition-colors ${
                notif.read ? 'opacity-70' : ''
              } hover:shadow-md`}
              onClick={() => markAsRead(notif.id)}
            >
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  notif.read ? 'bg-gray-100' : 'bg-[#E8DFD9]'
                }`}>
                  <span className={`material-symbols-outlined text-sm ${
                    notif.read ? 'text-gray-400' : 'text-[#8F4C30]'
                  }`}>
                    {getIcon(notif.type)}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className={`text-sm font-medium ${
                    notif.read ? 'text-gray-600' : 'text-[#1C1917]'
                  }`}>
                    {notif.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{notif.content}</p>
                  <p className="text-xs text-gray-400 mt-2">{notif.time}</p>
                </div>
                {!notif.read && (
                  <span className="w-2 h-2 bg-[#8F4C30] rounded-full flex-shrink-0 mt-2" />
                )}
              </div>
            </div>
          ))}
        </div>

        {notifs.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">notifications</span>
            <p className="text-sm text-gray-500">暂无通知</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
