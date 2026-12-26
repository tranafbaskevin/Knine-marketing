# Website Knine Marketing

Website giới thiệu của Knine Marketing: video ngắn đã làm cho khách, ảnh hậu trường, gói dịch vụ và nút liên hệ Zalo. Tài liệu này ghi lại toàn bộ cấu tạo của trang và cách sửa từng phần.

Cập nhật: 26/12/2026

## Mục lục

1. [Tóm tắt](#1-tóm-tắt)
2. [Các file trong kho](#2-các-file-trong-kho)
3. [Các phần trên trang](#3-các-phần-trên-trang)
4. [Phần tương tác hoạt động thế nào](#4-phần-tương-tác-hoạt-động-thế-nào)
5. [Danh sách video](#5-danh-sách-video)
6. [Danh sách ảnh hậu trường](#6-danh-sách-ảnh-hậu-trường)
7. [Cách sửa thường gặp](#7-cách-sửa-thường-gặp)
8. [Màu, chữ và bố cục](#8-màu-chữ-và-bố-cục)
9. [Xem thử trên máy](#9-xem-thử-trên-máy)
10. [Đăng lên mạng](#10-đăng-lên-mạng)
11. [Đã kiểm tra và chưa kiểm tra](#11-đã-kiểm-tra-và-chưa-kiểm-tra)
12. [Việc còn mở](#12-việc-còn-mở)
13. [Lịch sử thay đổi](#13-lịch-sử-thay-đổi)
14. [Lỗi hay gặp](#14-lỗi-hay-gặp)

## 1. Tóm tắt

| Mục | Hiện tại |
|---|---|
| Loại trang | Một trang HTML tĩnh, không cần cài đặt hay build, không có cơ sở dữ liệu |
| Nội dung | 9 ngành, 25 thương hiệu và dự án, 50 video (tổng 40 phút 17 giây), 11 ảnh hậu trường |
| Dung lượng | Khoảng 246 MB, trong đó video 239 MB |
| Ngôn ngữ | Tiếng Việt |
| Liên hệ trên trang | Zalo và hotline 0386 693 551 |
| Dịch vụ bên ngoài | Google Fonts (phông Archivo) và link Zalo |
| Mã nguồn | Lưu ở kho GitHub này |
| Địa chỉ web | https://knine-marketing.pages.dev (Cloudflare Pages) |

Trang không có form gửi dữ liệu, không đặt cookie và không có mã đo lượt xem.

## 2. Các file trong kho

```text
.
├── index.html      Toàn bộ trang: nội dung, giao diện và phần tương tác
├── favicon.svg     Biểu tượng trên tab trình duyệt
├── _worker.js      Giúp video phát được trên iPhone/Safari khi chạy ở Cloudflare Pages
├── HUONG-DAN.txt   Hướng dẫn ngắn đi kèm bộ file
├── README.md       Tài liệu này
├── bts/            11 ảnh hậu trường (.jpg)
└── v/              50 video (.mp4) và 50 ảnh bìa cùng tên (.jpg)
```

Quy tắc quan trọng:

- Mỗi video cần **hai file cùng tên** trong `v/`, ví dụ `bunbo.mp4` và `bunbo.jpg`.
- Đổi tên file thì phải đổi cả tên trong `index.html`.
- Tên file chỉ dùng chữ thường không dấu, số và gạch ngang. Khi lên mạng, `Bunbo.mp4` và `bunbo.mp4` là hai file khác nhau.
- Đường dẫn trong trang đều là tương đối, nên trang chạy được ở bất kỳ tên miền hay thư mục nào.

`index.html` chia làm ba khối theo thứ tự: `<style>` (giao diện), `<body>` (nội dung chữ) và `<script>` (danh sách video, dữ liệu ý tưởng, tương tác).

## 3. Các phần trên trang

| Thứ tự | Phần | Tìm trong index.html | Nội dung |
|---|---|---|---|
| 1 | Thanh menu | `<nav` | Tên Knine, link tới từng mục, nút Zalo. Màn hình từ 1000px trở xuống ẩn các link, giữ tên |
| 2 | Đầu trang | `id="top"` | Câu giới thiệu và "máy quay" kéo được trên ảnh hậu trường |
| 3 | Con số | `class="nums"` | Số thương hiệu và số ngành tự đếm; "380+" gõ tay |
| 4 | Hậu trường | `id="hau-truong"` | 6 ảnh, bấm để xem lớn |
| 5 | Dự án | `id="du-an"` | 9 ngành, mỗi ngành liệt kê thương hiệu và video |
| 6 | Lên ý tưởng | `id="y-tuong"` | Khách chọn ngành, kiểu, mục tiêu để ra khung kịch bản |
| 7 | Gói dịch vụ | `id="goi"` | Gói xây kênh chỉ từ 5 triệu 9/tháng và 5 dịch vụ |
| 8 | Liên hệ | `id="lienhe"` | 4 bước làm việc, số điện thoại, nút Zalo |
| 9 | Chân trang | `<footer` | Hotline, tháng cập nhật |
| 10 | Thanh nút dưới màn hình | `class="bar"` | Gọi ngay và Nhắn Zalo, hiện khi màn hình từ 820px trở xuống |

Năm dịch vụ đang ghi: Review tận nơi, Review chuyên sâu, Xây kênh thương hiệu, Bếp online & giả live, Sáng tạo chuyên nghiệp.

Có thể gửi link mở thẳng một ngành bằng cách thêm mã ngành sau địa chỉ, ví dụ `.../#spa`. Các mã: `#bep-online`, `#nha-hang`, `#tiem-banh`, `#ca-phe`, `#spa`, `#thoi-trang`, `#thuong-hieu`, `#dich-vu`, `#hai-trend`.

## 4. Phần tương tác hoạt động thế nào

### Máy quay ở đầu trang

- Khách kéo chiếc điện thoại để ngắm ảnh hậu trường, hoặc bấm vào chỗ bất kỳ trên ảnh để máy lướt tới. Trên bàn phím dùng phím mũi tên và Enter.
- Bấm nút đỏ: màn hình điện thoại phát video thành phẩm, không tiếng. Chạm vào màn hình để mở lớn, có tiếng.
- Khi mới vào trang, máy tự lướt vài điểm rồi dừng. Khách chạm vào là máy dừng tự chạy.
- Có 3 buổi quay, nằm ở `const SCENE`:

| Ảnh | Video phát ra | Thương hiệu |
|---|---|---|
| `bts/hero.jpg` | `v/coco-raylo.mp4` | Cocolala Bakery |
| `bts/nem-cua-be.jpg` | `v/vyanh-nem.mp4` | Bếp Nhà Vy Anh |
| `bts/lau-bo.jpg` | `v/knc-rieucua.mp4` | Lẩu Bò Khu Nhà Cháy |

### Xem video

- Máy tính: rê chuột vào video là chạy thử không tiếng; bấm để mở lớn; phím trái phải để chuyển.
- Điện thoại: bấm để mở lớn, vuốt lên để sang video sau, vuốt xuống để về video trước.
- Nút "Mở ngẫu nhiên một video" chọn một trong 50 video.

### Thử lên ý tưởng video

Khách chọn ba mục, có thể gõ tên quán. Trang ghép ra kịch bản 3 đoạn (3 giây đầu, phần giữa, đoạn kết) và gợi ý một video đã làm.

- Ngành (`const TYPE`): Quán ăn, nhà hàng; Bếp online; Tiệm bánh; Cà phê, trà; Spa, làm đẹp; Bida, giải trí.
- Kiểu (`const STYLE`): Góc nhìn khách (POV); Chủ quán lên hình; Cận cảnh, ít lời; Tình huống hài.
- Mục tiêu (`const GOAL`): Kéo khách mới; Giới thiệu cái mới; Đẩy khuyến mãi.

Tổng cộng 72 cách kết hợp, đều từ câu viết sẵn trong file, không gọi AI hay máy chủ. Nút "Chép ý tưởng" chép nội dung để khách tự dán vào Zalo; trang không tự gửi và không lưu lại.

## 5. Danh sách video

Cột "File" là tên trong `v/`, bỏ đuôi `.mp4`.

### Bếp online & giao món (`bep-online`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| Bếp Nhà Vy Anh | Bộ 3 xôi Bắc | `vyanh-xoi` | 1:08 | 7,5 |
|  | Siêu phẩm chim bồ câu quay | `vyanh-chim` | 0:58 | 5,8 |
|  | Nem cua bể chiên giòn | `vyanh-nem` | 1:09 | 7,5 |
|  | Combo lẩu thần thánh | `vyanh-lau` | 1:06 | 8,6 |
| Bếp Hương | Chả mực giã tay Hạ Long | `bh-chamuc` | 0:44 | 4,3 |
|  | Giả cầy cho ngày đổi gió | `bh-giacay` | 0:41 | 3,7 |
| Bếp Hương Quê | Chả cá Lã Vọng | `bhq-chaca` | 0:52 | 5,5 |
|  | Lẩu ếch măng chua | `bhq-lauech` | 0:36 | 4,5 |
| Chuan Xiang 18 Wan | Đậu phụ Tứ Xuyên cay tê | `cx-dauphu` | 0:35 | 4,6 |
|  | Chị ơi, 120K ăn đồ Trung được không? | `cx-chioi` | 0:42 | 5,4 |

### Nhà hàng & quán ăn (`nha-hang`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| Lẩu Bò Khu Nhà Cháy | Lẩu riêu cua bắp hoa | `knc-rieucua` | 0:49 | 6,1 |
|  | Ếch núp lùm | `knc-ech` | 0:22 | 2,4 |
|  | Mỳ xào Sing đảo lửa | `knc-myxao` | 0:27 | 3,7 |
| Buffet Lẩu Chay 49K | Buffet lẩu chay 49K | `chay-final` | 0:42 | 5,0 |
|  | POV một chiều ở quán | `chay-pov` | 1:13 | 8,3 |
| Gánh Hàng Ngan | Ngan cháy tỏi | `ngan-toi` | 0:44 | 4,5 |
|  | Phở cuốn chấm chuẩn vị | `ngan-phocuon` | 1:17 | 7,4 |
| Bún bò O Văn | Bún bò O Văn Quận 4 | `bunbo` | 0:54 | 6,6 |

### Tiệm bánh (`tiem-banh`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| Cocolala Bakery | Khám phá bánh mới ra lò | `coco-raylo` | 0:40 | 4,4 |
|  | Đại tiệc 39K còn 9K | `coco-9k` | 0:48 | 6,4 |
|  | Càn quét donut 10 ngày | `coco-donut` | 1:05 | 7,0 |
|  | Giới thiệu bánh kiểu hài | `coco-hai` | 0:54 | 4,9 |

### Cà phê & trà (`ca-phe`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| Cà Hê Tỉ Tê | Ba món best seller | `tite-nuoc` | 0:26 | 1,1 |
|  | The Art of espresso | `tite-art` | 0:18 | 1,7 |
| Việt An Trà | Vibe quán khi thành phố lên đèn | `vat-6` | 0:23 | 2,3 |
|  | Trend biến hình | `vat-trend` | 0:07 | 0,8 |
| Làng Cà Phê Bản Địa | Quán chill mở 24/7 | `lang-dd` | 0:53 | 6,5 |
|  | Freeship bán kính 3km | `lang-ship` | 0:34 | 4,3 |

### Spa & làm đẹp (`spa`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| Pattaya Spa | Massage body kiểu Thái | `pattaya-body` | 1:38 | 6,8 |
|  | Gội đầu dưỡng sinh | `pattaya-goi` | 1:43 | 9,0 |
| HANI Skinlab | Phát hiện spa chăm da ở Trường Thọ | `hani-truongtho` | 0:33 | 3,1 |
|  | POV đi spa một mình | `hani-pov` | 0:46 | 4,1 |

### Thời trang (`thoi-trang`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| Giày Milina | Sapo Bảo An best seller | `milina-baoan` | 1:02 | 5,4 |
| Lookbook người mẫu | Outfit ren đen | `look-f6` | 0:20 | 1,6 |
|  | Set nâu cá tính | `look-f7` | 0:30 | 2,7 |
|  | Set tennis xanh | `look-setxanh` | 0:13 | 0,8 |

### Xây dựng thương hiệu (`thuong-hieu`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| Yến Sào Thiên Triều | Đối thủ của yến sào Thiên Triều | `yen-doithu` | 1:04 | 4,0 |
|  | Quà tặng mẹ 20/10 | `yen-quatang` | 0:46 | 2,7 |
| Bất động sản | Sở hữu view kênh đào | `bds-an` | 0:48 | 4,1 |
|  | Căn 2PN tiêu chuẩn cao cấp | `bds-ngoc` | 1:10 | 5,8 |
| Review công nghệ | Review SSD Samsung 980 Pro (khung ngang) | `tech-ssd` | 1:01 | 4,2 |

### Giải trí & dịch vụ (`dich-vu`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| 72 Billiards | Chơi bida chỉ từ 1K/phút | `bida-72` | 0:31 | 2,1 |
| Win Billiards Club | Chơi tẹt ga chỉ 54K/giờ | `bida-win` | 1:02 | 5,0 |
| KAEN Da Billiards | Địa điểm vui chơi xịn sò Sài Gòn | `bida-kaen` | 0:26 | 7,7 |
| Kênh tiệm xăm | Có mấy đồng bạc mà nỡ xăm quỵt | `xam-quyt` | 0:49 | 5,0 |
|  | Khách nghĩ và thợ nghĩ | `xam-khachnghi` | 0:33 | 1,8 |
|  | Xăm giấy khen | `xam-giaykhen` | 0:48 | 3,9 |

### Hài văn phòng & phim ngắn (`hai-trend`)

| Thương hiệu | Tiêu đề trên trang | File | Dài | MB |
|---|---|---|---|---|
| Kênh văn phòng hài hước | Khách complain, nhân viên mỏ hỗn | `vp-complain` | 0:17 | 1,2 |
|  | 5 quy tắc làm việc | `vp-quytac` | 0:49 | 2,7 |
| Phim ngắn thời trang | Who's that girl? (khung ngang) | `film-doan` | 2:21 | 14,2 |

## 6. Danh sách ảnh hậu trường

| File trong bts/ | Dùng ở | Chú thích trên trang |
|---|---|---|
| `bep-nha.jpg` | Mục Hậu trường | Quay món tại bếp nhà |
| `cocolala.jpg` | Chưa dùng, để dành |  |
| `gimbal.jpg` | Mục Hậu trường | Quay chuyển động bằng gimbal |
| `hero.jpg` | Đầu trang (Cocolala) |  |
| `ho-boi.jpg` | Mục Hậu trường | Xem lại cảnh cùng kịch bản |
| `lau-bo.jpg` | Đầu trang (Lẩu Bò) |  |
| `mon-thai.jpg` | Mục Hậu trường | Bàn món Thái, hai đèn LED và máy đặt chân |
| `nem-cua-be.jpg` | Đầu trang (Bếp Nhà Vy Anh) |  |
| `nha-chay.jpg` | Mục Liên hệ |  |
| `review-mon.jpg` | Mục Hậu trường | Quay review món tại quán |
| `san-vuon.jpg` | Mục Hậu trường | Dựng đèn quay nấu ăn ngoài sân |

## 7. Cách sửa thường gặp

Mở `index.html` bằng [Visual Studio Code](https://code.visualstudio.com) hoặc Notepad, bấm Ctrl+F để tìm đoạn cần sửa. Nên lưu lại (commit) bản đang chạy tốt trước khi sửa.

### Đổi số điện thoại hoặc Zalo

Dùng Tìm và thay thế tất cả, làm đủ hai lượt:

1. `0386693551` (9 chỗ, trong link Zalo và link gọi)
2. `0386 693 551` (2 chỗ, là số hiện trên trang)

### Đổi giá hoặc nội dung gói

Tìm `id="goi"`. Giá nằm ở `<div class="price"><span>CHỈ TỪ</span>5 TRIỆU 9<small> / THÁNG</small></div>`. Nếu đổi giá, sửa cả tiêu đề "Chỉ từ 197K mỗi ngày" ngay phía trên: 5.900.000 chia 30 ngày là khoảng 197.000 đồng. Giá dài hơn "5 TRIỆU 9" thì xem lại trên điện thoại để chắc chắn vẫn nằm gọn một dòng.

### Thêm một video cho thương hiệu đã có

1. Nén video và tạo ảnh bìa (lệnh bên dưới), chép cả hai vào `v/`, ví dụ `bunbo-2.mp4` và `bunbo-2.jpg`.
2. Tìm `const D=`, thêm thời lượng tính bằng giây. Số thứ hai là `0` nếu khung dọc, `1` nếu khung ngang:

   ```js
   "bunbo-2":[45,0],
   ```

3. Tìm tên thương hiệu trong `const IND=`, thêm vào danh sách `v`:

   ```js
   v:[["bunbo","Bún bò O Văn Quận 4"],["bunbo-2","Tiêu đề video mới"]]
   ```

### Thêm thương hiệu mới

Trong `const IND=`, tìm ngành phù hợp và thêm một dòng vào `brands`. Giữa hai thương hiệu phải có dấu phẩy:

```js
{n:"Tên quán",p:"Địa chỉ",d:"Mô tả ngắn.",f:["Kiểu quay","Điểm nhấn"],v:[["ten-file","Tiêu đề video"]]},
```

`n` là tên, `p` địa chỉ, `d` mô tả, `f` các kiểu nội dung, `v` danh sách video. Số thương hiệu ở đầu trang tự tăng.

### Thêm ngành mới

Thêm một khối vào `const IND=` với `id` (không dấu, không trùng), `name`, `lead` (câu giới thiệu) và `brands`.

### Xóa một video

Trước khi xóa, tìm tên file trong cả `index.html`. Các video sau còn được dùng ở phần máy quay hoặc phần ý tưởng, nên phải thay bằng video khác ở đó trước, nếu không phần tương tác sẽ hỏng:

`bh-giacay`, `bida-72`, `bida-kaen`, `bida-win`, `chay-pov`, `coco-9k`, `coco-donut`, `coco-hai`, `coco-raylo`, `cx-chioi`, `hani-pov`, `hani-truongtho`, `knc-myxao`, `knc-rieucua`, `lang-dd`, `lang-ship`, `ngan-phocuon`, `pattaya-goi`, `tite-nuoc`, `vat-trend`, `vyanh-nem`, `vyanh-xoi`, `xam-khachnghi`.

### Thay ảnh hậu trường

Cách nhanh nhất là chép ảnh mới đè lên ảnh cũ, giữ nguyên tên. Ảnh hiện nặng khoảng 0,2 đến 0,6 MB. Chú thích của mục Hậu trường nằm ở `const MOS`. Với 3 ảnh đầu trang, các cặp số `f` trong `const SCENE` là điểm máy ngắm tới, tính theo tỉ lệ ngang và dọc của ảnh từ 0 đến 1.

### Nén video và tạo ảnh bìa

Cần cài [FFmpeg](https://ffmpeg.org). Với video dọc:

```bash
ffmpeg -i goc.mov -vf "scale=720:-2" -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart ten-file.mp4
ffmpeg -ss 1 -i ten-file.mp4 -frames:v 1 -vf "scale=540:-2" -q:v 4 ten-file.jpg
```

Video ngang thì đổi `720` thành `1280` và `540` thành `960`. Nếu ảnh bìa bị tối hoặc nhòe, đổi `-ss 1` thành giây khác. Mỗi file phải dưới 25 MB để đăng được lên Cloudflare Pages.

## 8. Màu, chữ và bố cục

Màu lấy từ áo của team, khai báo ở dòng `:root` đầu phần `<style>`:

| Tên | Mã | Dùng cho |
|---|---|---|
| `--black` | #0b0c0f | Nền tối, đầu trang |
| `--coal` | #17191f | Nền phụ trên vùng tối |
| `--white` | #ffffff | Nền sáng |
| `--paper` | #f3f4f6 | Nền xám nhạt |
| `--blue` | #1d56f0 | Nút chính, mục Lên ý tưởng |
| `--sky` | #7cc4ff | Điểm nhấn trên nền tối |
| `--mute` | #565c68 | Chữ phụ |

- Phông chữ: Archivo, tải từ Google Fonts. Mất mạng thì trang dùng phông có sẵn của máy.
- Bố cục đổi ở ba mốc: 1000px, 820px và 600px (tìm `@media`).
- Khách bật chế độ giảm chuyển động trên thiết bị thì phần tự chạy và hiệu ứng được tắt.

## 9. Xem thử trên máy

Bấm đúp vào `index.html` để mở bằng trình duyệt. Cần có đủ thư mục `v` và `bts` bên cạnh.

Trước khi đăng, nên thử: kéo máy quay và bấm nút đỏ, mở vài video, đổi ngành, chép ý tưởng, bấm Zalo, và xem trên điện thoại.

## 10. Đăng lên mạng

Kho GitHub dùng để lưu và theo dõi các lần sửa. Web chạy ở Cloudflare Pages theo cách kéo thả, nên **sửa trên GitHub thì web chưa tự đổi**. Mỗi lần cập nhật:

1. Sửa và xem thử trên máy.
2. Commit rồi push lên GitHub.
3. Vào [Cloudflare](https://dash.cloudflare.com), mục Workers & Pages, mở dự án của knine-marketing.pages.dev, bấm Create a new deployment, chọn production, rồi kéo bộ file vào.
4. Mở web, bấm Ctrl+F5 để xem bản mới.

Lưu ý:

- File nằm trong bộ đăng thì ai cũng mở được. Vì vậy **chỉ để `README.md` trong kho GitHub, bỏ ra khỏi bộ file khi kéo lên Cloudflare**. `HUONG-DAN.txt` cũng không cần đăng.
- Luôn giữ `_worker.js` cạnh `index.html`. File này trả video theo từng đoạn, cách mà iPhone/Safari cần để phát.
- Giới hạn khi kéo thả: 1.000 file, mỗi file 25 MiB ([tài liệu Cloudflare](https://developers.cloudflare.com/pages/get-started/direct-upload/)). Video lớn nhất hiện nay là `film-doan.mp4`, 14,2 MB.
- Dự án tạo bằng kéo thả không chuyển sang tự cập nhật từ GitHub được. Muốn push là web tự đổi thì tạo một dự án Pages mới, chọn kết nối Git.
- Không để mật khẩu, hợp đồng hay thông tin riêng của khách trong kho này.

## 11. Đã kiểm tra và chưa kiểm tra

Đã kiểm tra ngày 26/12/2026 bằng trình duyệt Chromium tự động, ở ba cỡ màn hình (máy tính 1440px, máy tính bảng 720px, điện thoại 390px):

- Không lỗi script, không tràn ngang.
- Kéo máy quay, đổi buổi quay, nút đỏ, nút chép ý tưởng, nút ngẫu nhiên đều chạy.
- Mở được `index.html` trực tiếp từ bộ file, ngoài claude.ai.

Đã kiểm tra trên https://knine-marketing.pages.dev ngày 26/12/2026:

- `index.html` trên web giống hệt bản trong bộ file.
- Đủ 50 video, 50 ảnh bìa và 11 ảnh hậu trường, không thiếu file nào.
- `_worker.js` hoạt động: cả 50 video đều trả được từng đoạn (mã 206), đúng cách iPhone/Safari cần.

Chưa kiểm tra:

- Bấm xem video trên iPhone thật ở knine-marketing.pages.dev. Phía máy chủ đã đúng, còn thiếu bước thử trên máy thật.
- Safari, Firefox và các máy Android thật.
- Tốc độ tải trên mạng di động yếu.

## 12. Việc còn mở

- [ ] Gói chỉ từ 5 triệu 9: chưa ghi số video mỗi tháng và có gồm đăng bài hay không. Trang đang ghi "Nhắn Zalo để nhận chi tiết gói".
- [ ] Bổ sung các video khách còn lại chưa có trên trang.
- [ ] Bấm thử vài video trên iPhone thật ở knine-marketing.pages.dev.
- [ ] Chưa có ảnh xem trước khi gửi link qua Zalo hoặc Facebook (`og:image`). Thêm được sau khi chốt dùng địa chỉ knine-marketing.pages.dev lâu dài.
- [ ] Chưa có công cụ đo lượt xem và lượt bấm Zalo.
- [ ] Con số "380+ video đã sản xuất" gõ tay, cần tự cập nhật khi có thay đổi.

## 13. Lịch sử thay đổi

**26/12/2026**

- Thiết kế lại toàn trang theo màu áo team, thêm ảnh hậu trường, bố cục riêng cho điện thoại.
- Thêm máy quay kéo được, phần lên ý tưởng, xem trước khi rê chuột, vuốt để chuyển video, nút xem ngẫu nhiên.
- Thêm KAEN Da Billiards, nâng tổng số lên 50 video.
- Bỏ gói "Booking số lượng", thêm gói xây kênh 5tr9/tháng.
- Bản 2: giá trên banner đổi thành "CHỈ TỪ 5 TRIỆU 9 / THÁNG", tiêu đề đổi thành "Chỉ từ 197K mỗi ngày, quán có cả team làm kênh".
- Tách trang khỏi claude.ai để chạy độc lập, thêm `_worker.js` và `favicon.svg`.

## 14. Lỗi hay gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| Mục Dự án hoặc Hậu trường trống | Sai dấu phẩy, ngoặc hoặc ngoặc kép trong `<script>` | Bấm F12, xem tab Console để biết dòng lỗi, hoặc quay về bản commit trước |
| Video hiện ảnh bìa nhưng không chạy | Thiếu file `.mp4` hoặc sai tên | So tên trong `IND` với file trong `v/`. Trên web, mở thẳng link một file bị thiếu sẽ ra trang chủ chứ không báo lỗi 404 |
| Ảnh bìa bị vỡ | Thiếu file `.jpg` cùng tên | Tạo ảnh bìa bằng lệnh ở mục 7 |
| Thời lượng hiện 0:00 | Chưa thêm video vào `const D` | Thêm số giây |
| Chạy trên máy nhưng lên mạng thì mất ảnh | Sai chữ hoa, chữ thường trong tên file | Đổi về chữ thường |
| Video không phát trên iPhone | Thiếu `_worker.js` ở bản đăng | Đăng lại, có file này cạnh `index.html` |
| Sửa rồi mà web vẫn như cũ | Mới lưu lên GitHub, chưa đăng lại; hoặc trình duyệt nhớ bản cũ | Đăng lại ở Cloudflare, bấm Ctrl+F5 |
