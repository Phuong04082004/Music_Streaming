# Zing MP3 Clone - Music Streaming App

Ứng dụng phát nhạc trực tuyến clone giao diện Zing MP3.

## 📁 Cấu trúc thư mục

```
project-root/
├── public/                     # Tài nguyên tĩnh (ảnh, nhạc, lyrics)
│   ├── music/                  # ← THÊM FILE MP3 VÀO ĐÂY
│   ├── covers/                 # ← THÊM ẢNH BÌA VÀO ĐÂY
│   ├── lyrics/                 # ← THÊM FILE LỜI BÀI HÁT (.lrc) VÀO ĐÂY
│   ├── favicon.ico
│   └── robots.txt
├── src/                        # Mã nguồn chính
│   ├── components/             # Components React
│   ├── context/                # React Context (PlayerContext)
│   ├── data/                   
│   │   └── sampleSongs.ts      # ← CẬP NHẬT ĐƯỜNG DẪN NHẠC TẠI ĐÂY
│   ├── hooks/                  # Custom hooks
│   ├── lib/                    # Utilities
│   ├── pages/                  # Trang
│   ├── types/                  # TypeScript types
│   ├── App.tsx                 # Root component
│   ├── index.css               # Global styles
│   └── main.tsx                # Entry point
├── index.html
├── package.json
├── tailwind.config.ts
├── vite.config.ts
└── README.md
```

## 🎵 Hướng dẫn thêm nhạc

### Bước 1: Tải nhạc về máy
Tải file MP3 từ nguồn hợp pháp về máy của bạn.

### Bước 2: Đặt file vào thư mục đúng vị trí

```
public/
├── music/          # Đặt file .mp3 vào đây
│   ├── tinh-yeu-mau-nang.mp3
│   ├── noi-nay-co-anh.mp3
│   └── ...
└── covers/         # Đặt ảnh bìa vào đây
    ├── tinh-yeu-mau-nang.jpg
    ├── noi-nay-co-anh.jpg
    └── ...
```

**Quy tắc đặt tên file:**
- Dùng chữ thường, không dấu
- Thay dấu cách bằng dấu gạch ngang `-`
- Ví dụ: "Tình Yêu Màu Nắng" → `tinh-yeu-mau-nang.mp3`

### Bước 3: Cập nhật file `src/data/sampleSongs.ts`

Mở file và đảm bảo đường dẫn đúng:

```typescript
{
  id: '1',
  title: 'Tình Yêu Màu Nắng',
  artist: 'Trúc Nhân x Min',
  audioUrl: '/music/tinh-yeu-mau-nang.mp3',  // ← Đường dẫn MP3
  cover: '/covers/tinh-yeu-mau-nang.jpg',     // ← Đường dẫn ảnh bìa
  duration: 240,
}
```

## 🖼️ Lưu ý về ảnh bìa

- **Kích thước khuyến nghị:** 300x300 px (hình vuông)
- **Format:** JPG hoặc PNG
- **Tự động resize:** Ảnh sẽ tự động được crop và fit vào khung vuông
- **Không lo ảnh xấu:** Dù ảnh to hay nhỏ, hệ thống sẽ tự điều chỉnh

## 🚀 Chạy dự án

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build
```

## 📝 Danh sách bài hát đã cấu hình sẵn

| # | Tên bài hát | File MP3 | File ảnh bìa | File lyrics |
|---|-------------|----------|--------------|-------------|
| 1 | Tình Yêu Màu Nắng | `tinh-yeu-mau-nang.mp3` | `tinh-yeu-mau-nang.jpg` | `tinh-yeu-mau-nang-truc-nhan.lrc` |
| 2 | Nơi Này Có Anh | `noi-nay-co-anh.mp3` | `noi-nay-co-anh.jpg` | `noi-nay-co-anh-son-tung.lrc` |
| 3 | Chạy Ngay Đi | `chay-ngay-di.mp3` | `chay-ngay-di.jpg` | `chay-ngay-di-son-tung.lrc` |
| 4 | Có Chắc Yêu Là Đây | `co-chac-yeu-la-day.mp3` | `co-chac-yeu-la-day.jpg` | `co-chac-yeu-la-day-son-tung.lrc` |
| 5 | Waiting For You | `waiting-for-you.mp3` | `waiting-for-you.jpg` | `waiting-for-you-mono.lrc` |
| 6 | Đừng Làm Trái Tim Anh Đau | `dung-lam-trai-tim-anh-dau.mp3` | `dung-lam-trai-tim-anh-dau.jpg` | `dung-lam-trai-tim-anh-dau-son-tung.lrc` |
| 7 | Cô Gái M52 | `co-gai-m52.mp3` | `co-gai-m52.jpg` | `co-gai-m52-huyr.lrc` |

---

## 🎤 Hướng dẫn thêm Lyrics (Lời bài hát)

### Định dạng file .lrc

File `.lrc` là định dạng chuẩn quốc tế cho lời bài hát có đồng bộ thời gian. Cấu trúc:

```lrc
[ti:Tên bài hát]
[ar:Ca sĩ]
[al:Album]

