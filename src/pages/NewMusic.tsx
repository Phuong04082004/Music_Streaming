import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import SongRow from '@/components/music/SongRow';
import { sampleSongs } from '@/data/sampleSongs';
import { Play, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePlayer } from '@/context/PlayerContext';

const NewMusic: React.FC = () => {
  const { playQueue } = usePlayer();

  return (
    <MainLayout>
      <div className="p-6">
        {/* Header */}
        <div className="relative h-[200px] rounded-2xl overflow-hidden mb-8 bg-gradient-to-r from-green-500/40 to-teal-500/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.1),transparent)]" />
          <div className="absolute inset-0 flex items-center px-8">
            <div className="flex items-center gap-6">
              <Sparkles className="w-12 h-12 text-primary-foreground" />
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">BXH Nhạc Mới</h1>
                <p className="text-muted-foreground">Những bài hát mới nhất được cập nhật liên tục</p>
              </div>
              <Button
                size="icon"
                className="w-14 h-14 rounded-full gradient-bg hover:opacity-90 ml-4"
                onClick={() => playQueue(sampleSongs)}
              >
                <Play className="w-7 h-7 text-primary-foreground ml-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Song List */}
        <div className="space-y-1">
          {sampleSongs.map((song, index) => (
            <SongRow
              key={song.id}
              song={song}
              songs={sampleSongs}
              index={index}
              showRank
            />
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default NewMusic;
