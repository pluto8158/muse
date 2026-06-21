import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { discoverArtworks, type Artwork } from '../data/artworks';

const categories = ['全部', '抽象', '绘画', '摄影', '雕塑', '插画', '3D设计', '生成艺术'];

const ArtworkCard = ({ artwork, onClick }: { artwork: Artwork; onClick: () => void }) => {
  const { addItem } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(artwork);
  };

  return (
    <div
      className="masonry-item bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="relative aspect-auto">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-auto object-cover"
        />
        <div className={`absolute inset-0 bg-black/20 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={handleAddToCart}
            className="px-6 py-2 text-sm font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors"
          >
            加入购物车
          </button>
        </div>
        <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium text-white bg-black/50 rounded-md">
          {artwork.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium text-[#1C1917] mb-1">{artwork.title}</h3>
        <p className="text-xs text-gray-500 mb-2">{artwork.artist}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#8F4C30]">{artwork.price}</span>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">favorite</span>
              {artwork.likes}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const DiscoverPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [sortBy, setSortBy] = useState('popular');

  const filteredArtworks = selectedCategory === '全部'
    ? discoverArtworks
    : discoverArtworks.filter(a => a.category === selectedCategory);

  const sortedArtworks = [...filteredArtworks].sort((a, b) => {
    if (sortBy === 'popular') return b.likes - a.likes;
    if (sortBy === 'latest') return b.year.localeCompare(a.year);
    if (sortBy === 'price-asc') return parseFloat(a.price.replace(/[^0-9.]/g, '')) - parseFloat(b.price.replace(/[^0-9.]/g, ''));
    if (sortBy === 'price-desc') return parseFloat(b.price.replace(/[^0-9.]/g, '')) - parseFloat(a.price.replace(/[^0-9.]/g, ''));
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-[#8F4C30] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">排序:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:border-[#C87A5A] transition-colors"
              >
                <option value="popular">最受欢迎</option>
                <option value="latest">最新发布</option>
                <option value="price-asc">价格从低到高</option>
                <option value="price-desc">价格从高到低</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl md:text-2xl font-medium text-[#1C1917]">发现艺术品</h1>
            <p className="text-sm text-gray-500">{sortedArtworks.length} 件作品</p>
          </div>

          {sortedArtworks.length > 0 ? (
            <div className="masonry-grid">
              {sortedArtworks.map((artwork) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  onClick={() => navigate(`/artwork/${artwork.id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">image_not_supported</span>
              <p className="text-sm text-gray-500">该分类下暂无艺术品</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiscoverPage;
