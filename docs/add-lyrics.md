# 📝 Hướng dẫn thêm Lyrics (Lời bài hát)

## Định dạng file .lrc

File `.lrc` là định dạng chuẩn quốc tế cho lời bài hát có đồng bộ thời gian.

### Cấu trúc cơ bản

```lrc
[ti:Tên bài hát]
[ar:Ca sĩ]
[al:Album]

[00:00.00]♪ Nhạc dạo ♪
[00:15.50]Câu hát đầu tiên
[00:20.30]Câu hát thứ hai
[00:25.00]Câu hát thứ ba
[00:30.00]...
```

### Giải thích format thời gian

Format: `[phút:giây.mili giây]`

| Timestamp | Ý nghĩa |
|-----------|---------|
| `[00:00.00]` | 0 giây (bắt đầu) |
| `[00:15.50]` | 15.5 giây |
| `[01:30.00]` | 1 phút 30 giây |
| `[02:45.80]` | 2 phút 45.8 giây |

## Quy trình thêm lyrics

### Bước 1: Tìm lời bài hát

**Nguồn tìm lời tiếng Việt:**
- [Nhạc Của Tui](https://www.nhaccuatui.com) - Có sẵn file .lrc
- [ZingMP3](https://zingmp3.vn) - Xem lời và tự sync
- [Chiasenhac](https://chiasenhac.vn) - Lời bài hát

**Nguồn tìm lời tiếng Anh:**
- [Genius](https://genius.com) - Lời chi tiết
- [Musixmatch](https://www.musixmatch.com) - Nhiều ngôn ngữ
- [AZLyrics](https://www.azlyrics.com) - Lời bài hát

### Bước 2: Tạo file .lrc với AI

**Prompt mẫu cho ChatGPT/Gemini/Claude:**

```
Tôi có lời bài hát "[Tên bài hát]" của [Ca sĩ].
Bài hát dài khoảng [X phút Y giây].

Lời bài hát:
---
[Dán toàn bộ lời bài hát vào đây]
---

Yêu cầu:
1. Tạo file .lrc với timestamp cho mỗi câu
2. Ước lượng thời gian dựa trên tổng thời lượng
3. Phần nhạc dạo/không lời đánh dấu bằng ♪
4. Chỉ output nội dung file .lrc, không giải thích

Ví dụ format output:
[ti:Tên bài hát]
[ar:Ca sĩ]
[00:00.00]♪ Nhạc dạo ♪
[00:15.00]Câu hát đầu tiên
...
```

**Prompt nâng cao (chính xác hơn):**

```
Tôi có lời bài hát "[Tên bài hát]" - [Ca sĩ].
Tổng thời lượng: [X:XX]

Cấu trúc bài hát:
- Intro: 0:00 - 0:15
- Verse 1: 0:15 - 0:45
- Chorus: 0:45 - 1:15
- Verse 2: 1:15 - 1:45
- Chorus: 1:45 - 2:15
- Bridge: 2:15 - 2:45
- Chorus: 2:45 - 3:15
- Outro: 3:15 - 3:30

Lời bài hát:
---
[Dán lời vào đây, chia theo đoạn]
---

Tạo file .lrc với timestamp chính xác theo cấu trúc trên.
```

### Bước 3: Tinh chỉnh thủ công

1. Mở bài hát và file .lrc cùng lúc
2. Nghe từng câu và so sánh với timestamp
3. Sửa lại timestamp cho khớp với lời hát thực tế
4. Chú ý các đoạn nhạc dạo (không có lời)

**Mẹo tinh chỉnh:**
- Timestamp nên bắt đầu trước khi ca sĩ hát ~0.2-0.5 giây
- Các câu ngắn: khoảng 3-5 giây
- Các câu dài: khoảng 5-8 giây
- Nhạc dạo: đánh dấu bằng `♪ ♪ ♪` hoặc `♪ Nhạc dạo ♪`

### Bước 4: Lưu file

**Đặt tên file:** `ten-bai-hat-ten-ca-si.lrc`

```
public/lyrics/
├── tinh-yeu-mau-nang-truc-nhan.lrc
├── noi-nay-co-anh-son-tung.lrc
├── chay-ngay-di-son-tung.lrc
├── chay-ngay-di-remix-son-tung.lrc   # Có remix
└── ...
```

### Bước 5: Cập nhật sampleSongs.ts

Thêm `lyricsSlug` vào bài hát tương ứng:

```typescript
{
  id: '1',
  title: 'Tình Yêu Màu Nắng',
  artist: 'Trúc Nhân x Min',
  audioUrl: '/music/tinh-yeu-mau-nang.mp3',
  cover: '/covers/tinh-yeu-mau-nang.jpg',
  lyricsSlug: 'tinh-yeu-mau-nang-truc-nhan',  // ← Thêm dòng này
  duration: 237,
}
```

**Lưu ý:** `lyricsSlug` = tên file `.lrc` (không có đuôi `.lrc`)

## 🛠️ Tool hỗ trợ tạo .lrc

### Online Tools

| Tool | Mô tả | Link |
|------|-------|------|
| LRC Generator | Tạo .lrc online, sync theo nhạc | [lrcgenerator.com](https://lrcgenerator.com) |
| Megalobiz | Editor .lrc với preview | [megalobiz.com/lrc](https://www.megalobiz.com/lrc/maker) |
| LRC Maker | Đơn giản, dễ dùng | [lrcmaker.com](https://www.lrcmaker.com) |

### Desktop Software

| Tool | Platform | Mô tả |
|------|----------|-------|
| Subtitle Edit | Windows/Mac/Linux | Chuyên nghiệp, nhiều tính năng |
| MiniLyrics | Windows | Tự động tìm và sync lyrics |
| Lyrics Editor | macOS | Native app cho Mac |

## 📋 Ví dụ file .lrc hoàn chỉnh

```lrc
[ti:Nơi Này Có Anh]
[ar:Sơn Tùng M-TP]
[al:Sky Tour]

[00:00.00]♪ Nhạc dạo ♪
[00:18.50]Nơi này có anh
[00:21.80]Nơi này có em
[00:25.00]Nơi nào có ai thì cũng tìm được về
[00:31.50]Nơi này có anh
[00:34.80]Chờ em bên hiên
[00:38.00]Dẫu cho thời gian có đổi thay mãi mãi
[00:44.50]♪ ♪ ♪
[00:52.00]Khi bên em là khi anh yêu đời
[00:58.50]Là khi anh thấy trong tim mình có những điều rất tuyệt vời
...
```

## ❓ FAQ

**Q: Bài hát không có lyrics thì sao?**
A: Không cần thêm `lyricsSlug`. Hệ thống sẽ hiển thị "Chưa có lời cho bài hát này".

**Q: Có thể dùng timestamp đơn giản hơn không?**
A: Có, `[00:15.00]` và `[00:15]` đều được chấp nhận.

**Q: Làm sao biết thời lượng chính xác của từng câu?**
A: Nghe bài hát và ghi lại thời điểm bắt đầu mỗi câu. Hoặc dùng các tool online.

## 🔗 Liên kết

- [Quy tắc đặt tên](./naming-conventions.md)
- [Thêm nhạc](./add-music.md)
- [Xử lý lỗi](./troubleshooting.md)
