# 🎧 Quản lý Playlist

## Cấu trúc Playlist

Playlist được định nghĩa trong `src/data/sampleSongs.ts`:

```typescript
interface Playlist {
  id: string;           // ID duy nhất
  name: string;         // Tên playlist
  description?: string; // Mô tả (tùy chọn)
  cover: string;        // Đường dẫn ảnh bìa
  songs: Song[];        // Mảng các bài hát
}
```

## Tạo Playlist mới

### Cách 1: Playlist thủ công (chọn từng bài)

```typescript
export const featuredPlaylists: Playlist[] = [
  // ... các playlist khác

  {
    id: 'pl-nhac-buon',
    name: 'Nhạc Buồn Tâm Trạng',
    description: 'Những bài hát buồn cho đêm khuya',
    cover: '/covers/noi-nay-co-anh.jpg',
    songs: [
      sampleSongs.find(s => s.id === '2')!,  // Nơi Này Có Anh
      sampleSongs.find(s => s.id === '5')!,  // Waiting For You
      sampleSongs.find(s => s.id === '6')!,  // Đừng Làm Trái Tim Anh Đau
    ],
  },
];
```

### Cách 2: Playlist tự động (lọc theo điều kiện)

```typescript
{
  id: 'pl-son-tung',
  name: 'Sơn Tùng M-TP Collection',
  description: 'Tuyển tập các bài hit của Sơn Tùng',
  cover: '/covers/co-chac-yeu-la-day.jpg',
  // Tự động lấy tất cả bài của Sơn Tùng
  songs: sampleSongs.filter(song => song.artist.includes('Sơn Tùng')),
},
```

### Cách 3: Playlist theo vị trí (slice)

```typescript
{
  id: 'pl-top-5',
  name: 'Top 5 Hot Nhất',
  description: 'Top 5 bài hát đang hot',
  cover: '/covers/tinh-yeu-mau-nang.jpg',
  // Lấy 5 bài đầu tiên
  songs: sampleSongs.slice(0, 5),
},
```

### Cách 4: Playlist sắp xếp theo lượt nghe

```typescript
{
  id: 'pl-most-played',
  name: 'Nghe Nhiều Nhất',
  description: 'Những bài được nghe nhiều nhất',
  cover: '/covers/chay-ngay-di.jpg',
  // Sắp xếp theo lượt nghe giảm dần, lấy 10 bài
  songs: [...sampleSongs]
    .sort((a, b) => (b.plays || 0) - (a.plays || 0))
    .slice(0, 10),
},
```

## Ví dụ các loại Playlist

### Playlist theo thể loại

```typescript
{
  id: 'pl-vpop',
  name: 'V-Pop Hits',
  description: 'Nhạc Việt Nam hot nhất',
  cover: '/covers/tinh-yeu-mau-nang.jpg',
  songs: sampleSongs.filter(song => song.genre === 'V-Pop'),
},

{
  id: 'pl-ballad',
  name: 'Ballad Việt',
  description: 'Nhạc ballad da diết',
  cover: '/covers/noi-nay-co-anh.jpg',
  songs: sampleSongs.filter(song => song.genre === 'Ballad'),
},
```

### Playlist theo album

```typescript
{
  id: 'pl-sky-tour',
  name: 'Sky Tour Album',
  description: 'Album Sky Tour - Sơn Tùng M-TP',
  cover: '/covers/noi-nay-co-anh.jpg',
  songs: sampleSongs.filter(song => song.album === 'Sky Tour'),
},
```

### Playlist theo năm (nếu có releaseDate)

```typescript
{
  id: 'pl-2024',
  name: 'Nhạc Mới 2024',
  description: 'Những bài hát phát hành năm 2024',
  cover: '/covers/waiting-for-you.jpg',
  songs: sampleSongs.filter(song => 
    song.releaseDate?.startsWith('2024')
  ),
},
```

## Sửa Playlist

```typescript
// Tìm playlist cần sửa và cập nhật
{
  id: 'pl1',                              // Giữ nguyên ID
  name: 'V-Pop Hot 2024',                 // Đổi tên
  description: 'Cập nhật mới nhất!',      // Đổi mô tả
  cover: '/covers/new-cover.jpg',         // Đổi ảnh bìa
  songs: sampleSongs.slice(0, 8),         // Thêm bài mới
},
```

## Xóa Playlist

Tìm và xóa object playlist trong mảng `featuredPlaylists`.

## Tips

### Ảnh bìa playlist

- Dùng ảnh của bài hát đầu tiên
- Hoặc tạo ảnh riêng cho playlist
- Kích thước: 300x300 px (hình vuông)

### ID playlist

- Bắt đầu bằng `pl-` để phân biệt với song ID
- Ví dụ: `pl-vpop`, `pl-chill`, `pl-workout`

### Mô tả

- Ngắn gọn, súc tích
- Mô tả nội dung hoặc tâm trạng của playlist

## 🔗 Liên kết

- [Thêm nhạc](./add-music.md)
- [Cấu trúc dự án](./project-structure.md)
