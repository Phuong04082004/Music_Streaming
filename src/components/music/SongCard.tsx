import React from 'react';
import { Play, Pause, Heart, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Song } from '@/types/music';
import { usePlayer } from '@/context/PlayerContext';
import { cn } from '@/lib/utils';

interface SongCardProps {
  song: Song;
  songs?: Song[];
  index?: number;
  variant?: 'default' | 'compact';
}

const SongCard: React.FC<SongCardProps> = ({ song, songs, index = 0, variant = 'default' }) => {
  const { currentSong, isPlaying, playSong, playQueue, togglePlay } = usePlayer();
  const isCurrentSong = currentSong?.id === song.id;

  const handlePlay = () => {
    if (isCurrentSong) {
      togglePlay();
    } else if (songs) {
      playQueue(songs, index);
    } else {
      playSong(song);
    }
  };

  if (variant === 'compact') {
    return (
      <div
        className={cn(
          'flex items-center gap-3 p-2 rounded-lg group hover:bg-secondary/50 transition-colors cursor-pointer',
          isCurrentSong && 'bg-primary/10'
        )}
        onClick={handlePlay}
      >
        <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
          <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            {isCurrentSong && isPlaying ? (
              <Pause className="w-5 h-5 text-foreground" />
            ) : (
              <Play className="w-5 h-5 text-foreground ml-0.5" />
            )}
          </div>
          {isCurrentSong && isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center gap-0.5">
              <span className="playing-bar w-0.5 bg-primary rounded-full" />
              <span className="playing-bar w-0.5 bg-primary rounded-full" />
              <span className="playing-bar w-0.5 bg-primary rounded-full" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={cn('font-medium truncate', isCurrentSong && 'text-primary')}>
            {song.title}
          </h4>
          <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative rounded-xl overflow-hidden bg-card hover-card">
      <div className="relative aspect-square">
        <img
          src={song.cover}
          alt={song.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Heart className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            className="w-12 h-12 rounded-full gradient-bg hover:opacity-90"
            onClick={handlePlay}
          >
            {isCurrentSong && isPlaying ? (
              <Pause className="w-6 h-6 text-primary-foreground" />
            ) : (
              <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
            )}
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </div>
        {isCurrentSong && isPlaying && (
          <div className="absolute bottom-2 left-2 flex items-end gap-0.5 h-4">
            <span className="playing-bar w-1 bg-primary rounded-full" />
            <span className="playing-bar w-1 bg-primary rounded-full" />
            <span className="playing-bar w-1 bg-primary rounded-full" />
          </div>
        )}
      </div>
      <div className="p-3">
        <h4 className={cn('font-medium truncate', isCurrentSong && 'text-primary')}>
          {song.title}
        </h4>
        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
      </div>
    </div>
  );
};

export default SongCard;
