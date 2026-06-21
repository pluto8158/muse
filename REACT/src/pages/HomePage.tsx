import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { trendingArtworks, inspirationArtworks, featuredArtwork, type Artwork } from '../data/artworks';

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
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium text-[#1C1917] mb-1 truncate">{artwork.title}</h3>
        <p className="text-xs text-gray-500 mb-2">{artwork.artist}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#8F4C30]">{artwork.price}</span>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">favorite</span>
              {artwork.likes}
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">comment</span>
              {artwork.comments}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const handleArtworkClick = (id: string) => {
    navigate(`/artwork/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative h-[70vh] min-h-[400px]">
        <img
          src={featuredArtwork.image}
          alt={featuredArtwork.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative h-full flex flex-col justify-end pb-12 md:pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full">
            <span className="text-xs font-medium text-[#C87A5A] uppercase tracking-wider mb-3 block">
              本周精选
            </span>
            <h1 className="text-3xl md:text-5xl font-medium text-white mb-4">
              {featuredArtwork.title}
            </h1>
            <p className="text-sm md:text-base text-gray-200 mb-6 max-w-xl">
              {featuredArtwork.description.slice(0, 150)}...
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleArtworkClick(featuredArtwork.id)}
                className="px-6 py-2.5 text-sm font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors"
              >
                查看详情
              </button>
              <button
                onClick={() => addItem(featuredArtwork)}
                className="px-6 py-2.5 text-sm font-medium text-white bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg hover:bg-white/30 transition-colors"
              >
                加入购物车
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl md:text-2xl font-medium text-[#1C1917]">热门推荐</h2>
              <p className="text-sm text-gray-500 mt-1">最受收藏者喜爱的艺术品</p>
            </div>
            <button
              onClick={() => navigate('/discover')}
              className="text-sm font-medium text-[#8F4C30] hover:underline"
            >
              查看全部
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trendingArtworks.map((artwork) => (
              <div
                key={artwork.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleArtworkClick(artwork.id)}
              >
                <div className="relative aspect-square">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-xs font-medium text-[#1C1917] mb-1 truncate">{artwork.title}</h3>
                  <p className="text-xs text-gray-500 mb-1">{artwork.artist}</p>
                  <span className="text-xs font-medium text-[#8F4C30]">{artwork.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl md:text-2xl font-medium text-[#1C1917]">灵感探索</h2>
              <p className="text-sm text-gray-500 mt-1">发现独特的艺术视角</p>
            </div>
            <button
              onClick={() => navigate('/discover')}
              className="text-sm font-medium text-[#8F4C30] hover:underline"
            >
              查看全部
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {inspirationArtworks.map((artwork) => (
              <div
                key={artwork.id}
                className="flex gap-4 bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => handleArtworkClick(artwork.id)}
              >
                <div className="w-28 h-28 md:w-36 md:h-36 flex-shrink-0">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-sm md:text-base font-medium text-[#1C1917] mb-1">{artwork.title}</h3>
                  <p className="text-xs md:text-sm text-gray-500 mb-2">{artwork.artist}</p>
                  <p className="text-xs text-gray-400 line-clamp-2">{artwork.description}</p>
                  <span className="text-sm font-medium text-[#8F4C30] mt-2">{artwork.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl md:text-2xl font-medium text-[#1C1917]">发现更多</h2>
              <p className="text-sm text-gray-500 mt-1">探索精选艺术品</p>
            </div>
          </div>

          <div className="masonry-grid">
            {trendingArtworks.concat(inspirationArtworks).map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                onClick={() => handleArtworkClick(artwork.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
