# 📚 Tài liệu hướng dẫn - Zing MP3 Clone

Chào mừng bạn đến với tài liệu hướng dẫn của dự án Zing MP3 Clone!

## 📖 Danh sách tài liệu

| Tài liệu | Mô tả |
|----------|-------|
| [Cấu trúc dự án](./project-structure.md) | Tổng quan về cấu trúc thư mục và file |
| [Thêm nhạc](./add-music.md) | Hướng dẫn thêm bài hát mới |
| [Thêm lyrics](./add-lyrics.md) | Hướng dẫn thêm lời bài hát (.lrc) |
| [Quy tắc đặt tên](./naming-conventions.md) | Quy tắc đặt tên file và slug |
| [Quản lý playlist](./manage-playlists.md) | Hướng dẫn tạo và quản lý playlist |
| [Xử lý lỗi](./troubleshooting.md) | Các lỗi thường gặp và cách khắc phục |

## 🚀 Bắt đầu nhanh

### Thêm 1 bài hát mới (3 bước)

1. **Đặt file MP3** vào `public/music/ten-bai-hat.mp3`
2. **Đặt ảnh bìa** vào `public/covers/ten-bai-hat.jpg`
3. **Thêm vào danh sách** trong `src/data/sampleSongs.ts`:

```typescript
{
  id: '8',
  title: 'Tên Bài Hát',
  artist: 'Ca Sĩ',
  audioUrl: '/music/ten-bai-hat.mp3',
  cover: '/covers/ten-bai-hat.jpg',
  duration: 240,  // Thời lượng (giây)
  plays: 0,
  genre: 'V-Pop',
  album: 'Single',
}
```

### Thêm lời bài hát (tùy chọn)

1. Tạo file `public/lyrics/ten-bai-hat-ten-ca-si.lrc`
2. Thêm `lyricsSlug: 'ten-bai-hat-ten-ca-si'` vào bài hát

## 🛠️ Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** + **shadcn/ui**
- **React Context** (Player state)
- **React Router DOM** (Routing)

## 📞 Hỗ trợ

Nếu gặp vấn đề, xem [Xử lý lỗi](./troubleshooting.md) hoặc tạo issue trên GitHub.
