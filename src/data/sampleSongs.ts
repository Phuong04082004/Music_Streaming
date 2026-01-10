import { Song, Playlist } from '@/types/music';

// ============================================================================
// HƯỚNG DẪN THÊM NHẠC
// ============================================================================
// 
// BƯỚC 1: Tải file MP3 và đặt vào thư mục: public/music/
// BƯỚC 2: Tải ảnh bìa và đặt vào thư mục: public/covers/ (tùy chọn)
// BƯỚC 3: Tạo file .lrc và đặt vào thư mục: public/lyrics/ (tùy chọn)
// BƯỚC 4: Thêm bài hát vào mảng bên dưới với lyricsSlug khớp tên file .lrc
//
// VÍ DỤ:
//   audioUrl: '/music/tinh-yeu-mau-nang.mp3',
//   cover: '/covers/tinh-yeu-mau-nang.jpg',
//   lyricsSlug: 'tinh-yeu-mau-nang-truc-nhan',  // -> public/lyrics/tinh-yeu-mau-nang-truc-nhan.lrc
//
// LƯU Ý: 
//   - Tên file không dấu, viết thường, dùng gạch ngang thay khoảng trắng
//   - lyricsSlug theo format: ten-bai-hat-ten-ca-si (để tránh trùng tên)
// ============================================================================

export const sampleSongs: Song[] = [
  // ==================== BÀI 1: TÌNH YÊU MÀU NẮNG ====================
  {
    id: '1',
    title: 'Tình Yêu Màu Nắng',
    artist: 'Trúc Nhân x Min',
    album: 'Single',
    genre: 'V-Pop',
    duration: 237,
    plays: 15000000,
    audioUrl: '/music/tinh-yeu-mau-nang.mp3',
    cover: '/covers/tinh-yeu-mau-nang.jpg',
    // 👇 SLUG CHO FILE LYRICS (public/lyrics/tinh-yeu-mau-nang-truc-nhan.lrc)
    lyricsSlug: 'tinh-yeu-mau-nang-truc-nhan',
  },

  // ==================== BÀI 2: NƠI NÀY CÓ ANH ====================
  {
    id: '2',
    title: 'Nơi Này Có Anh',
    artist: 'Sơn Tùng M-TP',
    album: 'Sky Tour',
    genre: 'V-Pop',
    duration: 284,
    plays: 280000000,
    audioUrl: '/music/noi-nay-co-anh.mp3',
    cover: '/covers/noi-nay-co-anh.jpg',
    lyricsSlug: 'noi-nay-co-anh-son-tung',
  },

  // ==================== BÀI 3: CHẠY NGAY ĐI ====================
  {
    id: '3',
    title: 'Chạy Ngay Đi',
    artist: 'Sơn Tùng M-TP',
    album: 'Sky Tour',
    genre: 'V-Pop',
    duration: 256,
    plays: 320000000,
    audioUrl: '/music/chay-ngay-di.mp3',
    cover: '/covers/chay-ngay-di.jpg',
    lyricsSlug: 'chay-ngay-di-son-tung',
  },

  // ==================== BÀI 4: CÓ CHẮC YÊU LÀ ĐÂY ====================
  {
    id: '4',
    title: 'Có Chắc Yêu Là Đây',
    artist: 'Sơn Tùng M-TP',
    album: 'Single',
    genre: 'V-Pop',
    duration: 198,
    plays: 150000000,
    audioUrl: '/music/co-chac-yeu-la-day.mp3',
    cover: '/covers/co-chac-yeu-la-day.jpg',
    lyricsSlug: 'co-chac-yeu-la-day-son-tung',
  },

  // ==================== BÀI 5: WAITING FOR YOU ====================
  {
    id: '5',
    title: 'Waiting For You',
    artist: 'MONO',
    album: '22',
    genre: 'V-Pop',
    duration: 245,
    plays: 200000000,
    audioUrl: '/music/waiting-for-you.mp3',
    cover: '/covers/waiting-for-you.jpg',
    lyricsSlug: 'waiting-for-you-mono',
  },

  // ==================== BÀI 6: ĐỪNG LÀM TRÁI TIM ANH ĐAU ====================
  {
    id: '6',
    title: 'Đừng Làm Trái Tim Anh Đau',
    artist: 'Sơn Tùng M-TP',
    album: 'Single',
    genre: 'V-Pop',
    duration: 267,
    plays: 95000000,
    audioUrl: '/music/dung-lam-trai-tim-anh-dau.mp3',
    cover: '/covers/dung-lam-trai-tim-anh-dau.jpg',
    lyricsSlug: 'dung-lam-trai-tim-anh-dau-son-tung',
  },

  // ==================== BÀI 7: CÔ GÁI M52 ====================
  {
    id: '7',
    title: 'Cô Gái M52',
    artist: 'HuyR ft. Tùng Viu',
    album: 'Single',
    genre: 'V-Pop',
    duration: 223,
    plays: 85000000,
    audioUrl: '/music/co-gai-m52.mp3',
    cover: '/covers/co-gai-m52.jpg',
    lyricsSlug: 'co-gai-m52-huyr',
  },

  // ============================================================================
  // THÊM BÀI HÁT MỚI TẠI ĐÂY
  // ============================================================================
  // Copy mẫu bên dưới và điền thông tin:
  //
  // {
  //   id: '8',                                         // ID duy nhất
  //   title: 'Tên Bài Hát',                            // Tên bài hát
  //   artist: 'Tên Ca Sĩ',                             // Tên ca sĩ
  //   album: 'Tên Album',                              // Tên album (hoặc 'Single')
  //   genre: 'V-Pop',                                  // Thể loại
  //   duration: 240,                                   // Thời lượng (giây)
  //   plays: 1000000,                                  // Lượt nghe
  //   audioUrl: '/music/ten-bai-hat.mp3',              // Đường dẫn file MP3
  //   cover: '/covers/ten-bai-hat.jpg',                // Đường dẫn ảnh bìa
  //   lyricsSlug: 'ten-bai-hat-ten-ca-si',             // Slug cho file lyrics
  // },
  // ============================================================================
];

