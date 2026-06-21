import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';

const CartPage = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, clearCart, getTotal } = useCart();

  const total = getTotal();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-xl md:text-2xl font-medium text-[#1C1917] mb-6">购物车</h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">shopping_cart</span>
            <p className="text-sm text-gray-500 mb-4">购物车是空的</p>
            <button
              onClick={() => navigate('/discover')}
              className="px-6 py-2.5 text-sm font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors"
            >
              去逛逛
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-medium text-[#1C1917]">{items.length} 件商品</p>
                </div>
                <div className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4">
                      <div
                        className="w-24 h-24 flex-shrink-0 cursor-pointer"
                        onClick={() => navigate(`/artwork/${item.id}`)}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <h3
                          className="text-sm font-medium text-[#1C1917] mb-1 cursor-pointer hover:text-[#8F4C30] transition-colors"
                          onClick={() => navigate(`/artwork/${item.id}`)}
                        >
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">{item.artist}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#8F4C30]">{item.price}</span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                              >
                                -
                              </button>
                              <span className="text-sm font-medium text-[#1C1917] w-6 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                              >
                                +
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <span className="material-symbols-outlined text-sm">delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={clearCart}
                    className="text-sm text-gray-500 hover:text-red-500 transition-colors"
                  >
                    清空购物车
                  </button>
                  <button
                    onClick={() => navigate('/discover')}
                    className="text-sm text-[#8F4C30] hover:underline"
                  >
                    继续购物
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <h2 className="text-sm font-medium text-[#1C1917] mb-4">订单摘要</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">商品小计</span>
                    <span className="text-[#1C1917]">{total}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">运费</span>
                    <span className="text-[#1C1917]">¥0</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">优惠</span>
                    <span className="text-green-600">-¥0</span>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#1C1917]">总计</span>
                    <span className="text-xl font-medium text-[#8F4C30]">{total}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full h-11 text-sm font-medium text-white bg-[#8F4C30] rounded-xl hover:bg-[#7A3D28] transition-colors"
                >
                  去结算
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
