# Nguồn và giấy phép dữ liệu của bản đồ 3D TP.HCM

Dữ liệu trong thư mục `d/` do PaceLand xử lý từ các nguồn mở dưới đây (cắt vùng, ghép nhà trùng, ước tính chiều cao, làm gọn hình) và **phát hành lại theo giấy phép [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/)**. Ai dùng lại phần dữ liệu này cần ghi nguồn và giữ cùng giấy phép.

| Nội dung | Nguồn | Giấy phép |
|---|---|---|
| Đường, sông, công viên, tên gọi, ranh phường | © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), qua [Overture Maps Foundation](https://overturemaps.org/) | ODbL 1.0 |
| Mặt bằng nhà | OpenStreetMap; [Google Open Buildings](https://sites.research.google/gr/open-buildings/); Microsoft Building Footprints | ODbL 1.0 (Google: CC BY 4.0 hoặc ODbL 1.0) |
| Chiều cao nhà, nhà bù thêm | Google Open Buildings 2.5D Temporal (ảnh vệ tinh năm 2023); số tầng trong OpenStreetMap; chiều cao công bố trên Wikipedia, CTBUH | CC BY 4.0 / ODbL 1.0 |
| Hướng tuyến hạ tầng tương lai (`ha-tang.*.json`) | OpenStreetMap; các tuyến đường sắt sau năm 2030 do PaceLand vẽ lại theo sơ đồ đường sắt trong bộ bản vẽ giới thiệu Quy hoạch tổng thể TP.HCM (Sở Quy hoạch – Kiến trúc TP.HCM công bố ngày 24/11/2026), bám theo tim đường của OpenStreetMap; đoạn khác chưa có trên OpenStreetMap thì vẽ gần đúng theo mô tả của báo chí, cơ quan nhà nước | ODbL 1.0 |
| Màu mặt đất | Chứa dữ liệu Copernicus Sentinel 2026 đã chỉnh sửa | Copernicus, dùng tự do khi ghi nguồn |
| Lớp phủ cây xanh | © ESA WorldCover, chứa dữ liệu Copernicus Sentinel 2021 đã chỉnh sửa | CC BY 4.0 |

Không thuộc giấy phép trên: logo, tên và giao diện PaceLand; chữ giới thiệu, tình trạng và mốc thời gian trong `ha-tang.*.json` (PaceLand tổng hợp, nguồn ghi ở từng công trình); ảnh trong `d/*/a/`; mô hình các dự án trong `d/*/m/` (hình khối minh họa do PaceLand dựng theo tài liệu quy hoạch).

Phần mềm: [three.js](https://threejs.org/) r128 (giấy phép MIT), nhúng trong `index.html`.

Chiều cao phần lớn công trình là ước tính. Hướng tuyến hạ tầng để hình dung vị trí, mốc xong là dự kiến. Bản đồ không phải bản đồ quy hoạch hay hồ sơ địa chính.
