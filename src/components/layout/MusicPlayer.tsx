import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Repeat1,
  Shuffle,
  Volume2,
  VolumeX,
  Heart,
  MoreHorizontal,
  Mic2,
  ListMusic,
  ChevronUp,
  ChevronDown,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { usePlayer } from '@/context/PlayerContext';
import { cn } from '@/lib/utils';
import KaraokeView from '@/components/music/KaraokeView';

const formatTime = (seconds: number): string => {
  if (isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const MusicPlayer: React.FC = () => {
  const {
    currentSong,
    isPlaying,
    volume,
    currentTime,
    duration,
    shuffle,
    repeat,
    isMinimized,
    queue,
    togglePlay,
    nextSong,
    prevSong,
    seek,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    closePlayer,
    toggleMinimize,
    playSong,
  } = usePlayer();

  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(volume);
  const [showQueue, setShowQueue] = useState(false);
  const [showKaraoke, setShowKaraoke] = useState(false);

  const handleMute = () => {
    if (isMuted) {
      setVolume(prevVolume);
    } else {
      setPrevVolume(volume);
      setVolume(0);
    }
    setIsMuted(!isMuted);
  };

  if (!currentSong) {
    return null;
  }

  // Minimized view
  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 bg-card border border-border rounded-xl shadow-lg p-3 flex items-center gap-3 z-50">
        <img
          src={currentSong.cover}
          alt={currentSong.title}
          className="w-12 h-12 rounded-lg object-cover"
        />
        <div className="min-w-0 max-w-[120px]">
          <p className="text-sm font-medium truncate">{currentSong.title}</p>
          <p className="text-xs text-muted-foreground truncate">{currentSong.artist}</p>
        </div>
        <Button
          size="icon"
          className="w-8 h-8 rounded-full gradient-bg"
          onClick={togglePlay}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-primary-foreground" />
          ) : (
            <Play className="w-4 h-4 text-primary-foreground ml-0.5" />
          )}
        </Button>
        <Button variant="ghost" size="icon" className="w-8 h-8" onClick={toggleMinimize}>
          <ChevronUp className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="w-8 h-8" onClick={closePlayer}>
          <X className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <>
    <KaraokeView isOpen={showKaraoke} onClose={() => setShowKaraoke(false)} />
    <div className="fixed bottom-0 left-0 right-0 h-[90px] bg-player-bg border-t border-border px-4 flex items-center z-50">
      {/* Song Info */}
      <div className="flex items-center gap-3 w-[300px]">
        <div className="relative">
          <img
            src={currentSong.cover}
            alt={currentSong.title}
            className={cn(
              'w-16 h-16 rounded-lg object-cover',
              isPlaying && 'animate-pulse-glow'
            )}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground truncate">{currentSong.title}</h4>
          <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="w-8 h-8">
            <Heart className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex-1 flex flex-col items-center max-w-[600px] mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <Button
            variant="ghost"
            size="icon"
            className={cn('w-8 h-8', shuffle && 'text-primary')}
            onClick={toggleShuffle}
          >
            <Shuffle className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8" onClick={prevSong}>
            <SkipBack className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            className="w-10 h-10 rounded-full gradient-bg hover:opacity-90"
            onClick={togglePlay}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-primary-foreground" />
            ) : (
              <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
            )}
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8" onClick={nextSong}>
            <SkipForward className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn('w-8 h-8', repeat !== 'none' && 'text-primary')}
            onClick={toggleRepeat}
          >
            {repeat === 'one' ? <Repeat1 className="w-4 h-4" /> : <Repeat className="w-4 h-4" />}
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex items-center gap-3">
          <span className="text-xs text-muted-foreground w-10 text-right">
            {formatTime(currentTime)}
          </span>
          <Slider
            value={[currentTime]}
            max={duration || 100}
            step={1}
            onValueChange={(value) => seek(value[0])}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-10">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Volume & Extra Controls */}
      <div className="flex items-center gap-3 w-[300px] justify-end">
        <Button variant="ghost" size="icon" className={cn("w-8 h-8", showKaraoke && "text-primary")} onClick={() => setShowKaraoke(true)}>
          <Mic2 className="w-4 h-4" />
        </Button>
        <Sheet open={showQueue} onOpenChange={setShowQueue}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className={cn("w-8 h-8", showQueue && "text-primary")}>
              <ListMusic className="w-4 h-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[350px]">
            <SheetHeader>
              <SheetTitle>Danh sách phát ({queue.length} bài)</SheetTitle>
            </SheetHeader>
            <ScrollArea className="h-[calc(100vh-100px)] mt-4">
              <div className="space-y-2 pr-4">
                {queue.length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-8">
                    Chưa có bài hát trong danh sách
                  </p>
                ) : (
                  queue.map((song, index) => (
                    <div
                      key={`${song.id}-${index}`}
                      onClick={() => playSong(song)}
                      className={cn(
                        "flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-accent transition-colors",
                        currentSong?.id === song.id && "bg-accent"
                      )}
                    >
                      <img
                        src={song.cover}
                        alt={song.title}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          "text-sm font-medium truncate",
                          currentSong?.id === song.id && "text-primary"
                        )}>
                          {song.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {song.artist}
                        </p>
                      </div>
                      {currentSong?.id === song.id && isPlaying && (
                        <div className="w-4 h-4 flex items-center justify-center">
                          <span className="w-1 h-3 bg-primary rounded-full animate-pulse" />
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="w-8 h-8" onClick={handleMute}>
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </Button>
          <Slider
            value={[volume * 100]}
            max={100}
            step={1}
            onValueChange={(value) => setVolume(value[0] / 100)}
            className="w-24"
          />
        </div>
        <Button variant="ghost" size="icon" className="w-8 h-8" onClick={toggleMinimize}>
          <ChevronDown className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="w-8 h-8 hover:text-destructive" onClick={closePlayer}>
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
    </>
  );
};

export default MusicPlayer;
