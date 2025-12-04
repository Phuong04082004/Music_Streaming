import React from 'react';
import { useParams } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import SongRow from '@/components/music/SongRow';
import { featuredPlaylists } from '@/data/sampleSongs';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePlayer } from '@/context/PlayerContext';

const PlaylistDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { playQueue } = usePlayer();

  const playlist = featuredPlaylists.find((p) => p.id === id);

  if (!playlist) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-[60vh] text-muted-foreground">
          <p>Không tìm thấy playlist</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex gap-8 mb-8">
          <div className="w-[240px] h-[240px] rounded-xl overflow-hidden shadow-2xl">
            <img
              src={playlist.cover}
              alt={playlist.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-end">
            <span className="text-sm text-muted-foreground mb-2">Playlist</span>
            <h1 className="text-4xl font-bold mb-4">{playlist.name}</h1>
            <p className="text-muted-foreground mb-4">{playlist.description}</p>
            <div className="flex items-center gap-4">
              <Button
                className="gradient-bg hover:opacity-90"
                onClick={() => playQueue(playlist.songs)}
              >
                <Play className="w-5 h-5 mr-2" />
                Phát tất cả
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Song List */}
        <div className="space-y-1">
          {playlist.songs.map((song, index) => (
            <SongRow
              key={song.id}
              song={song}
              songs={playlist.songs}
              index={index}
            />
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default PlaylistDetail;
