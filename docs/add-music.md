# 🎵 Hướng dẫn thêm nhạc

## Quy trình thêm bài hát mới

### Bước 1: Chuẩn bị file

**File MP3:**
- Format: `.mp3` (khuyến nghị bitrate 128-320kbps)
- Đặt vào: `public/music/`

**Ảnh bìa:**
- Format: `.jpg` hoặc `.png`
- Kích thước khuyến nghị: 300x300 px (hình vuông)
- Đặt vào: `public/covers/`

**Quy tắc đặt tên file:**
```
✅ tinh-yeu-mau-nang.mp3
✅ noi-nay-co-anh.jpg
❌ Tình Yêu Màu Nắng.mp3  (có dấu, có khoảng trắng)
❌ TinhYeuMauNang.mp3     (viết hoa)
```

Xem chi tiết tại [Quy tắc đặt tên](./naming-conventions.md)

### Bước 2: Thêm vào danh sách

Mở file `src/data/sampleSongs.ts` và thêm object mới vào mảng `sampleSongs`:

```typescript
export const sampleSongs: Song[] = [
  // ... các bài hát khác

  // ==================== BÀI MỚI ====================
  {
    id: '8',                                    // ID duy nhất (string)
    title: 'Tên Bài Hát',                       // Tên hiển thị
    artist: 'Tên Ca Sĩ',                        // Tên ca sĩ/nghệ sĩ
    album: 'Tên Album',                         // Tên album (hoặc 'Single')
    genre: 'V-Pop',                             // Thể loại
    duration: 240,                              // Thời lượng (giây)
    plays: 0,                                   // Lượt nghe ban đầu
    audioUrl: '/music/ten-bai-hat.mp3',         // Đường dẫn file MP3
    cover: '/covers/ten-bai-hat.jpg',           // Đường dẫn ảnh bìa
    lyricsSlug: 'ten-bai-hat-ten-ca-si',        // Slug lyrics (tùy chọn)
  },
];
```

### Bước 3: Kiểm tra

1. Mở app trong browser
2. Tìm bài hát vừa thêm
3. Click play để kiểm tra nhạc phát đúng
4. Kiểm tra ảnh bìa hiển thị đúng

## 📝 Giải thích các trường

| Trường | Kiểu | Bắt buộc | Mô tả |
|--------|------|----------|-------|
| `id` | string | ✅ | ID duy nhất, không trùng |
| `title` | string | ✅ | Tên bài hát hiển thị |
| `artist` | string | ✅ | Tên ca sĩ |
| `album` | string | ❌ | Tên album (mặc định: 'Single') |
| `genre` | string | ❌ | Thể loại nhạc |
| `duration` | number | ✅ | Thời lượng tính bằng giây |
| `plays` | number | ❌ | Lượt nghe (dùng cho xếp hạng) |
| `audioUrl` | string | ✅ | Đường dẫn file MP3 |
| `cover` | string | ✅ | Đường dẫn ảnh bìa |
| `lyricsSlug` | string | ❌ | Slug cho file lyrics |

## 🔢 Cách tính duration (giây)

Công thức: `phút × 60 + giây`

| Thời lượng | Tính toán | Kết quả |
|------------|-----------|---------|
| 3:45 | 3 × 60 + 45 | 225 |
| 4:20 | 4 × 60 + 20 | 260 |
| 5:00 | 5 × 60 + 0 | 300 |

## 🖼️ Về ảnh bìa

**Không có ảnh bìa?** Bạn có thể:
1. Tìm trên Google Images: `"tên bài hát" album cover`
2. Lấy từ YouTube thumbnail
3. Dùng ảnh placeholder tạm thời

**Ảnh không vuông?** Không sao, hệ thống tự động crop và fit.

## ❌ Xóa bài hát

1. Mở `src/data/sampleSongs.ts`
2. Tìm và xóa object bài hát cần xóa
3. (Tùy chọn) Xóa file MP3 và ảnh bìa trong `public/`

## ✏️ Sửa thông tin bài hát

1. Mở `src/data/sampleSongs.ts`
2. Tìm bài hát cần sửa theo `id`
3. Cập nhật các trường cần thay đổi
4. Lưu file

## 🔗 Liên kết

- [Thêm lyrics](./add-lyrics.md)
- [Quy tắc đặt tên](./naming-conventions.md)
- [Quản lý playlist](./manage-playlists.md)
