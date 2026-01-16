import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Song } from '@/types/music';
import { toast } from 'sonner';

export function useSongs() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSongs = async () => {
    try {
      const { data, error } = await supabase
        .from('songs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedSongs: Song[] = (data || []).map(song => ({
        id: song.id,
        title: song.title,
        artist: song.artist,
        album: song.album || undefined,
        cover: song.cover_url,
        audioUrl: song.audio_url,
        duration: song.duration,
        releaseDate: song.release_date || undefined,
        genre: song.genre || undefined,
        plays: song.plays || 0,
        lyricsSlug: song.lyrics_slug || undefined,
      }));

      setSongs(formattedSongs);
    } catch (error) {
      console.error('Error fetching songs:', error);
      toast.error('Không thể tải danh sách bài hát');
    } finally {
      setLoading(false);
    }
  };

  const addSong = async (songData: {
    title: string;
    artist: string;
    album?: string;
    genre?: string;
    duration: number;
    coverFile: File;
    audioFile: File;
  }) => {
    try {
      // Upload cover image
      const coverExt = songData.coverFile.name.split('.').pop();
      const coverPath = `${Date.now()}-${Math.random().toString(36).substring(7)}.${coverExt}`;
      
      const { error: coverError } = await supabase.storage
        .from('covers')
        .upload(coverPath, songData.coverFile);

      if (coverError) throw coverError;

      const { data: coverUrlData } = supabase.storage
        .from('covers')
        .getPublicUrl(coverPath);

      // Upload audio file
      const audioExt = songData.audioFile.name.split('.').pop();
      const audioPath = `${Date.now()}-${Math.random().toString(36).substring(7)}.${audioExt}`;
      
      const { error: audioError } = await supabase.storage
        .from('music')
        .upload(audioPath, songData.audioFile);

      if (audioError) throw audioError;

      const { data: audioUrlData } = supabase.storage
        .from('music')
        .getPublicUrl(audioPath);

      // Insert song record
      const { error: insertError } = await supabase
        .from('songs')
        .insert({
          title: songData.title,
          artist: songData.artist,
          album: songData.album || null,
          genre: songData.genre || null,
          duration: songData.duration,
          cover_url: coverUrlData.publicUrl,
          audio_url: audioUrlData.publicUrl,
        });

      if (insertError) throw insertError;

      toast.success('Thêm bài hát thành công!');
      await fetchSongs();
      return { success: true };
    } catch (error: any) {
      console.error('Error adding song:', error);
      toast.error(error.message || 'Không thể thêm bài hát');
      return { success: false, error };
    }
  };

  const updateSong = async (id: string, songData: {
    title: string;
    artist: string;
    album?: string;
    genre?: string;
    duration: number;
    coverFile?: File;
    audioFile?: File;
  }) => {
    try {
      const updateData: any = {
        title: songData.title,
        artist: songData.artist,
        album: songData.album || null,
        genre: songData.genre || null,
        duration: songData.duration,
      };

      // Upload new cover if provided
      if (songData.coverFile) {
        const coverExt = songData.coverFile.name.split('.').pop();
        const coverPath = `${Date.now()}-${Math.random().toString(36).substring(7)}.${coverExt}`;
        
        const { error: coverError } = await supabase.storage
          .from('covers')
          .upload(coverPath, songData.coverFile);

        if (coverError) throw coverError;

        const { data: coverUrlData } = supabase.storage
          .from('covers')
          .getPublicUrl(coverPath);

        updateData.cover_url = coverUrlData.publicUrl;
      }

      // Upload new audio if provided
      if (songData.audioFile) {
        const audioExt = songData.audioFile.name.split('.').pop();
        const audioPath = `${Date.now()}-${Math.random().toString(36).substring(7)}.${audioExt}`;
        
        const { error: audioError } = await supabase.storage
          .from('music')
          .upload(audioPath, songData.audioFile);

        if (audioError) throw audioError;

        const { data: audioUrlData } = supabase.storage
          .from('music')
          .getPublicUrl(audioPath);

        updateData.audio_url = audioUrlData.publicUrl;
      }

      const { error: updateError } = await supabase
        .from('songs')
        .update(updateData)
        .eq('id', id);

      if (updateError) throw updateError;

      toast.success('Cập nhật bài hát thành công!');
      await fetchSongs();
      return { success: true };
    } catch (error: any) {
      console.error('Error updating song:', error);
      toast.error(error.message || 'Không thể cập nhật bài hát');
      return { success: false, error };
    }
  };

  const deleteSong = async (id: string) => {
    try {
      const { error } = await supabase
        .from('songs')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast.success('Xóa bài hát thành công!');
      await fetchSongs();
      return { success: true };
    } catch (error: any) {
      console.error('Error deleting song:', error);
      toast.error(error.message || 'Không thể xóa bài hát');
      return { success: false, error };
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  return { songs, loading, fetchSongs, addSong, updateSong, deleteSong };
}
