# AI Engineering — Interactive Concepts

Ứng dụng học tương tác **20 khái niệm AI Engineering** (nguồn nội dung gốc từ [@Av1dlive](https://x.com/Av1dlive/status/2136905265006141468)), thiết kế theo phong cách workbench sơ đồ động từng bước như [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app/#/hld-lld/1).

## Ngôn ngữ hỗ trợ
Chỉ 3 ngôn ngữ:
- **Tiếng Việt (`vi`)** — mặc định
- **English (`en`)**
- **日本語 (`ja`)**

## Tính năng chính
- **20 sơ đồ động tương tác (SVG)** mô phỏng luồng dữ liệu, chuyển trạng thái, lỗi và khôi phục theo từng bước (`←`/`→` để chuyển bước, `Space` để tự chạy).
- **Chuyển đổi tình huống lỗi (Scenario toggle)** trên các chủ đề tiêu biểu (Agent Swarms, Computer Use Agents, Long-Horizon Reliability, Model Routing).
- **Xem nhanh Slide gốc** (`Original slide`) ngay trong khung sơ đồ để đối chiếu trực tiếp với bộ ảnh gốc trong `slides-av1dlive/`.
- **Bản đồ lộ trình (`#/map`)**, **Kiểm tra 20 câu trắc nghiệm (`#/quiz`)** có chấm điểm & giải thích, **Thư viện tài liệu & bài báo (`#/resources`)**.
- **Tìm kiếm nhanh (`Ctrl+K` / `Cmd+K`)** đồng thời trên cả 3 ngôn ngữ Việt, Anh, Nhật.
- **Lưu tiến độ học cục bộ (`localStorage`)** và hỗ trợ **giao diện Sáng / Tối** (màu giấy ấm và dark mode).

## App thứ hai: System Design — 30 blueprint

`system-design.html` là app riêng dùng chung engine tương tác, dựa trên bộ **30 system design blueprints** của [@Avishekk_](https://x.com/Avishekk_/status/2137572310735589844):

- 6 chủ đề × 5 blueprint; mỗi blueprint có sơ đồ kiến trúc động 5 bước: **yêu cầu & capacity math → đường ghi → đường đọc → điểm nghẽn → cách scale**.
- Nút **Điểm nghẽn / Đã scale** trên mọi sơ đồ để so sánh trạng thái lỗi và trạng thái đã sửa.
- Nút **Blueprint gốc** mở trang PDF tương ứng (`public/system-design/blueprint-XX.png`).
- Quiz, bản đồ, thư viện tài liệu, tìm kiếm và tiến độ riêng (`localStorage` namespace `sd:`).

Nội dung nằm trong `src/courses/system-design/` (`lessons/m1..m6.ts`, `diagrams/m1..m6.ts`, `modules.ts`, `ui.ts`). Engine chung đọc khóa học qua `src/course/CourseContext.tsx`.

```bash
npm run dev:system-design   # mở /system-design.html
```

## Chạy ứng dụng

```bash
npm install
npm run dev
```

Build bản production:

```bash
npm run build
npm run preview
```

> Lưu ý: đây là bản học tập tương tác không chính thức dựa trên 20 khái niệm của @Av1dlive.
=======
# system-design
