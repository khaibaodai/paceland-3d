# PaceLand 3D

Bản đồ 3D dự án của PaceLand, đặt trên GitHub Pages để không làm phình gói deploy của paceland.vn (Tinh Gọn hay hỏng build khi gói vượt ~20 MB).

| Thư mục | Trang trên paceland.vn | Nội dung |
|---|---|---|
| `the-global-city/` | https://paceland.vn/3d/the-global-city.html | Bản đồ 3D toàn khu The Global City |

Mỗi thư mục gồm:

- `index.html`: trang 3D, gồm code, dữ liệu căn và ảnh nhúng sẵn.
- `ban-ve.json`: bản vẽ gốc mặt bằng tầng, trang tự nạp khi mở.

Trang trên paceland.vn (repo `paceland-website`, file `3d/<thu-muc>.html`) nhúng bản ở đây toàn màn hình và chuyển tiếp tham số `?du-an=...`. Bản ở đây gắn `noindex, indexifembedded`: Google không xếp hạng link github.io, nhưng vẫn đọc nội dung khi nó được nhúng trên paceland.vn.

Thêm bản đồ mới: tạo thư mục `<ten-du-an>/` cùng cấu trúc ở repo này, rồi thêm trang `3d/<ten-du-an>.html` bên repo `paceland-website`.
