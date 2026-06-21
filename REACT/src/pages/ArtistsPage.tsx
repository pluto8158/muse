import { useNavigate } from 'react-router-dom';
import { trendingArtworks, inspirationArtworks, discoverArtworks } from '../data/artworks';

const artists = [
  { id: '1', name: '林子涵', avatar: 'L', followers: 12000, works: trendingArtworks.filter(a => a.artist === '林子涵') },
  { id: '2', name: '张伟博', avatar: 'Z', followers: 8500, works: trendingArtworks.filter(a => a.artist === '张伟博') },
  { id: '3', name: '王若男', avatar: 'W', followers: 15000, works: trendingArtworks.filter(a => a.artist === '王若男') },
  { id: '4', name: 'Sarah J. Miller', avatar: 'S', followers: 9800, works: inspirationArtworks.filter(a => a.artist === 'Sarah J. Miller') },
  { id: '5', name: 'CHEN WEI', avatar: 'C', followers: 22000, works: discoverArtworks.filter(a => a.artist === 'CHEN WEI') },
  { id: '6', name: 'ARTHUR J.', avatar: 'A', followers: 18000, works: discoverArtworks.filter(a => a.artist === 'ARTHUR J.') },
];

const ArtistsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-xl md:text-2xl font-medium text-[#1C1917] mb-6">艺术家</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.map((artist) => (
            <div
              key={artist.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-[#E8DFD9] rounded-full flex items-center justify-center">
                    <span className="text-lg font-medium text-[#8F4C30]">{artist.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <h3
                      className="text-sm font-medium text-[#1C1917] cursor-pointer hover:text-[#8F4C30] transition-colors"
                      onClick={() => navigate(`/artist/${artist.id}`)}
                    >
                      {artist.name}
                    </h3>
                    <p className="text-xs text-gray-500">{artist.followers.toLocaleString()} 粉丝</p>
                  </div>
                  <button className="px-4 py-1.5 text-xs font-medium text-white bg-[#8F4C30] rounded-lg hover:bg-[#7A3D28] transition-colors">
                    关注
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {artist.works.slice(0, 3).map((work) => (
                    <div
                      key={work.id}
                      className="aspect-square rounded-lg overflow-hidden cursor-pointer"
                      onClick={() => navigate(`/artwork/${work.id}`)}
                    >
                      <img
                        src={work.image}
                        alt={work.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                  {artist.works.length > 3 && (
                    <div
                      className="aspect-square rounded-lg bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
                      onClick={() => navigate(`/artist/${artist.id}`)}
                    >
                      <span className="text-xs text-gray-500">+{artist.works.length - 3}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArtistsPage;
