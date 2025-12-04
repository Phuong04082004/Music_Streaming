import { Song, Playlist } from '@/types/music';

// Using royalty-free music samples
export const sampleSongs: Song[] = [
  {
    id: '1',
    title: 'Tình Yêu Màu Nắng',
    artist: 'Đoàn Thúy Trang ft. BigDaddy',
    album: 'Single',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 237,
    plays: 15000000,
    genre: 'V-Pop'
  },
  {
    id: '2',
    title: 'Nơi Này Có Anh',
    artist: 'Sơn Tùng M-TP',
    album: 'Sky Tour',
    cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 284,
    plays: 280000000,
    genre: 'V-Pop'
  },
  {
    id: '3',
    title: 'Chạy Ngay Đi',
    artist: 'Sơn Tùng M-TP',
    album: 'Sky Tour',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 256,
    plays: 320000000,
    genre: 'V-Pop'
  },
  {
    id: '4',
    title: 'Có Chắc Yêu Là Đây',
    artist: 'Sơn Tùng M-TP',
    album: 'Single',
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: 198,
    plays: 150000000,
    genre: 'V-Pop'
  },
  {
    id: '5',
    title: 'Waiting For You',
    artist: 'MONO',
    album: '22',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: 245,
    plays: 200000000,
    genre: 'V-Pop'
  },
  {
    id: '6',
    title: 'Đừng Làm Trái Tim Anh Đau',
    artist: 'Sơn Tùng M-TP',
    album: 'Single',
    cover: 'https://images.unsplash.com/photo-1484755560615-a4c64e778a6c?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    duration: 267,
    plays: 95000000,
    genre: 'V-Pop'
  },
  {
    id: '7',
    title: 'Cô Gái M52',
    artist: 'HuyR ft. Tùng Viu',
    album: 'Single',
    cover: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    duration: 223,
    plays: 85000000,
    genre: 'V-Pop'
  },
  {
    id: '8',
    title: 'Em Của Ngày Hôm Qua',
    artist: 'Sơn Tùng M-TP',
    album: 'M-TP',
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: 289,
    plays: 180000000,
    genre: 'V-Pop'
  },
  {
    id: '9',
    title: 'Ánh Nắng Của Anh',
    artist: 'Đức Phúc',
    album: 'Single',
    cover: 'https://images.unsplash.com/photo-1446057032654-9d8885db76c6?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    duration: 234,
    plays: 120000000,
    genre: 'V-Pop'
  },
  {
    id: '10',
    title: 'See Tình',
    artist: 'Hoàng Thùy Linh',
    album: 'Link',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    duration: 201,
    plays: 500000000,
    genre: 'V-Pop'
  },
  {
    id: '11',
    title: 'Lạc Trôi',
    artist: 'Sơn Tùng M-TP',
    album: 'Sky Tour',
    cover: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    duration: 276,
    plays: 400000000,
    genre: 'V-Pop'
  },
  {
    id: '12',
    title: 'Muộn Rồi Mà Sao Còn',
    artist: 'Sơn Tùng M-TP',
    album: 'Single',
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    duration: 298,
    plays: 350000000,
    genre: 'V-Pop'
  },
];

export const featuredPlaylists: Playlist[] = [
  {
    id: 'pl1',
    name: 'V-Pop Hot',
    description: 'Những bài hát V-Pop đang hot nhất',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    songs: sampleSongs.slice(0, 6),
  },
  {
    id: 'pl2',
    name: 'Nhạc Trẻ Hay Nhất',
    description: 'Tuyển tập nhạc trẻ hay nhất mọi thời đại',
    cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop',
    songs: sampleSongs.slice(2, 8),
  },
  {
    id: 'pl3',
    name: 'Top 100 V-Pop',
    description: '100 bài hát V-Pop được nghe nhiều nhất',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop',
    songs: sampleSongs.slice(4, 10),
  },
  {
    id: 'pl4',
    name: 'Chill Nhạc Việt',
    description: 'Nhạc Việt nhẹ nhàng thư giãn',
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    songs: sampleSongs.slice(1, 7),
  },
  {
    id: 'pl5',
    name: 'Acoustic Việt Nam',
    description: 'Những bản acoustic cover hay nhất',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    songs: sampleSongs.slice(3, 9),
  },
];

export const zingChartSongs = [...sampleSongs].sort((a, b) => (b.plays || 0) - (a.plays || 0));
