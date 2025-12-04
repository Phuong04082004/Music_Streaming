import React from 'react';
import { useSearchParams } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import SongCard from '@/components/music/SongCard';
import SongRow from '@/components/music/SongRow';
import { sampleSongs, featuredPlaylists } from '@/data/sampleSongs';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search as SearchIcon } from 'lucide-react';
import PlaylistCard from '@/components/music/PlaylistCard';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const filteredSongs = sampleSongs.filter(
    (song) =>
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      song.artist.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPlaylists = featuredPlaylists.filter(
    (playlist) =>
      playlist.name.toLowerCase().includes(query.toLowerCase()) ||
      playlist.description?.toLowerCase().includes(query.toLowerCase())
  );

  if (!query) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center h-[60vh] text-muted-foreground">
          <SearchIcon className="w-16 h-16 mb-4 opacity-50" />
          <p className="text-xl">Nhập từ khóa để tìm kiếm</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-2">Kết quả tìm kiếm</h1>
        <p className="text-muted-foreground mb-6">
          Từ khóa: "<span className="text-primary">{query}</span>"
        </p>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6 bg-secondary">
            <TabsTrigger value="all">Tất cả</TabsTrigger>
            <TabsTrigger value="songs">Bài hát</TabsTrigger>
            <TabsTrigger value="playlists">Playlist</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-8">
            {filteredSongs.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4">Bài hát</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  {filteredSongs.slice(0, 6).map((song, index) => (
                    <SongCard key={song.id} song={song} songs={filteredSongs} index={index} />
                  ))}
                </div>
              </section>
            )}

            {filteredPlaylists.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4">Playlist</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {filteredPlaylists.map((playlist) => (
                    <PlaylistCard key={playlist.id} playlist={playlist} />
                  ))}
                </div>
              </section>
            )}

            {filteredSongs.length === 0 && filteredPlaylists.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <p>Không tìm thấy kết quả phù hợp</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="songs">
            {filteredSongs.length > 0 ? (
              <div className="space-y-1">
                {filteredSongs.map((song, index) => (
                  <SongRow key={song.id} song={song} songs={filteredSongs} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>Không tìm thấy bài hát nào</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="playlists">
            {filteredPlaylists.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredPlaylists.map((playlist) => (
                  <PlaylistCard key={playlist.id} playlist={playlist} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>Không tìm thấy playlist nào</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
};

export default Search;
