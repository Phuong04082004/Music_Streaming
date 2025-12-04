import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import PlaylistCard from '@/components/music/PlaylistCard';
import { featuredPlaylists } from '@/data/sampleSongs';

const top100Categories = [
  { name: 'Top 100 Nhạc Trẻ', playlists: featuredPlaylists.slice(0, 3) },
  { name: 'Top 100 Nhạc Trữ Tình', playlists: featuredPlaylists.slice(2, 5) },
  { name: 'Top 100 US-UK', playlists: featuredPlaylists.slice(1, 4) },
  { name: 'Top 100 K-Pop', playlists: featuredPlaylists.slice(0, 3) },
];

const Top100: React.FC = () => {
  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-8">Top 100</h1>

        {top100Categories.map((category) => (
          <section key={category.name} className="mb-10">
            <h2 className="text-xl font-bold mb-4">{category.name}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {category.playlists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </MainLayout>
  );
};

export default Top100;