// ============================================================================
// PLAYLIST - Tự động tạo từ danh sách bài hát
// ============================================================================
export const featuredPlaylists: Playlist[] = [
  {
    id: 'pl1',
    name: 'V-Pop Hot',
    description: 'Những bài hát V-Pop đang hot nhất',
    cover: '/covers/tinh-yeu-mau-nang.jpg',
    songs: sampleSongs.slice(0, 5),
  },
  {
    id: 'pl2',
    name: 'Nhạc Trẻ Hay Nhất',
    description: 'Tuyển tập nhạc trẻ hay nhất mọi thời đại',
    cover: '/covers/noi-nay-co-anh.jpg',
    songs: sampleSongs.slice(1, 6),
  },
  {
    id: 'pl3',
    name: 'Top V-Pop',
    description: 'Bài hát V-Pop được nghe nhiều nhất',
    cover: '/covers/chay-ngay-di.jpg',
    songs: sampleSongs.slice(2, 7),
  },
  {
    id: 'pl4',
    name: 'Chill Nhạc Việt',
    description: 'Nhạc Việt nhẹ nhàng thư giãn',
    cover: '/covers/waiting-for-you.jpg',
    songs: sampleSongs.slice(0, 4),
  },
  {
    id: 'pl5',
    name: 'Sơn Tùng M-TP Collection',
    description: 'Tuyển tập các bài hit của Sơn Tùng M-TP',
    cover: '/covers/co-chac-yeu-la-day.jpg',
    songs: sampleSongs.filter(song => song.artist.includes('Sơn Tùng')),
  },
];

// Sắp xếp theo lượt nghe
export const zingChartSongs = [...sampleSongs].sort((a, b) => (b.plays || 0) - (a.plays || 0));
