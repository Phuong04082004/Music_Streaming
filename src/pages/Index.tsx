import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Banner from '@/components/music/Banner';
import SongCard from '@/components/music/SongCard';
import PlaylistCard from '@/components/music/PlaylistCard';
import SongRow from '@/components/music/SongRow';
import { sampleSongs, featuredPlaylists, zingChartSongs } from '@/data/sampleSongs';
import { ChevronRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { usePlayer } from '@/context/PlayerContext';

const Index: React.FC = () => {
  const { playQueue } = usePlayer();

  return (
    <MainLayout>
      <div className="p-6 space-y-10">
        {/* Banner */}
        <Banner />

        {/* Gần Đây */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Gần Đây</h2>
            <Link to="/library" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
              Xem tất cả <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {sampleSongs.slice(0, 6).map((song, index) => (
              <SongCard key={song.id} song={song} songs={sampleSongs} index={index} />
            ))}
          </div>
        </section>

        {/* Playlist Nổi Bật */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Playlist Nổi Bật</h2>
            <Link to="/top100" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
              Xem tất cả <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {featuredPlaylists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>

        {/* #zingchart */}
        <section className="bg-gradient-to-b from-primary/20 to-transparent rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-bold gradient-text">#zingchart</h2>
              <Button
                size="icon"
                className="w-10 h-10 rounded-full gradient-bg hover:opacity-90"
                onClick={() => playQueue(zingChartSongs)}
              >
                <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
              </Button>
            </div>
            <Link to="/zingchart" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
              Xem tất cả <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-2">
            {zingChartSongs.slice(0, 5).map((song, index) => (
              <SongRow
                key={song.id}
                song={song}
                songs={zingChartSongs}
                index={index}
                showRank
              />
            ))}
          </div>
        </section>

        {/* Mới Phát Hành */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Mới Phát Hành</h2>
            <Link to="/new-music" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
              Xem tất cả <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {sampleSongs.slice(6, 12).map((song, index) => (
              <SongCard key={song.id} song={song} songs={sampleSongs} index={index + 6} />
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Index;
