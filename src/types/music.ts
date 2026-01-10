export interface Song {
  id: string;
  title: string;
  artist: string;
  album?: string;
  cover: string;
  audioUrl: string;
  duration: number; // in seconds
  releaseDate?: string;
  genre?: string;
  plays?: number;
  lyricsSlug?: string; // Slug cho file lyrics: ten-bai-hat-ten-ca-si
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  cover: string;
  songs: Song[];
  createdAt?: string;
}

export interface Artist {
  id: string;
  name: string;
  avatar: string;
  followers?: number;
  genres?: string[];
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  cover: string;
  songs: Song[];
  releaseDate?: string;
}
