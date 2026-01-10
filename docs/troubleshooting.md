# 🔧 Xử lý lỗi thường gặp

## 🎵 Lỗi liên quan đến nhạc

### Nhạc không phát được

**Triệu chứng:** Click play nhưng không có tiếng, hoặc báo lỗi.

**Nguyên nhân & Cách khắc phục:**

| Nguyên nhân | Cách khắc phục |
|-------------|----------------|
| File MP3 không tồn tại | Kiểm tra file có trong `public/music/` |
| Đường dẫn sai | Kiểm tra `audioUrl` trong `sampleSongs.ts` |
| Tên file có dấu/khoảng trắng | Đổi tên theo [quy tắc](./naming-conventions.md) |
| File MP3 bị lỗi | Thử mở bằng phần mềm khác để kiểm tra |

**Kiểm tra đường dẫn:**
```typescript
// Đúng
audioUrl: '/music/tinh-yeu-mau-nang.mp3',

// Sai
audioUrl: 'music/tinh-yeu-mau-nang.mp3',    // Thiếu / đầu
audioUrl: '/Music/tinh-yeu-mau-nang.mp3',   // Sai chữ hoa
audioUrl: '/music/tinh yeu mau nang.mp3',   // Có khoảng trắng
```

### Nhạc phát nhưng duration hiển thị sai

**Nguyên nhân:** Giá trị `duration` trong `sampleSongs.ts` không đúng.

**Cách khắc phục:** Tính lại thời lượng (phút × 60 + giây) và cập nhật.

---

## 🖼️ Lỗi liên quan đến ảnh bìa

### Ảnh bìa không hiển thị

**Kiểm tra:**
1. File ảnh có trong `public/covers/`?
2. Đường dẫn `cover` trong `sampleSongs.ts` đúng chưa?
3. Tên file có đúng quy tắc không? (không dấu, viết thường)

**Đường dẫn đúng:**
```typescript
cover: '/covers/tinh-yeu-mau-nang.jpg',
```

### Ảnh bị vỡ/méo

**Nguyên nhân:** Ảnh quá nhỏ hoặc tỷ lệ kỳ lạ.

**Khắc phục:** Dùng ảnh vuông 300x300 px trở lên.

---

## 📝 Lỗi liên quan đến Lyrics

### Lyrics không hiển thị

**Kiểm tra:**
1. File `.lrc` có trong `public/lyrics/`?
2. `lyricsSlug` trong `sampleSongs.ts` khớp với tên file?
3. Tên file đúng format? (ví dụ: `tinh-yeu-mau-nang-truc-nhan.lrc`)

```typescript
// Đúng
lyricsSlug: 'tinh-yeu-mau-nang-truc-nhan',
// File: public/lyrics/tinh-yeu-mau-nang-truc-nhan.lrc

// Sai
lyricsSlug: 'tinh-yeu-mau-nang-truc-nhan.lrc',  // Không cần đuôi .lrc
```

### Lyrics không đồng bộ với nhạc

**Nguyên nhân:** Timestamp trong file `.lrc` không chính xác.

**Khắc phục:**
1. Mở file `.lrc` và chỉnh sửa timestamp
2. Nghe bài hát và ghi lại thời gian chính xác
3. Cập nhật lại file

### Lyrics bị lỗi ký tự

**Nguyên nhân:** Encoding file không phải UTF-8.

**Khắc phục:**
1. Mở file bằng text editor (VS Code, Notepad++)
2. Save As → Chọn encoding "UTF-8"

---

## 💻 Lỗi khi chạy dự án

### `npm run dev` báo lỗi

**Lỗi:** `Module not found` hoặc `Cannot find module`

**Khắc phục:**
```bash
# Xóa node_modules và cài lại
rm -rf node_modules
npm install
npm run dev
```

### Port 5173 đã được sử dụng

**Lỗi:** `Port 5173 is already in use`

**Khắc phục:**
```bash
# Tìm và kill process đang dùng port
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5173
kill -9 <PID>
```

### TypeScript báo lỗi

**Lỗi:** Type errors trong `sampleSongs.ts`

**Kiểm tra:**
- Tất cả trường bắt buộc có đủ không?
- Kiểu dữ liệu có đúng không?

```typescript
// Các trường bắt buộc
{
  id: '1',           // string
  title: 'Tên',      // string
  artist: 'Ca sĩ',   // string
  cover: '/...',     // string
  audioUrl: '/...',  // string
  duration: 240,     // number (không phải string!)
}
```

---

## 🌐 Lỗi trên trình duyệt

### Nhạc không tự động phát

**Nguyên nhân:** Trình duyệt chặn autoplay.

**Giải pháp:** Đây là behavior mặc định của trình duyệt. User cần click play thủ công lần đầu.

### Console báo lỗi CORS

**Nguyên nhân:** Đang truy cập file từ `file://` protocol.

**Khắc phục:** Chạy qua dev server (`npm run dev`) thay vì mở file trực tiếp.

---

## 📱 Lỗi trên mobile

### Player không hiển thị

**Kiểm tra:** Đảm bảo đã chọn một bài hát để phát.

### Touch không hoạt động

**Khắc phục:** Clear cache trình duyệt và reload.

---

## ❓ Vẫn không khắc phục được?

1. **Kiểm tra Console:** F12 → Tab Console → Xem lỗi chi tiết
2. **Kiểm tra Network:** F12 → Tab Network → Xem file nào load fail
3. **Clear cache:** Ctrl+Shift+R (Windows) hoặc Cmd+Shift+R (Mac)
4. **Restart dev server:** Tắt terminal và chạy lại `npm run dev`

## 🔗 Liên kết

- [Quy tắc đặt tên](./naming-conventions.md)
- [Cấu trúc dự án](./project-structure.md)
- [Thêm nhạc](./add-music.md)
