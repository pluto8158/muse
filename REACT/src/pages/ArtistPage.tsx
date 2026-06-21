import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { trendingArtworks, inspirationArtworks, discoverArtworks } from '../data/artworks';

const artists = [
  { id: '1', name: '林子涵', followers: 12000, works: trendingArtworks.filter(a => a.artist === '林子涵') },
  { id: '2', name: '张伟博', followers: 8500, works: trendingArtworks.filter(a => a.artist === '张伟博') },
  { id: '3', name: '王若男', followers: 15000, works: trendingArtworks.filter(a => a.artist === '王若男') },
  { id: '4', name: 'Sarah J. Miller', followers: 9800, works: inspirationArtworks.filter(a => a.artist === 'Sarah J. Miller') },
  { id: '5', name: 'CHEN WEI', followers: 22000, works: discoverArtworks.filter(a => a.artist === 'CHEN WEI') },
  { id: '6', name: 'ARTHUR J.', followers: 18000, works: discoverArtworks.filter(a => a.artist === 'ARTHUR J.') },
];

const ArtistPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const artist = artists.find(a => a.id === id);

  if (!artist) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">person_not_found</span>
          <p className="text-sm text-gray-500">艺术家不存在</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => navigate('/artists')}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#8F4C30] transition-colors mb-6"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            返回艺术家列表
          </button>

          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-[#E8DFD9] rounded-full flex items-center justify-center">
              <span className="text-2xl font-medium text-[#8F4C30]">{artist.name.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <h1 className="text-2xl font-medium text-[#1C1917]">{artist.name}</h1>
              <p className="text-sm text-gray-500 mt-1">{artist.followers.toLocaleString()} 粉丝</p>
              <div className="flex items-center gap-3 mt-4">
                <button className="px-6 py-2 text-sm font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors">
                  关注
                </button>
                <button className="px-6 py-2 text-sm font-medium text-[#1C1917] bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  发消息
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-sm font-medium text-[#1C1917] mb-6">{artist.works.length} 件作品</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {artist.works.map((work) => (
            <div
              key={work.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate(`/artwork/${work.id}`)}
            >
              <div className="relative aspect-square">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem(work);
                  }}
                  className="absolute bottom-3 right-3 px-3 py-1 text-xs font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors opacity-0 hover:opacity-100"
                >
                  加入购物车
                </button>
              </div>
              <div className="p-3">
                <h3 className="text-xs font-medium text-[#1C1917] mb-1 truncate">{work.title}</h3>
                <span className="text-xs font-medium text-[#8F4C30]">{work.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArtistPage;
