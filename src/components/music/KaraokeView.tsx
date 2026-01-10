import React, { useState, useEffect, useMemo } from 'react';
import {
  Maximize2,
  Minimize2,
  Settings,
  ChevronDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { usePlayer } from '@/context/PlayerContext';
import { useLyrics } from '@/hooks/useLyrics';
import { cn } from '@/lib/utils';

interface KaraokeViewProps {
  isOpen: boolean;
  onClose: () => void;
}

const formatTime = (seconds: number): string => {
  if (isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const KaraokeView: React.FC<KaraokeViewProps> = ({ isOpen, onClose }) => {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    shuffle,
    repeat,
    queue,
    togglePlay,
    nextSong,
    prevSong,
    seek,
    toggleShuffle,
    toggleRepeat,
    playSong,
  } = usePlayer();

  const [activeTab, setActiveTab] = useState<string>('lyrics');
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sử dụng hook mới để fetch lyrics từ file .lrc theo slug
  const { lyrics, isLoading, error } = useLyrics(currentSong?.lyricsSlug);

  // Find current lyric index based on time
  const currentLyricIndex = useMemo(() => {
    if (!lyrics.length) return -1;
    for (let i = lyrics.length - 1; i >= 0; i--) {
      if (currentTime >= lyrics[i].time) {
        return i;
      }
    }
    return 0;
  }, [lyrics, currentTime]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (!isOpen || !currentSong) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950 flex flex-col">
      {/* Header with tabs */}
      <div className="flex items-center justify-center pt-6 pb-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
          <TabsList className="bg-white/10 backdrop-blur-sm">
            <TabsTrigger value="playlist" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6">
              Danh sách phát
            </TabsTrigger>
            <TabsTrigger value="karaoke" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6">
              Karaoke
            </TabsTrigger>
            <TabsTrigger value="lyrics" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6">
              Lời bài hát
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Control buttons */}
        <div className="absolute right-6 top-6 flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10" onClick={toggleFullscreen}>
            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </Button>
          <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10">
            <Settings className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10" onClick={onClose}>
            <ChevronDown className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden px-8 pb-4">
        {/* Left side - Album cover */}
        <div className="w-1/2 flex items-center justify-center p-8">
          <div className="relative">
            <img
              src={currentSong.cover}
              alt={currentSong.title}
              className={cn(
                "w-[400px] h-[400px] rounded-2xl object-cover shadow-2xl",
                isPlaying && "animate-pulse"
              )}
            />
            <div className="absolute inset-0 rounded-2xl ring-2 ring-white/20" />
          </div>
        </div>

        {/* Right side - Lyrics/Playlist/Karaoke */}
        <div className="w-1/2 flex flex-col justify-center p-8">
          {activeTab === 'lyrics' && (
            <ScrollArea className="h-[400px]">
              <div className="space-y-4 pr-6">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 text-primary animate-spin" />
                  </div>
                ) : lyrics.length === 0 ? (
                  <p className="text-white/50 text-xl text-center">
                    {error || 'Chưa có lời cho bài hát này'}
                  </p>
                ) : (
                  lyrics.map((line, index) => (
                    <p
                      key={index}
                      className={cn(
                        "text-2xl font-medium transition-all duration-300 cursor-pointer hover:text-white/80",
                        index === currentLyricIndex
                          ? "text-primary text-3xl font-bold"
                          : index < currentLyricIndex
                          ? "text-white/40"
                          : "text-white/70"
                      )}
                      onClick={() => seek(line.time)}
                    >
                      {line.text}
                    </p>
                  ))
                )}
              </div>
            </ScrollArea>
          )}

          {activeTab === 'karaoke' && (
            <div className="flex flex-col items-center justify-center h-[400px] space-y-8">
              {isLoading ? (
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              ) : lyrics.length === 0 ? (
                <p className="text-white/50 text-xl">{error || 'Chưa có lời cho bài hát này'}</p>
              ) : (
                <>
                  {/* Previous line */}
                  <p className="text-white/30 text-xl">
                    {currentLyricIndex > 0 ? lyrics[currentLyricIndex - 1]?.text : ''}
                  </p>
                  {/* Current line */}
                  <p className="text-primary text-4xl font-bold text-center animate-pulse">
                    {lyrics[currentLyricIndex]?.text || '♪ ♪ ♪'}
                  </p>
                  {/* Next line */}
                  <p className="text-white/60 text-2xl">
                    {lyrics[currentLyricIndex + 1]?.text || ''}
                  </p>
                  {/* Future line */}
                  <p className="text-white/30 text-xl">
                    {lyrics[currentLyricIndex + 2]?.text || ''}
                  </p>
                </>
              )}
            </div>
          )}

          {activeTab === 'playlist' && (
            <ScrollArea className="h-[400px]">
              <div className="space-y-2 pr-4">
                {queue.length === 0 ? (
                  <p className="text-white/50 text-center py-8">Chưa có bài hát trong danh sách</p>
                ) : (
                  queue.map((song, index) => (
                    <div
                      key={`${song.id}-${index}`}
                      onClick={() => playSong(song)}
                      className={cn(
                        "flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all",
                        currentSong?.id === song.id
                          ? "bg-white/20"
                          : "hover:bg-white/10"
                      )}
                    >
                      <img
                        src={song.cover}
                        alt={song.title}
                        className="w-14 h-14 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          "font-medium truncate",
                          currentSong?.id === song.id ? "text-primary" : "text-white"
                        )}>
                          {song.title}
                        </p>
                        <p className="text-sm text-white/60 truncate">{song.artist}</p>
                      </div>
                      {currentSong?.id === song.id && isPlaying && (
                        <div className="flex items-center gap-0.5">
                          <span className="w-1 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1 h-6 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          )}
        </div>
      </div>

      {/* Bottom player */}
      <div className="px-8 pb-8">
        {/* Song info */}
        <div className="text-center mb-4">
          <h3 className="text-white font-medium">{currentSong.title}</h3>
          <p className="text-white/60 text-sm">{currentSong.artist}</p>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-4 max-w-2xl mx-auto mb-4">
          <span className="text-white/60 text-sm w-12 text-right">{formatTime(currentTime)}</span>
          <Slider
            value={[currentTime]}
            max={duration || 100}
            step={1}
            onValueChange={(value) => seek(value[0])}
            className="flex-1"
          />
          <span className="text-white/60 text-sm w-12">{formatTime(duration)}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <Button
            variant="ghost"
            size="icon"
            className={cn("text-white/70 hover:text-white hover:bg-white/10", shuffle && "text-primary")}
            onClick={toggleShuffle}
          >
            <Shuffle className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10" onClick={prevSong}>
            <SkipBack className="w-6 h-6" />
          </Button>
          <Button
            size="icon"
            className="w-14 h-14 rounded-full bg-white text-slate-900 hover:bg-white/90"
            onClick={togglePlay}
          >
            {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
          </Button>
          <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10" onClick={nextSong}>
            <SkipForward className="w-6 h-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn("text-white/70 hover:text-white hover:bg-white/10", repeat !== 'none' && "text-primary")}
            onClick={toggleRepeat}
          >
            {repeat === 'one' ? <Repeat1 className="w-5 h-5" /> : <Repeat className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default KaraokeView;
