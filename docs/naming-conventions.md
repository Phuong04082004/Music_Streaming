# 📛 Quy tắc đặt tên

## Nguyên tắc chung

| Quy tắc | Ví dụ đúng | Ví dụ sai |
|---------|------------|-----------|
| Viết thường | `tinh-yeu-mau-nang` | `Tinh-Yeu-Mau-Nang` |
| Không dấu tiếng Việt | `tinh-yeu-mau-nang` | `tình-yêu-màu-nắng` |
| Dùng gạch ngang `-` thay khoảng trắng | `tinh-yeu-mau-nang` | `tinh yeu mau nang` |
| Không ký tự đặc biệt | `waiting-for-you` | `waiting_for_you!` |

## Quy tắc theo loại file

### 🎵 File nhạc (MP3)

**Format:** `ten-bai-hat.mp3`

```
public/music/
├── tinh-yeu-mau-nang.mp3
├── noi-nay-co-anh.mp3
├── chay-ngay-di.mp3
├── waiting-for-you.mp3
└── co-gai-m52.mp3
```

### 🖼️ Ảnh bìa

**Format:** `ten-bai-hat.jpg` hoặc `ten-bai-hat.png`

```
public/covers/
├── tinh-yeu-mau-nang.jpg
├── noi-nay-co-anh.jpg
├── chay-ngay-di.jpg
└── waiting-for-you.png
```

### 📝 File lyrics (.lrc)

**Format:** `ten-bai-hat-ten-ca-si.lrc`

```
public/lyrics/
├── tinh-yeu-mau-nang-truc-nhan.lrc
├── noi-nay-co-anh-son-tung.lrc
├── chay-ngay-di-son-tung.lrc
├── waiting-for-you-mono.lrc
└── co-gai-m52-huyr.lrc
```

**Tại sao lyrics cần thêm tên ca sĩ?**
- Tránh trùng tên khi có nhiều version của cùng bài hát
- Dễ phân biệt giữa bản gốc, cover, remix

## Xử lý các trường hợp đặc biệt

### Bài hát có nhiều ca sĩ

**Cách 1:** Dùng ca sĩ chính
```
tinh-yeu-mau-nang-truc-nhan.lrc       # Trúc Nhân x Min
co-gai-m52-huyr.lrc                    # HuyR ft. Tùng Viu
```

**Cách 2:** Gộp tên (nếu cần phân biệt)
```
tinh-yeu-mau-nang-truc-nhan-min.lrc
```

### Bài hát trùng tên khác ca sĩ

```
em-cua-ngay-hom-qua-son-tung.lrc      # Sơn Tùng M-TP
em-cua-ngay-hom-qua-toc-tien.lrc      # Tóc Tiên (cover)
```

### Bài hát có remix/acoustic/live

```
chay-ngay-di-son-tung.lrc             # Bản gốc
chay-ngay-di-remix-son-tung.lrc       # Remix
chay-ngay-di-acoustic-son-tung.lrc    # Acoustic
chay-ngay-di-live-son-tung.lrc        # Live version
```

### Tên có số

```
co-gai-m52.mp3                         # ✅ Giữ nguyên số
22-mono.lrc                            # ✅ Số ở đầu OK
```

### Tên tiếng Anh

```
waiting-for-you.mp3                    # ✅ Giữ nguyên
dont-go.mp3                            # ✅ Bỏ dấu '
cant-help-falling-in-love.mp3          # ✅ Bỏ dấu '
```

## Bảng chuyển đổi tiếng Việt → không dấu

| Có dấu | Không dấu |
|--------|-----------|
| à á ả ã ạ â ầ ấ ẩ ẫ ậ ă ằ ắ ẳ ẵ ặ | a |
| è é ẻ ẽ ẹ ê ề ế ể ễ ệ | e |
| ì í ỉ ĩ ị | i |
| ò ó ỏ õ ọ ô ồ ố ổ ỗ ộ ơ ờ ớ ở ỡ ợ | o |
| ù ú ủ ũ ụ ư ừ ứ ử ữ ự | u |
| ỳ ý ỷ ỹ ỵ | y |
| đ | d |

## Ví dụ chuyển đổi

| Tên gốc | Tên file |
|---------|----------|
| Tình Yêu Màu Nắng | `tinh-yeu-mau-nang` |
| Nơi Này Có Anh | `noi-nay-co-anh` |
| Đừng Làm Trái Tim Anh Đau | `dung-lam-trai-tim-anh-dau` |
| Có Chắc Yêu Là Đây | `co-chac-yeu-la-day` |
| Waiting For You | `waiting-for-you` |
| Cô Gái M52 | `co-gai-m52` |

## Tool chuyển đổi online

- [vn2telex.com](https://vn2telex.com) - Chuyển tiếng Việt sang không dấu
- [bodeconvert.com](https://www.bodeconvert.com/vi/tool/bo-dau-tieng-viet/) - Bỏ dấu tiếng Việt

## 🔗 Liên kết

- [Thêm nhạc](./add-music.md)
- [Thêm lyrics](./add-lyrics.md)
- [Cấu trúc dự án](./project-structure.md)
