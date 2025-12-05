import { Song, Playlist } from '@/types/music';

// ============================================================================
// HƯỚNG DẪN THÊM NHẠC
// ============================================================================
// 
// BƯỚC 1: Tải file MP3 và đặt vào thư mục: public/music/
// BƯỚC 2: Tải ảnh bìa và đặt vào thư mục: public/covers/ (tùy chọn)
// BƯỚC 3: Cập nhật đường dẫn audioUrl bên dưới
//
// VÍ DỤ:
//   audioUrl: '/music/tinh-yeu-mau-nang.mp3',
//   cover: '/covers/tinh-yeu-mau-nang.jpg',
//
// LƯU Ý: 
//   - Tên file không dấu, viết thường, dùng gạch ngang thay khoảng trắng
//   - Đường dẫn bắt đầu bằng dấu / (ví dụ: /music/ten-file.mp3)
// ============================================================================

export const sampleSongs: Song[] = [
  // ==================== BÀI 1: TÌNH YÊU MÀU NẮNG ====================
  {
    id: '1',
    title: 'Tình Yêu Màu Nắng',
    artist: 'Đoàn Thúy Trang ft. BigDaddy',
    album: 'Single',
    genre: 'V-Pop',
    duration: 237, // Thời lượng (giây)
    plays: 15000000,
    
    // 👇 THAY ĐỔI ĐƯỜNG DẪN FILE MP3 TẠI ĐÂY
    audioUrl: '/music/tinh-yeu-mau-nang.mp3',
    
    // 👇 THAY ĐỔI ẢNH BÌA TẠI ĐÂY (hoặc giữ nguyên ảnh mẫu)
    cover: '/covers/tinh-yeu-mau-nang.jpg',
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
    
    // 👇 THAY ĐỔI ĐƯỜNG DẪN FILE MP3 TẠI ĐÂY
    audioUrl: '/music/noi-nay-co-anh.mp3',
    
    // 👇 THAY ĐỔI ẢNH BÌA TẠI ĐÂY
    cover: '/covers/noi-nay-co-anh.jpg',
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
    
    // 👇 THAY ĐỔI ĐƯỜNG DẪN FILE MP3 TẠI ĐÂY
    audioUrl: '/music/chay-ngay-di.mp3',
    
    // 👇 THAY ĐỔI ẢNH BÌA TẠI ĐÂY
    cover: '/covers/chay-ngay-di.jpg',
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
    
    // 👇 THAY ĐỔI ĐƯỜNG DẪN FILE MP3 TẠI ĐÂY
    audioUrl: '/music/co-chac-yeu-la-day.mp3',
    
    // 👇 THAY ĐỔI ẢNH BÌA TẠI ĐÂY
    cover: '/covers/co-chac-yeu-la-day.jpg',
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
    
    // 👇 THAY ĐỔI ĐƯỜNG DẪN FILE MP3 TẠI ĐÂY
    audioUrl: '/music/waiting-for-you.mp3',
    
    // 👇 THAY ĐỔI ẢNH BÌA TẠI ĐÂY
    cover: '/covers/waiting-for-you.jpg',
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
    
    // 👇 THAY ĐỔI ĐƯỜNG DẪN FILE MP3 TẠI ĐÂY
    audioUrl: '/music/dung-lam-trai-tim-anh-dau.mp3',
    
    // 👇 THAY ĐỔI ẢNH BÌA TẠI ĐÂY
    cover: '/covers/dung-lam-trai-tim-anh-dau.jpg',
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
    
    // 👇 THAY ĐỔI ĐƯỜNG DẪN FILE MP3 TẠI ĐÂY
    audioUrl: '/music/co-gai-m52.mp3',
    
    // 👇 THAY ĐỔI ẢNH BÌA TẠI ĐÂY
    cover: '/covers/co-gai-m52.jpg',
  },

  // ============================================================================
  // THÊM BÀI HÁT MỚI TẠI ĐÂY
  // ============================================================================
  // Copy mẫu bên dưới và điền thông tin:
  //
  // {
  //   id: '8',                                    // ID duy nhất
  //   title: 'Tên Bài Hát',                       // Tên bài hát
  //   artist: 'Tên Ca Sĩ',                        // Tên ca sĩ
  //   album: 'Tên Album',                         // Tên album (hoặc 'Single')
  //   genre: 'V-Pop',                             // Thể loại
  //   duration: 240,                              // Thời lượng (giây)
  //   plays: 1000000,                             // Lượt nghe
  //   audioUrl: '/music/ten-bai-hat.mp3',         // Đường dẫn file MP3
  //   cover: '/covers/ten-bai-hat.jpg',           // Đường dẫn ảnh bìa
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
