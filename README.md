# Zing MP3 Clone - Music Streaming App

Ứng dụng phát nhạc trực tuyến clone giao diện Zing MP3.

## 📁 Cấu trúc thư mục

```
project-root/
├── public/                     # Tài nguyên tĩnh (ảnh, nhạc)
│   ├── music/                  # ← THÊM FILE MP3 VÀO ĐÂY
│   ├── covers/                 # ← THÊM ẢNH BÌA VÀO ĐÂY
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
  artist: 'Đoàn Thúy Trang ft. BigDaddy',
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

| # | Tên bài hát | File MP3 | File ảnh bìa |
|---|-------------|----------|--------------|
| 1 | Tình Yêu Màu Nắng | `tinh-yeu-mau-nang.mp3` | `tinh-yeu-mau-nang.jpg` |
| 2 | Nơi Này Có Anh | `noi-nay-co-anh.mp3` | `noi-nay-co-anh.jpg` |
| 3 | Chạy Ngay Đi | `chay-ngay-di.mp3` | `chay-ngay-di.jpg` |
| 4 | Có Chắc Yêu Là Đây | `co-chac-yeu-la-day.mp3` | `co-chac-yeu-la-day.jpg` |
| 5 | Waiting For You | `waiting-for-you.mp3` | `waiting-for-you.jpg` |
| 6 | Đừng Làm Trái Tim Anh Đau | `dung-lam-trai-tim-anh-dau.mp3` | `dung-lam-trai-tim-anh-dau.jpg` |
| 7 | Cô Gái M52 | `co-gai-m52.mp3` | `co-gai-m52.jpg` |

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, shadcn/ui
- **State:** React Context
- **Routing:** React Router DOM

## 📄 License

Dự án này chỉ dùng cho mục đích học tập.
