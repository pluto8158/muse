import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { useAuth } from '../store/authStore';

interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  isDefault: boolean;
}

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [selectedPayment, setSelectedPayment] = useState('alipay');
  const [needInvoice, setNeedInvoice] = useState(false);
  const [invoiceData, setInvoiceData] = useState({
    title: '',
    taxNumber: '',
    email: '',
  });
  const [savedAddresses] = useState<Address[]>([
    {
      id: '1',
      name: '张三',
      phone: '138****8888',
      address: '北京市朝阳区建国路88号',
      city: '北京',
      zipCode: '100022',
      isDefault: true,
    },
  ]);
  const [selectedAddressId, setSelectedAddressId] = useState('1');
  const [showAddressForm, setShowAddressForm] = useState(false);

  const shippingFee = items.length > 0 ? 0 : 0;
  const subtotal = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    return sum + price * item.quantity;
  }, 0);
  const discount = couponDiscount;
  const total = subtotal + shippingFee - discount;

  useEffect(() => {
    if (savedAddresses.length > 0 && selectedAddressId) {
      const addr = savedAddresses.find(a => a.id === selectedAddressId);
      if (addr) {
        setFormData({
          name: addr.name,
          phone: addr.phone.replace('*', '1').replace('*', '8').replace('*', '8').replace('*', '8'),
          address: addr.address,
          city: addr.city,
          zipCode: addr.zipCode,
        });
      }
    }
  }, [selectedAddressId, savedAddresses]);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (items.length === 0 && !isOrderPlaced) {
    navigate('/cart');
    return null;
  }

  if (isOrderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-100 max-w-md w-full">
          <span className="material-symbols-outlined text-6xl text-green-500 mb-4">check_circle</span>
          <h1 className="text-xl font-medium text-[#1C1917] mb-2">订单提交成功</h1>
          <p className="text-sm text-gray-500 mb-2">订单号：{orderNumber}</p>
          <p className="text-sm text-gray-500 mb-6">感谢您的购买，我们将尽快为您安排发货</p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate('/')}
              className="w-full h-11 text-sm font-medium text-white bg-[#8F4C30] rounded-xl hover:bg-[#7A3D28] transition-colors"
            >
              返回首页
            </button>
            <button
              onClick={() => navigate('/favorites')}
              className="w-full h-11 text-sm font-medium text-[#1C1917] bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              查看我的收藏
            </button>
          </div>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = '请输入收货人姓名';
    if (!formData.phone.trim()) errors.phone = '请输入联系电话';
    else if (!/^1[3-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) errors.phone = '请输入正确的手机号';
    if (!formData.address.trim()) errors.address = '请输入详细地址';
    if (!formData.city.trim()) errors.city = '请输入城市';
    if (!formData.zipCode.trim()) errors.zipCode = '请输入邮政编码';
    else if (!/^\d{6}$/.test(formData.zipCode)) errors.zipCode = '请输入正确的邮政编码';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponApplied(false);
    if (couponCode.toUpperCase() === 'MUSE10') {
      setCouponDiscount(Math.round(subtotal * 0.1));
      setCouponApplied(true);
    } else if (couponCode.toUpperCase() === 'ART20') {
      setCouponDiscount(Math.round(subtotal * 0.2));
      setCouponApplied(true);
    } else if (couponCode) {
      setCouponError('优惠券码无效');
    }
  };

  const handleRemoveCoupon = () => {
    setCouponCode('');
    setCouponDiscount(0);
    setCouponApplied(false);
    setCouponError('');
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateForm()) {
        setStep(2);
      }
    } else if (step === 2) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const newOrderNumber = `MUSE${Date.now()}`;
    setOrderNumber(newOrderNumber);
    clearCart();
    setIsOrderPlaced(true);
    setIsSubmitting(false);
  };

  const formatPhone = (phone: string) => {
    return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#8F4C30] transition-colors mb-6"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          返回购物车
        </button>

        <h1 className="text-xl md:text-2xl font-medium text-[#1C1917] mb-6">确认订单</h1>

        <div className="flex items-center gap-4 mb-8">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[#8F4C30]' : 'text-gray-400'}`}>
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 1 ? 'bg-[#8F4C30] text-white' : 'bg-gray-200 text-gray-500'}`}>
              1
            </span>
            <span className="text-sm font-medium">确认订单</span>
          </div>
          <div className="flex-1 h-px bg-gray-200" />
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[#8F4C30]' : 'text-gray-400'}`}>
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 2 ? 'bg-[#8F4C30] text-white' : 'bg-gray-200 text-gray-500'}`}>
              2
            </span>
            <span className="text-sm font-medium">支付</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-medium text-[#1C1917]">收货地址</h2>
                    <button
                      onClick={() => setShowAddressForm(!showAddressForm)}
                      className="text-sm text-[#8F4C30] hover:underline"
                    >
                      {showAddressForm ? '收起' : '+ 新增收货地址'}
                    </button>
                  </div>

                  {showAddressForm && (
                    <div className="mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">收货人</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full h-10 px-3 text-sm bg-white border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                            placeholder="请输入姓名"
                          />
                          {formErrors.name && <p className="text-xs text-red-500 mt-1">{formErrors.name}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">联系电话</label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full h-10 px-3 text-sm bg-white border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                            placeholder="请输入手机号"
                          />
                          {formErrors.phone && <p className="text-xs text-red-500 mt-1">{formErrors.phone}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">详细地址</label>
                        <input
                          type="text"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full h-10 px-3 text-sm bg-white border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                          placeholder="请输入详细地址"
                        />
                        {formErrors.address && <p className="text-xs text-red-500 mt-1">{formErrors.address}</p>}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">城市</label>
                          <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="w-full h-10 px-3 text-sm bg-white border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                            placeholder="请输入城市"
                          />
                          {formErrors.city && <p className="text-xs text-red-500 mt-1">{formErrors.city}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">邮政编码</label>
                          <input
                            type="text"
                            value={formData.zipCode}
                            onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                            className="w-full h-10 px-3 text-sm bg-white border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                            placeholder="请输入邮编"
                          />
                          {formErrors.zipCode && <p className="text-xs text-red-500 mt-1">{formErrors.zipCode}</p>}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {savedAddresses.map((addr) => (
                      <div
                        key={addr.id}
                        onClick={() => {
                          setSelectedAddressId(addr.id);
                          setShowAddressForm(false);
                        }}
                        className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                          selectedAddressId === addr.id
                            ? 'border-[#8F4C30] bg-[#FDFBF9]'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-sm font-medium text-[#1C1917]">{addr.name}</span>
                              <span className="text-xs text-gray-500">{formatPhone(addr.phone)}</span>
                              {addr.isDefault && (
                                <span className="px-2 py-0.5 text-xs bg-[#E8DFD9] text-[#8F4C30] rounded">默认</span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500">{addr.city} {addr.address}</p>
                          </div>
                          <span className={`material-symbols-outlined text-lg ${selectedAddressId === addr.id ? 'text-[#8F4C30]' : 'text-gray-300'}`}>
                            {selectedAddressId === addr.id ? 'check_circle' : 'radio_button_unchecked'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-sm font-medium text-[#1C1917] mb-4">配送方式</h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-[#8F4C30] bg-[#FDFBF9]">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[#8F4C30]">local_shipping</span>
                        <div>
                          <p className="text-sm font-medium text-[#1C1917]">标准配送</p>
                          <p className="text-xs text-gray-500">预计 3-5 个工作日送达</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-[#8F4C30]">免费</span>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-gray-400">inventory_2</span>
                        <div>
                          <p className="text-sm font-medium text-gray-600">加急配送</p>
                          <p className="text-xs text-gray-400">预计 1-2 个工作日送达</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-400">¥50</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-sm font-medium text-[#1C1917] mb-4">支付方式</h2>
                <div className="space-y-3">
                  <div
                    onClick={() => setSelectedPayment('alipay')}
                    className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedPayment === 'alipay' ? 'border-[#8F4C30] bg-[#FDFBF9]' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💙</span>
                      <div>
                        <p className="text-sm font-medium text-[#1C1917]">支付宝</p>
                        <p className="text-xs text-gray-500">推荐有支付宝账户的用户使用</p>
                      </div>
                    </div>
                    <span className={`material-symbols-outlined text-lg ${selectedPayment === 'alipay' ? 'text-[#8F4C30]' : 'text-gray-300'}`}>
                      {selectedPayment === 'alipay' ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </div>

                  <div
                    onClick={() => setSelectedPayment('wechat')}
                    className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedPayment === 'wechat' ? 'border-[#8F4C30] bg-[#FDFBF9]' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🟢</span>
                      <div>
                        <p className="text-sm font-medium text-[#1C1917]">微信支付</p>
                        <p className="text-xs text-gray-500">推荐有微信账户的用户使用</p>
                      </div>
                    </div>
                    <span className={`material-symbols-outlined text-lg ${selectedPayment === 'wechat' ? 'text-[#8F4C30]' : 'text-gray-300'}`}>
                      {selectedPayment === 'wechat' ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </div>

                  <div
                    onClick={() => setSelectedPayment('card')}
                    className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedPayment === 'card' ? 'border-[#8F4C30] bg-[#FDFBF9]' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-2xl text-gray-600">credit_card</span>
                      <div>
                        <p className="text-sm font-medium text-[#1C1917]">银行卡支付</p>
                        <p className="text-xs text-gray-500">支持多家银行借记卡和信用卡</p>
                      </div>
                    </div>
                    <span className={`material-symbols-outlined text-lg ${selectedPayment === 'card' ? 'text-[#8F4C30]' : 'text-gray-300'}`}>
                      {selectedPayment === 'card' ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={needInvoice}
                      onChange={(e) => setNeedInvoice(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-[#8F4C30]"
                    />
                    <span className="text-sm text-[#1C1917]">需要开具发票</span>
                  </label>

                  {needInvoice && (
                    <div className="mt-4 space-y-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">发票抬头</label>
                        <input
                          type="text"
                          value={invoiceData.title}
                          onChange={(e) => setInvoiceData({ ...invoiceData, title: e.target.value })}
                          className="w-full h-10 px-3 text-sm bg-white border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                          placeholder="请输入发票抬头"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">税号</label>
                        <input
                          type="text"
                          value={invoiceData.taxNumber}
                          onChange={(e) => setInvoiceData({ ...invoiceData, taxNumber: e.target.value })}
                          className="w-full h-10 px-3 text-sm bg-white border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                          placeholder="请输入统一社会信用代码"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">接收邮箱</label>
                        <input
                          type="email"
                          value={invoiceData.email}
                          onChange={(e) => setInvoiceData({ ...invoiceData, email: e.target.value })}
                          className="w-full h-10 px-3 text-sm bg-white border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
                          placeholder="请输入邮箱地址"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-sm font-medium text-[#1C1917] mb-4">订单商品</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div
                      className="w-20 h-20 flex-shrink-0 cursor-pointer"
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
                        <span className="text-xs text-gray-400">x{item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-sm font-medium text-[#1C1917] mb-4">订单摘要</h2>

              {step === 1 && (
                <div className="mb-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value);
                        setCouponError('');
                      }}
                      disabled={couponApplied}
                      placeholder="输入优惠码"
                      className="flex-1 h-10 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors disabled:opacity-60"
                    />
                    {!couponApplied ? (
                      <button
                        onClick={handleApplyCoupon}
                        className="px-4 h-10 text-sm font-medium text-[#8F4C30] bg-[#FDFBF9] border border-[#8F4C30] rounded-lg hover:bg-[#E8DFD9] transition-colors"
                      >
                        使用
                      </button>
                    ) : (
                      <button
                        onClick={handleRemoveCoupon}
                        className="px-4 h-10 text-sm font-medium text-gray-500 hover:text-gray-700"
                      >
                        移除
                      </button>
                    )}
                  </div>
                  {couponError && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
                  {couponApplied && <p className="text-xs text-green-600 mt-1">优惠码已成功使用</p>}
                  <p className="text-xs text-gray-400 mt-2">试试 MUSE10 或 ART20</p>
                </div>
              )}

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">商品小计</span>
                  <span className="text-[#1C1917]">¥{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">运费</span>
                  <span className="text-[#1C1917]">{shippingFee === 0 ? '免费' : `¥${shippingFee}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">优惠</span>
                    <span className="text-green-600">-¥{discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#1C1917]">应付总额</span>
                  <span className="text-xl font-medium text-[#8F4C30]">¥{total.toLocaleString()}</span>
                </div>
              </div>

              {step === 1 && (
                <button
                  onClick={handleNextStep}
                  className="w-full h-11 text-sm font-medium text-white bg-[#8F4C30] rounded-xl hover:bg-[#7A3D28] transition-colors"
                >
                  提交订单
                </button>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <button
                    onClick={() => setStep(1)}
                    className="w-full h-11 text-sm font-medium text-[#1C1917] bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    返回修改
                  </button>
                  <button
                    onClick={handleNextStep}
                    disabled={isSubmitting}
                    className="w-full h-11 text-sm font-medium text-white bg-[#8F4C30] rounded-xl hover:bg-[#7A3D28] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? '提交中...' : `确认支付 ¥${total.toLocaleString()}`}
                  </button>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-sm text-gray-400 mt-0.5">verified_user</span>
                  <p className="text-xs text-gray-500">
                    您的支付安全由 MUSE 保障，我们不会保存您的支付信息
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
