import React from 'react';
import { Play, Pause, Heart, MoreHorizontal, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Song } from '@/types/music';
import { usePlayer } from '@/context/PlayerContext';
import { cn } from '@/lib/utils';

interface SongRowProps {
  song: Song;
  songs?: Song[];
  index: number;
  showRank?: boolean;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const formatPlays = (plays?: number): string => {
  if (!plays) return '0';
  if (plays >= 1000000) return `${(plays / 1000000).toFixed(1)}M`;
  if (plays >= 1000) return `${(plays / 1000).toFixed(0)}K`;
  return plays.toString();
};

const SongRow: React.FC<SongRowProps> = ({ song, songs, index, showRank = false }) => {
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

  const getRankColor = (rank: number) => {
    if (rank === 0) return 'text-[#4a90d9]';
    if (rank === 1) return 'text-[#50e3c2]';
    if (rank === 2) return 'text-[#e35050]';
    return 'text-muted-foreground';
  };

  return (
    <div
      className={cn(
        'flex items-center gap-4 p-3 rounded-lg group hover:bg-secondary/50 transition-colors',
        isCurrentSong && 'bg-primary/10'
      )}
    >
      {/* Rank or Number */}
      <div className="w-12 flex items-center justify-center">
        {showRank ? (
          <span className={cn('text-3xl font-black', getRankColor(index))}>
            {index + 1}
          </span>
        ) : (
          <span className="text-muted-foreground group-hover:hidden">{index + 1}</span>
        )}
        {!showRank && (
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 hidden group-hover:flex"
            onClick={handlePlay}
          >
            {isCurrentSong && isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </Button>
        )}
      </div>

      {/* Song Info */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="relative w-10 h-10 rounded overflow-hidden flex-shrink-0">
          <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
          {showRank && (
            <div
              className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer"
              onClick={handlePlay}
            >
              {isCurrentSong && isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </div>
          )}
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

      {/* Album */}
      <div className="w-[200px] hidden lg:block">
        <span className="text-sm text-muted-foreground truncate">{song.album || '-'}</span>
      </div>

      {/* Plays */}
      {showRank && (
        <div className="w-[100px] hidden md:block">
          <span className="text-sm text-muted-foreground">{formatPlays(song.plays)}</span>
        </div>
      )}

      {/* Duration */}
      <div className="w-[60px] text-right">
        <span className="text-sm text-muted-foreground">{formatTime(song.duration)}</span>
      </div>

      {/* Actions */}
      <div className="w-[80px] flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="icon" className="w-8 h-8">
          <Heart className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="w-8 h-8">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default SongRow;
