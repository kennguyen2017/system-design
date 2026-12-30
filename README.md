# AI Engineering — Interactive Concepts

Ứng dụng học tương tác **20 khái niệm AI Engineering** (nguồn nội dung gốc từ [@Av1dlive](https://x.com/Av1dlive/status/2136905265006141468)), thiết kế theo phong cách workbench sơ đồ động từng bước như [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app/#/hld-lld/1).

## Kỹ năng cần thiết để trở thành AI Engineer

AI Engineer không chỉ cần biết gọi API của một model. Vai trò này đòi hỏi sự kết hợp giữa ba nhóm kiến thức:

1. **AI knowledge** — hiểu model và cách đưa AI vào sản phẩm:
   - Nắm được các loại model: LLM, embedding, reranker, vision, speech và multimodal.
   - Hiểu token, context window, temperature, prompt, structured output và giới hạn của model.
   - Biết đánh giá chất lượng bằng metric, test set, human evaluation và theo dõi hallucination.
   - Biết xử lý dữ liệu, fine-tuning khi cần, RAG, vector search, retrieval và ranking.
   - Hiểu chi phí, độ trễ, throughput, model routing, fallback và các trade-off giữa model lớn/model nhỏ.

2. **Agent knowledge** — hiểu cách AI thực thi công việc có nhiều bước:
   - Thiết kế vòng lặp perception → reasoning → tool use → observation.
   - Kết nối agent với API, database, search, code execution và các công cụ bên ngoài.
   - Quản lý memory ngắn hạn/dài hạn, planning, state và context.
   - Xử lý tool calling, structured actions, retries, human-in-the-loop và guardrails.
   - Đánh giá độ tin cậy của agent, khả năng recover khi tool lỗi, vòng lặp vô hạn và tác vụ dài hạn.

3. **System Design knowledge** — biến prototype AI thành hệ thống production:
   - Thiết kế API, queue, cache, database, object storage, search index và observability.
   - Phân tách inference path, retrieval path, orchestration path và background jobs.
   - Đáp ứng yêu cầu về scalability, availability, reliability, latency, throughput và cost.
   - Thiết kế load balancing, rate limiting, retries, timeouts, circuit breaker, idempotency và graceful degradation.
   - Bảo vệ dữ liệu: authentication, authorization, data privacy, prompt injection, tool permissions và audit log.

Ba nhóm này bổ sung cho nhau: **AI knowledge** giúp chọn và vận hành model đúng cách, **Agent knowledge** giúp model thực hiện tác vụ phức tạp, còn **System Design knowledge** giúp toàn bộ giải pháp hoạt động ổn định, an toàn và có thể mở rộng trong production.

## Vì sao hai khóa học dùng chung source code?

Repository dùng kiến trúc **shared engine + course-specific content**:

- `src/App.tsx`, `src/components/`, `src/hooks/`, `src/course/` và các phần UI chung chứa engine tương tác.
- `src/courses/ai-engineering/course.ts` cấu hình nội dung AI Engineering.
- `src/courses/system-design/course.ts` cấu hình nội dung System Design.
- Lesson, module, diagram, dịch UI và slide/blueprint của mỗi khóa nằm trong cấu hình hoặc thư mục riêng.
- `CourseContext` nạp đúng cấu hình course cho từng entry, nên hai app tái sử dụng cùng logic nhưng không dùng chung nội dung.
- Progress được lưu riêng theo namespace `aie:` và `sd:`; quiz, tìm kiếm, bản đồ và tiến độ của từng khóa không ghi đè lẫn nhau.

Hai entry của ứng dụng là:

- `index.html` — AI Engineering
- `system-design.html` — System Design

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
