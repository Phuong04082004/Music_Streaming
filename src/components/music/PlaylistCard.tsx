import React from 'react';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Playlist } from '@/types/music';
import { usePlayer } from '@/context/PlayerContext';
import { Link } from 'react-router-dom';

interface PlaylistCardProps {
  playlist: Playlist;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({ playlist }) => {
  const { playQueue } = usePlayer();

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    playQueue(playlist.songs);
  };

  return (
    <Link to={`/playlist/${playlist.id}`}>
      <div className="group relative rounded-xl overflow-hidden bg-card hover-card cursor-pointer">
        <div className="relative aspect-square">
          <img
            src={playlist.cover}
            alt={playlist.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <Button
            size="icon"
            className="absolute bottom-4 right-4 w-12 h-12 rounded-full gradient-bg hover:opacity-90 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all"
            onClick={handlePlay}
          >
            <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
          </Button>
        </div>
        <div className="p-3">
          <h4 className="font-medium truncate">{playlist.name}</h4>
          <p className="text-sm text-muted-foreground truncate">{playlist.description}</p>
        </div>
      </div>
    </Link>
  );
};

export default PlaylistCard;
