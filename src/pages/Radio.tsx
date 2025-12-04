import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { sampleSongs } from '@/data/sampleSongs';
import { Radio as RadioIcon, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePlayer } from '@/context/PlayerContext';

const radioStations = [
  {
    id: 'r1',
    name: 'V-Pop Radio',
    description: 'Nhạc Việt Nam hay nhất',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    listeners: 1234,
  },
  {
    id: 'r2',
    name: 'US-UK Radio',
    description: 'Nhạc quốc tế trending',
    cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop',
    listeners: 2567,
  },
  {
    id: 'r3',
    name: 'K-Pop Radio',
    description: 'Nhạc Hàn Quốc hot',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop',
    listeners: 3890,
  },
  {
    id: 'r4',
    name: 'Chill Radio',
    description: 'Nhạc thư giãn, làm việc',
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    listeners: 1567,
  },
];

const Radio: React.FC = () => {
  const { playQueue } = usePlayer();

  const handlePlayRadio = () => {
    // Shuffle songs for radio effect
    const shuffled = [...sampleSongs].sort(() => Math.random() - 0.5);
    playQueue(shuffled);
  };

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <RadioIcon className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Radio</h1>
        </div>

        {/* Live Stations */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Đài Phát Trực Tiếp</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {radioStations.map((station) => (
              <div
                key={station.id}
                className="group relative rounded-xl overflow-hidden bg-card hover-card cursor-pointer"
                onClick={handlePlayRadio}
              >
                <div className="relative aspect-square">
                  <img
                    src={station.cover}
                    alt={station.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  
                  {/* Live Badge */}
                  <div className="absolute top-3 left-3 px-2 py-1 bg-destructive rounded text-xs font-medium text-destructive-foreground flex items-center gap-1">
                    <span className="w-2 h-2 bg-destructive-foreground rounded-full animate-pulse" />
                    LIVE
                  </div>

                  {/* Play Button */}
                  <Button
                    size="icon"
                    className="absolute bottom-4 right-4 w-12 h-12 rounded-full gradient-bg hover:opacity-90 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all"
                  >
                    <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
                  </Button>
                </div>
                <div className="p-3">
                  <h4 className="font-medium truncate">{station.name}</h4>
                  <p className="text-sm text-muted-foreground truncate">{station.description}</p>
                  <p className="text-xs text-primary mt-1">{station.listeners} đang nghe</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Podcast */}
        <section>
          <h2 className="text-xl font-bold mb-4">Podcast Nổi Bật</h2>
          <div className="text-center py-12 text-muted-foreground bg-card rounded-xl">
            <RadioIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Podcast sẽ được cập nhật sớm</p>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Radio;
