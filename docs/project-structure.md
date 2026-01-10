# 📁 Cấu trúc dự án

## Tổng quan

```
project-root/
├── docs/                       # 📚 Tài liệu hướng dẫn
│   ├── README.md               # Mục lục tài liệu
│   ├── add-music.md            # Hướng dẫn thêm nhạc
│   ├── add-lyrics.md           # Hướng dẫn thêm lyrics
│   ├── naming-conventions.md   # Quy tắc đặt tên
│   ├── manage-playlists.md     # Quản lý playlist
│   └── troubleshooting.md      # Xử lý lỗi
│
├── public/                     # 🌐 Tài nguyên tĩnh (truy cập trực tiếp)
│   ├── music/                  # 🎵 File nhạc MP3
│   │   ├── tinh-yeu-mau-nang.mp3
│   │   └── ...
│   ├── covers/                 # 🖼️ Ảnh bìa album
│   │   ├── tinh-yeu-mau-nang.jpg
│   │   └── ...
│   ├── lyrics/                 # 📝 File lời bài hát (.lrc)
│   │   ├── tinh-yeu-mau-nang-truc-nhan.lrc
│   │   └── ...
│   ├── favicon.ico
│   └── robots.txt
│
├── src/                        # 💻 Mã nguồn chính
│   ├── components/             # React Components
│   │   ├── layout/             # Layout components (Header, Sidebar, MusicPlayer)
│   │   ├── music/              # Music components (SongCard, KaraokeView, ...)
│   │   └── ui/                 # shadcn/ui components
│   │
│   ├── context/                # React Context
│   │   └── PlayerContext.tsx   # ⭐ Quản lý state player (quan trọng!)
│   │
│   ├── data/                   # Dữ liệu tĩnh
│   │   └── sampleSongs.ts      # ⭐ Danh sách bài hát (quan trọng!)
│   │
│   ├── hooks/                  # Custom React Hooks
│   │   ├── useLyrics.ts        # Hook fetch lyrics
│   │   └── use-mobile.tsx      # Hook detect mobile
│   │
│   ├── lib/                    # Utilities
│   │   ├── lrcParser.ts        # Parser file .lrc
│   │   └── utils.ts            # Utility functions
│   │
│   ├── pages/                  # Các trang
│   │   ├── Index.tsx           # Trang chủ
│   │   ├── ZingChart.tsx       # Bảng xếp hạng
│   │   ├── Library.tsx         # Thư viện
│   │   └── ...
│   │
│   ├── types/                  # TypeScript types
│   │   └── music.ts            # Types cho Song, Playlist, Artist
│   │
│   ├── App.tsx                 # Root component + Routes
│   ├── index.css               # Global styles
│   └── main.tsx                # Entry point
│
├── index.html                  # HTML template
├── package.json                # Dependencies
├── tailwind.config.ts          # Tailwind configuration
├── vite.config.ts              # Vite configuration
└── README.md                   # Giới thiệu dự án
```

## 📂 Giải thích chi tiết

### `/public/` - Tài nguyên tĩnh

Các file trong thư mục này được serve trực tiếp, không qua bundler.

| Thư mục | Nội dung | Ví dụ đường dẫn |
|---------|----------|-----------------|
| `music/` | File MP3 | `/music/ten-bai-hat.mp3` |
| `covers/` | Ảnh bìa (JPG/PNG) | `/covers/ten-bai-hat.jpg` |
| `lyrics/` | File lời bài hát (.lrc) | `/lyrics/ten-bai-hat-ca-si.lrc` |

### `/src/data/sampleSongs.ts` - Danh sách bài hát

File quan trọng nhất! Chứa:
- `sampleSongs[]` - Mảng tất cả bài hát
- `featuredPlaylists[]` - Các playlist nổi bật
- `zingChartSongs` - Bài hát xếp theo lượt nghe

### `/src/context/PlayerContext.tsx` - Player State

Quản lý toàn bộ state của music player:
- `currentSong` - Bài đang phát
- `isPlaying` - Trạng thái play/pause
- `queue` - Danh sách phát
- `currentTime`, `duration` - Thời gian
- Các hàm: `playSong()`, `togglePlay()`, `nextSong()`, `prevSong()`, `seek()`

### `/src/types/music.ts` - TypeScript Types

```typescript
interface Song {
  id: string;
  title: string;
  artist: string;
  album?: string;
  cover: string;
  audioUrl: string;
  duration: number;
  plays?: number;
  genre?: string;
  lyricsSlug?: string;  // Slug cho file lyrics
}

interface Playlist {
  id: string;
  name: string;
  description?: string;
  cover: string;
  songs: Song[];
}
```

## 🔗 Liên kết

- [Thêm nhạc](./add-music.md)
- [Thêm lyrics](./add-lyrics.md)
- [Quy tắc đặt tên](./naming-conventions.md)
