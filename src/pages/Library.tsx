import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import SongRow from '@/components/music/SongRow';
import PlaylistCard from '@/components/music/PlaylistCard';
import { sampleSongs, featuredPlaylists } from '@/data/sampleSongs';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePlayer } from '@/context/PlayerContext';

const Library: React.FC = () => {
  const { playQueue } = usePlayer();

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Thư Viện</h1>
        </div>

        <Tabs defaultValue="songs" className="w-full">
          <TabsList className="mb-6 bg-secondary">
            <TabsTrigger value="songs">Bài hát</TabsTrigger>
            <TabsTrigger value="playlists">Playlist</TabsTrigger>
            <TabsTrigger value="albums">Album</TabsTrigger>
          </TabsList>

          <TabsContent value="songs">
            <div className="flex items-center gap-4 mb-4">
              <Button
                className="gradient-bg hover:opacity-90"
                onClick={() => playQueue(sampleSongs)}
              >
                <Play className="w-4 h-4 mr-2" />
                Phát tất cả
              </Button>
              <span className="text-muted-foreground">{sampleSongs.length} bài hát</span>
            </div>
            <div className="space-y-1">
              {sampleSongs.map((song, index) => (
                <SongRow key={song.id} song={song} songs={sampleSongs} index={index} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="playlists">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {featuredPlaylists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="albums">
            <div className="text-center py-12 text-muted-foreground">
              <p>Chưa có album nào trong thư viện</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
};

export default Library;
