import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import SongRow from '@/components/music/SongRow';
import { zingChartSongs } from '@/data/sampleSongs';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePlayer } from '@/context/PlayerContext';

const ZingChart: React.FC = () => {
  const { playQueue } = usePlayer();

  return (
    <MainLayout>
      <div className="p-6">
        {/* Header */}
        <div className="relative h-[200px] rounded-2xl overflow-hidden mb-8 bg-gradient-to-r from-primary/40 to-accent/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.1),transparent)]" />
          <div className="absolute inset-0 flex items-center px-8">
            <div className="flex items-center gap-6">
              <h1 className="text-6xl font-black gradient-text">#zingchart</h1>
              <Button
                size="icon"
                className="w-14 h-14 rounded-full gradient-bg hover:opacity-90"
                onClick={() => playQueue(zingChartSongs)}
              >
                <Play className="w-7 h-7 text-primary-foreground ml-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Song List */}
        <div className="space-y-1">
          {zingChartSongs.map((song, index) => (
            <SongRow
              key={song.id}
              song={song}
              songs={zingChartSongs}
              index={index}
              showRank
            />
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default ZingChart;