[00:00.00]♪ Nhạc dạo ♪
[00:15.50]Câu hát đầu tiên
[00:20.30]Câu hát thứ hai
[00:25.00]...
```

**Giải thích format thời gian:** `[phút:giây.mili giây]`
- `[00:15.50]` = 15.5 giây
- `[01:30.00]` = 1 phút 30 giây

### Quy tắc đặt tên file lyrics

**Format:** `ten-bai-hat-ten-ca-si.lrc`

Ví dụ:
- "Tình Yêu Màu Nắng" - Trúc Nhân → `tinh-yeu-mau-nang-truc-nhan.lrc`
- "Nơi Này Có Anh" - Sơn Tùng → `noi-nay-co-anh-son-tung.lrc`
- "Chạy Ngay Đi (Remix)" - Sơn Tùng → `chay-ngay-di-remix-son-tung.lrc`

**Lợi ích:**
- Không bao giờ trùng tên (mỗi nghệ sĩ có 1 version chính thức)
- Dễ tìm kiếm theo cả tên bài và nghệ sĩ
- Nếu có remix/cover → thêm suffix: `-remix`, `-cover`, `-acoustic`

### Bước 1: Tìm lời bài hát

**Nguồn tìm lời:**
- [Nhạc Của Tui](https://www.nhaccuatui.com) - có sẵn file .lrc
- [ZingMP3](https://zingmp3.vn) - xem lời và tự sync
- [Genius](https://genius.com) - lời tiếng Anh
- [Musixmatch](https://www.musixmatch.com) - nhiều ngôn ngữ

### Bước 2: Tạo file .lrc với AI

**Cách dùng ChatGPT/Gemini/Claude để tạo file .lrc:**

Gửi prompt sau cho AI:

```
Tôi có lời bài hát sau. Hãy giúp tôi tạo file .lrc với timestamp.
Bài hát dài khoảng [X phút Y giây].

Lời bài hát:
---
[Dán lời bài hát vào đây]
---

Yêu cầu:
1. Ước lượng thời gian cho mỗi câu dựa trên tổng thời lượng bài hát
2. Phần intro/nhạc dạo đánh dấu bằng ♪
3. Format output là file .lrc chuẩn
4. Đừng thêm bất kỳ giải thích nào, chỉ output nội dung file .lrc
```

**Mẹo để sync chính xác hơn:**
1. Mở bài hát và ghi lại thời gian bắt đầu của mỗi đoạn (verse, chorus, bridge)
2. Cung cấp thông tin đó cho AI để có timestamp chính xác hơn

### Bước 3: Tinh chỉnh thủ công

1. **Nghe bài hát** và bấm pause tại mỗi câu
2. **Ghi lại thời gian** hiển thị trên player
3. **Sửa lại timestamp** trong file .lrc cho khớp

### Bước 4: Lưu file và cập nhật sampleSongs.ts

1. **Đặt file vào** `public/lyrics/`:
```
public/lyrics/
├── tinh-yeu-mau-nang-truc-nhan.lrc
├── noi-nay-co-anh-son-tung.lrc
├── chay-ngay-di-son-tung.lrc
└── ...
```

2. **Cập nhật `lyricsSlug`** trong `src/data/sampleSongs.ts`:
```typescript
{
  id: '8',
  title: 'Tên Bài Hát Mới',
  artist: 'Ca Sĩ',
  audioUrl: '/music/ten-bai-hat.mp3',
  cover: '/covers/ten-bai-hat.jpg',
  lyricsSlug: 'ten-bai-hat-ten-ca-si',  // ← Khớp với tên file .lrc (không có .lrc)
  duration: 240,
}
```

### Tool hỗ trợ tạo .lrc

- **[lrcgenerator.com](https://lrcgenerator.com)** - Tạo .lrc online, có chức năng sync theo nhạc
- **[megalobiz.com/lrc](https://www.megalobiz.com/lrc/maker)** - Editor .lrc với preview
- **[Subtitle Edit](https://www.nikse.dk/subtitleedit)** - Phần mềm desktop, chuyên nghiệp

---

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, shadcn/ui
- **State:** React Context
- **Routing:** React Router DOM

## 📄 License

Dự án này chỉ dùng cho mục đích học tập.
