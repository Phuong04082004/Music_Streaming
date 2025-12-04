import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { sampleSongs } from '@/data/sampleSongs';
import { Play, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const formatViews = (views: number): string => {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(0)}K`;
  return views.toString();
};

const MV: React.FC = () => {
  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-8">MV</h1>

        {/* Featured MV */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">MV Hot</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleSongs.slice(0, 6).map((song) => (
              <div key={song.id} className="group relative rounded-xl overflow-hidden bg-card hover-card cursor-pointer">
                <div className="relative aspect-video">
                  <img
                    src={song.cover}
                    alt={song.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      className="w-16 h-16 rounded-full gradient-bg hover:opacity-90"
                    >
                      <Play className="w-8 h-8 text-primary-foreground ml-1" />
                    </Button>
                  </div>

                  {/* Duration */}
                  <span className="absolute bottom-2 right-2 px-2 py-1 bg-background/80 rounded text-xs">
                    {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}
                  </span>
                </div>
                <div className="p-3">
                  <h4 className="font-medium truncate">{song.title}</h4>
                  <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <Eye className="w-3 h-3" />
                    <span>{formatViews(song.plays || 0)} lượt xem</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MV Mới */}
        <section>
          <h2 className="text-xl font-bold mb-4">MV Mới</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleSongs.slice(6, 12).map((song) => (
              <div key={song.id} className="group relative rounded-xl overflow-hidden bg-card hover-card cursor-pointer">
                <div className="relative aspect-video">
                  <img
                    src={song.cover}
                    alt={song.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      className="w-16 h-16 rounded-full gradient-bg hover:opacity-90"
                    >
                      <Play className="w-8 h-8 text-primary-foreground ml-1" />
                    </Button>
                  </div>

                  {/* Duration */}
                  <span className="absolute bottom-2 right-2 px-2 py-1 bg-background/80 rounded text-xs">
                    {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}
                  </span>
                </div>
                <div className="p-3">
                  <h4 className="font-medium truncate">{song.title}</h4>
                  <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <Eye className="w-3 h-3" />
                    <span>{formatViews(song.plays || 0)} lượt xem</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default MV;
