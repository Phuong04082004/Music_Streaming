// Dữ liệu lời bài hát mẫu (placeholder - có thể thêm lời thật sau)
export interface LyricLine {
  time: number; // thời gian bắt đầu (giây)
  text: string;
}

export interface SongLyrics {
  songId: string;
  lines: LyricLine[];
}

// Placeholder lyrics - bạn có thể thêm lời bài hát thật vào đây
export const lyricsData: Record<string, LyricLine[]> = {
  '1': [ // Tình Yêu Màu Nắng
    { time: 0, text: "♪ Nhạc dạo đầu ♪" },
    { time: 10, text: "[Verse 1]" },
    { time: 20, text: "..." },
    { time: 30, text: "[Chorus]" },
    { time: 40, text: "..." },
    { time: 50, text: "[Verse 2]" },
  ],
  '2': [ // Nơi Này Có Anh
    { time: 0, text: "♪ Intro ♪" },
    { time: 8, text: "[Verse 1]" },
    { time: 16, text: "..." },
    { time: 24, text: "[Pre-Chorus]" },
    { time: 32, text: "[Chorus]" },
    { time: 40, text: "..." },
  ],
  '3': [ // Chạy Ngay Đi
    { time: 0, text: "♪ ♪ ♪" },
    { time: 8, text: "[Verse 1]" },
    { time: 16, text: "..." },
    { time: 24, text: "[Chorus]" },
    { time: 32, text: "..." },
  ],
  '4': [ // Có Chắc Yêu Là Đây
    { time: 0, text: "♪ Intro ♪" },
    { time: 10, text: "[Verse]" },
    { time: 20, text: "..." },
    { time: 30, text: "[Chorus]" },
  ],
  '5': [ // Waiting For You
    { time: 0, text: "♪ ♪ ♪" },
    { time: 10, text: "[Verse]" },
    { time: 20, text: "..." },
    { time: 30, text: "[Chorus]" },
  ],
  '6': [ // Đừng Làm Trái Tim Anh Đau
    { time: 0, text: "♪ Intro ♪" },
    { time: 10, text: "[Verse]" },
    { time: 20, text: "..." },
    { time: 30, text: "[Chorus]" },
  ],
  '7': [ // Cô Gái M52
    { time: 0, text: "♪ ♪ ♪" },
    { time: 10, text: "[Verse]" },
    { time: 20, text: "..." },
    { time: 30, text: "[Chorus]" },
  ],
};

// Lấy lyrics theo songId
export const getLyrics = (songId: string): LyricLine[] => {
  return lyricsData[songId] || [];
};

