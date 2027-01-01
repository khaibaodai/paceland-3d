# PaceLand 3D

Bản đồ 3D dự án của PaceLand, đặt trên GitHub Pages để không làm phình gói deploy của paceland.vn (Tinh Gọn hay hỏng build khi gói vượt ~20 MB).

| Thư mục | Trang trên paceland.vn | Nội dung |
|---|---|---|
| `tp-hcm/` | https://paceland.vn/3d/tp-hcm.html | Bản đồ 3D tổng thể TP.HCM: 1,6 triệu công trình, đường, sông, metro số 1, vị trí các dự án |
| `the-global-city/` | https://paceland.vn/3d/the-global-city.html | Bản đồ 3D toàn khu The Global City |
| `palm-river/` | https://paceland.vn/3d/palm-river.html | Bản đồ 3D Palm River: 4 tháp, mặt bằng tầng điển hình Tháp 3, Tháp 4 |
| `noxh-vinhomes-ba-diem/` | https://paceland.vn/3d/noxh-vinhomes-ba-diem.html | Bản đồ 3D NOXH Vinhomes Bà Điểm (Khu nhà ở xã hội xã Bà Điểm): 21 lô nhà ở và tiện ích theo quy hoạch 1/500 |
| `solina-signature/` | https://paceland.vn/3d/solina-signature.html | Bản đồ 3D Solina Signature by Wyndham (Vũng Tàu): tháp Lumia và The Sol, bản vẽ của chủ đầu tư trải trên sàn từng tầng |

Mỗi thư mục gồm:

- `index.html`: trang 3D, gồm code, dữ liệu căn và ảnh nhúng sẵn.
- Bản vẽ gốc, trang tự nạp khi mở: `ban-ve.json` (The Global City), `mat-bang-t3.webp`, `mat-bang-t4.webp` (Palm River), `quy-hoach.webp` (NOXH Vinhomes Bà Điểm: bản vẽ quy hoạch sử dụng đất kèm Quyết định 7336/QĐ-UBND, đã cắt khung tên), `mb-b-*.webp`, `mb-a-*.webp` (Solina Signature: mặt bằng từng tầng Lumia và The Sol; ảnh `pc-*.webp` là phối cảnh của chủ đầu tư, hình ảnh minh họa).
- Riêng `tp-hcm/`: `d/<mã>/` là dữ liệu cả thành phố chia theo ô, trang chỉ tải phần đang nhìn; `tho.<mã>.js` là phần tính toán chạy nền; `NGUON-DU-LIEU.md` ghi nguồn và giấy phép dữ liệu (ODbL). Mã đổi mỗi khi nội dung đổi, thư mục mã cũ được thay luôn.
- `ban-do-3d-<thu-muc>.jpg`: ảnh chia sẻ 1200×630 của trang trên paceland.vn.

Trang trên paceland.vn (repo `paceland-website`, file `3d/<thu-muc>.html`) nhúng bản ở đây toàn màn hình và chuyển tiếp tham số trên link (`?du-an=...`, `?thap=...`, `?lo=...`). Bản ở đây gắn `noindex, indexifembedded`: Google không xếp hạng link github.io, nhưng vẫn đọc nội dung khi nó được nhúng trên paceland.vn.

Giao diện theo nhận diện PaceLand (cùng màu, font với `assets/css/styles.css` của trang chính). Đổi màu khung, nút, chữ ở `:root` trong CSS của `index.html`; đổi màu nhãn vẽ trong cảnh 3D ở khối `PL` đầu script. Màn hình chờ `#__boot` giống hệt `.tai` bên trang nhúng: sửa bên này thì sửa cả bên kia.

Thêm bản đồ mới: tạo thư mục `<ten-du-an>/` cùng cấu trúc ở repo này, rồi thêm trang `3d/<ten-du-an>.html` bên repo `paceland-website`.

## Quyền sở hữu

© Công Ty Cổ Phần Đầu Tư Pace Land (PaceLand). Mô hình khối, giao diện, bảng thông tin, hiệu ứng và mã nguồn do PaceLand viết: giữ mọi quyền. Kho này công khai để paceland.vn nhúng bản đồ, không kèm giấy phép sử dụng lại. Muốn tải về dùng, sửa hoặc nhúng nơi khác, viết cho contact@paceland.vn. Điều khoản đầy đủ: https://paceland.vn/dieu-khoan-su-dung.html

Không thuộc PaceLand:

- Dữ liệu nền trong `tp-hcm/d/` giữ giấy phép ODbL 1.0 và các giấy phép ghi trong `tp-hcm/NGUON-DU-LIEU.md`.
- Tên, logo, phối cảnh, mặt bằng và bản vẽ dự án thuộc chủ đầu tư hoặc đơn vị giữ quyền.
- Ảnh vệ tinh thuộc Esri, Maxar, Earthstar Geographics, tải trực tiếp từ máy chủ của Esri.
- three.js theo giấy phép MIT.
