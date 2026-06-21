import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { trendingArtworks, inspirationArtworks, discoverArtworks, type Artwork } from '../data/artworks';

const allArtworks = [...trendingArtworks, ...inspirationArtworks, ...discoverArtworks];

const SearchPage = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState<Artwork[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (query) {
      setIsSearching(true);
      setTimeout(() => {
        const filtered = allArtworks.filter(
          (a) =>
            a.title.toLowerCase().includes(query.toLowerCase()) ||
            a.artist.toLowerCase().includes(query.toLowerCase()) ||
            a.category.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
        setIsSearching(false);
      }, 300);
    } else {
      setResults(allArtworks);
    }
  }, [query]);

  const handleSearch = () => {
    setSearchParams({ q: query });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 h-12 px-4 text-sm bg-white border border-gray-200 rounded-xl focus:border-[#C87A5A] transition-colors"
              placeholder="搜索艺术品、艺术家、分类..."
            />
            <button
              onClick={handleSearch}
              className="px-6 py-3 text-sm font-medium text-white bg-[#8F4C30] rounded-xl hover:bg-[#7A3D28] transition-colors"
            >
              搜索
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl md:text-2xl font-medium text-[#1C1917]">
            {query ? `搜索结果: "${query}"` : '全部艺术品'}
          </h1>
          <p className="text-sm text-gray-500">
            {isSearching ? '搜索中...' : `${results.length} 件作品`}
          </p>
        </div>

        {isSearching ? (
          <div className="flex items-center justify-center py-16">
            <span className="material-symbols-outlined text-4xl text-gray-300 animate-spin">
              progress_activity
            </span>
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.map((artwork) => (
              <div
                key={artwork.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => navigate(`/artwork/${artwork.id}`)}
              >
                <div className="relative aspect-square">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem(artwork);
                    }}
                    className="absolute bottom-3 right-3 px-3 py-1 text-xs font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors opacity-0 hover:opacity-100"
                  >
                    加入购物车
                  </button>
                </div>
                <div className="p-3">
                  <h3 className="text-xs font-medium text-[#1C1917] mb-1 truncate">{artwork.title}</h3>
                  <p className="text-xs text-gray-500 mb-1">{artwork.artist}</p>
                  <span className="text-xs font-medium text-[#8F4C30]">{artwork.price}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">search_off</span>
            <p className="text-sm text-gray-500 mb-4">没有找到相关艺术品</p>
            <button
              onClick={() => {
                setQuery('');
                setSearchParams({});
              }}
              className="px-6 py-2.5 text-sm font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors"
            >
              查看全部艺术品
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
