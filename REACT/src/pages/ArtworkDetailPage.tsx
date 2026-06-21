import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { detailArtwork, type Artwork } from '../data/artworks';

const ArtworkDetailPage = () => {
  useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [isLiked, setIsLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const artwork: Artwork = detailArtwork;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(artwork);
    }
    navigate('/cart');
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(artwork);
    }
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#8F4C30] transition-colors mb-6"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          返回
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-col">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <span className="text-xs font-medium text-[#8F4C30] uppercase tracking-wider mb-2 block">
                {artwork.category}
              </span>
              <h1 className="text-2xl font-medium text-[#1C1917] mb-2">{artwork.title}</h1>
              <p className="text-sm text-gray-500 mb-4">
                艺术�?{' '}
                <span
                  className="text-[#8F4C30] hover:underline cursor-pointer"
                  onClick={() => navigate(`/artist/${artwork.artistId}`)}
                >
                  {artwork.artist}
                </span>
              </p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-medium text-[#8F4C30]">{artwork.price}</span>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={`flex items-center gap-1 transition-colors ${
                      isLiked ? 'text-red-500' : 'hover:text-red-500'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">
                      {isLiked ? 'favorite' : 'favorite_border'}
                    </span>
                    {isLiked ? artwork.likes + 1 : artwork.likes}
                  </button>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">comment</span>
                    {artwork.comments}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-[#1C1917] mb-2">数量</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium text-[#1C1917] w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-11 text-sm font-medium text-white bg-[#8F4C30] rounded-xl hover:bg-[#7A3D28] transition-colors"
                >
                  加入购物�?
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 h-11 text-sm font-medium text-white bg-[#1C1917] rounded-xl hover:bg-gray-800 transition-colors"
                >
                  立即购买
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mt-6">
              <h2 className="text-sm font-medium text-[#1C1917] mb-4">作品详情</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-gray-500">年份</span>
                  <p className="text-sm font-medium text-[#1C1917]">{artwork.year}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-500">材质</span>
                  <p className="text-sm font-medium text-[#1C1917]">{artwork.medium}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-500">尺寸</span>
                  <p className="text-sm font-medium text-[#1C1917]">{artwork.size}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-500">分类</span>
                  <p className="text-sm font-medium text-[#1C1917]">{artwork.category}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mt-6">
              <h2 className="text-sm font-medium text-[#1C1917] mb-4">作品描述</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{artwork.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetailPage;
