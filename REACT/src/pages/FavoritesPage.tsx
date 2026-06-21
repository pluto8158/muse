import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { favoriteArtworks, type Artwork } from '../data/artworks';

const FavoritesPage = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [artworks, setArtworks] = useState<Artwork[]>(favoriteArtworks);

  const handleRemove = (id: string) => {
    setArtworks(artworks.filter(a => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-xl md:text-2xl font-medium text-[#1C1917] mb-6">我的收藏</h1>

        {artworks.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">favorite</span>
            <p className="text-sm text-gray-500 mb-4">还没有收藏任何艺术品</p>
            <button
              onClick={() => navigate('/discover')}
              className="px-6 py-2.5 text-sm font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors"
            >
              去发�?
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artworks.map((artwork) => (
              <div
                key={artwork.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
              >
                <div className="relative">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-auto"
                    onClick={() => navigate(`/artwork/${artwork.id}`)}
                    style={{ cursor: 'pointer' }}
                  />
                  <button
                    onClick={() => handleRemove(artwork.id)}
                    className="absolute top-3 right-3 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
                <div className="p-4">
                  <h3
                    className="text-sm font-medium text-[#1C1917] mb-1 cursor-pointer hover:text-[#8F4C30] transition-colors"
                    onClick={() => navigate(`/artwork/${artwork.id}`)}
                  >
                    {artwork.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{artwork.artist}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#8F4C30]">{artwork.price}</span>
                    <button
                      onClick={() => addItem(artwork)}
                      className="px-4 py-1.5 text-xs font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors"
                    >
                      加入购物�?
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
