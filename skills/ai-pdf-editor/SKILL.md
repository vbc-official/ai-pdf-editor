---
name: ai-pdf-editor
description: Chỉnh sửa, chuyển đổi, trích xuất và tóm tắt tài liệu PDF (native & scan/OCR) giữ nguyên dấu tiếng Việt và bố cục bảng biểu. Dùng khi cần tóm tắt điều hành, trích bảng sang Excel/CSV, chuyển PDF sang Word/Markdown, hoặc gộp/tách/che thông tin nhạy cảm (redact).
metadata:
  code: "AI-09"
  title: "AI PDF Editor"
  group: "Tiềm năng"
  priority: 6
  target_users: "Nhân viên văn phòng"
  score: 5
  menu_categories: ["Popular", "Documents"]
  version: "1.0.0"
---

# AI PDF Editor

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng xử lý toàn diện tài liệu PDF cho môi trường văn phòng: từ nhận diện PDF văn bản gốc (native) hay PDF quét (scanned/OCR), trích xuất nội dung chính xác tiếng Việt có dấu, bảo toàn cấu trúc bảng biểu, đến tóm tắt điều hành, chuyển đổi định dạng (Markdown, Word, CSV/Excel) và thao tác biên tập (gộp, tách, che mờ dữ liệu nhạy cảm).

## Khi nào kích hoạt (When to Use)

Kích hoạt kỹ năng này khi người dùng cần một hoặc nhiều tác vụ sau:
- **Tóm tắt nhanh tài liệu dài**: Hợp đồng, báo cáo tài chính, thông tư, hồ sơ thầu, biên bản họp định dạng PDF cần rút gọn thành Executive Summary và Action Items.
- **Trích xuất bảng biểu & số liệu**: Lấy bảng giá, danh sách nhân sự, bảng kê hóa đơn từ PDF sang CSV/Excel mà không bị vỡ cột hay lỗi font tiếng Việt.
- **Chuyển đổi định dạng (Conversion)**: Chuyển PDF sang Markdown (để lưu tri thức/wiki), Word `.docx` (để chỉnh sửa tiếp) hoặc JSON/CSV có cấu trúc.
- **Xử lý PDF scan / ảnh chụp**: Tài liệu đóng dấu mộc, scan nghiêng hoặc ảnh chụp điện thoại cần OCR tiếng Việt chính xác trước khi biên tập.
- **Biên tập & bảo mật tài liệu**: Gộp nhiều file PDF (merge), tách trang theo mục lục (split), xoay trang, hoặc che thông tin cá nhân/giá mật (redaction) trước khi gửi đối tác.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Tham số đầu vào | Bắt buộc | Mặc định thông minh (Smart Default) | Ghi chú |
| :--- | :--- | :--- | :--- |
| Nguồn file PDF / nội dung dán | Có | Yêu cầu đường dẫn hoặc text trích xuất | Phân biệt PDF native hay PDF scan |
| Mục tiêu xử lý | Không | Tóm tắt cấu trúc + trích bảng chính | VD: `summarize`, `convert`, `extract_table`, `merge_split`, `redact` |
| Định dạng đầu ra | Không | Markdown có bảng biểu chuẩn | Hỗ trợ `.md`, `.docx`, `.csv`, `.xlsx`, `.pdf` |
| Ngôn ngữ tài liệu | Không | Tiếng Việt (UTF-8, giữ nguyên dấu) | Hỗ trợ song ngữ Việt - Anh |
| Phạm vi trang | Không | Toàn bộ tài liệu | Có thể chỉ định VD: `trang 1-5, 12` |
| Mức độ bảo mật / Redact | Không | Giữ nguyên, cảnh báo nếu có PII | Che CCCD, SĐT, số tài khoản nếu yêu cầu |

Nếu người dùng chỉ đưa file PDF mà chưa nêu rõ mục tiêu, mặc định đề xuất nhanh 3 lựa chọn:
1. Tóm tắt điều hành (Executive Summary) + Danh sách Action Items.
2. Trích xuất toàn bộ bảng biểu quan trọng sang CSV/Excel.
3. Chuyển đổi sang Word/Markdown sạch sẽ để biên tập tiếp.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Phân loại & Kiểm tra chất lượng PDF (Triage & Inspection)
- Xác định PDF là **Native Text** (có thể bôi đen, copy chữ trực tiếp) hay **Scanned/Image PDF** (chỉ là ảnh quét, cần OCR).
- Kiểm tra lỗi mã hóa font tiếng Việt (font cũ TCVN3 `.VnTime`, VNI-Times vs Unicode UTF-8), trang bị xoay ngang/ngược, hoặc trang có dấu mộc đỏ/chữ ký viết tay đè lên chữ.
- Đếm tổng số trang; nếu > 30 trang, ưu tiên đọc mục lục (TOC) và chia lô xử lý theo từng chương để tránh bỏ sót chi tiết.

### Bước 2: Tiền xử lý & Trích xuất / OCR (Extraction & OCR)
- **Với PDF Native**: Trích xuất văn bản theo đúng thứ tự đọc logic (reading order - đặc biệt với bố cục 2-3 cột), loại bỏ ngắt dòng giả ở cuối câu và tách header/footer lặp lại ở mỗi trang.
- **Với PDF Scan**: Chạy OCR hỗ trợ tiếng Việt (`vi`), cân chỉnh độ nghiêng (deskew), tăng độ tương phản nếu bản scan mờ, và gắn nhãn `[không rõ - cần kiểm tra]` tại các vùng bị dấu đỏ hoặc nếp gấp che khuất.
- **Với bảng biểu phức tạp** (merged cells, bảng vắt qua nhiều trang): Ghép các phần bảng liên tiếp, chuẩn hóa tiêu đề cột, điền lại giá trị cho các ô gộp nếu xuất sang CSV/Excel và giữ nguyên quy ước số/tiền tệ Việt Nam (`.` ngăn cách hàng nghìn, `,` thập phân hoặc ngược lại theo tài liệu gốc).

### Bước 3: Thực thi tác vụ chính (Core Processing)
- **Tóm tắt (Summarize)**: Tạo tóm tắt điều hành (3-5 ý cốt lõi), danh sách việc cần làm (Action Items kèm người phụ trách/hạn chót), các mốc thời gian và số liệu tài chính trọng yếu.
- **Chuyển đổi (Convert)**: Dựng lại phân cấp tiêu đề (`H1`-`H3`), danh sách, ghi chú chân trang sang Markdown hoặc cấu trúc sẵn sàng xuất Word `.docx`, không dính ký tự rác.
- **Biên tập (Merge / Split / Redact)**:
  - Lập kế hoạch gộp nhiều tệp theo thứ tự logic hoặc tách theo dải trang / chương.
  - Với **Redaction**: Liệt kê chính xác các trường PII/nhạy cảm (số CCCD, số tài khoản, đơn giá nội bộ) và áp dụng nguyên tắc che vĩnh viễn (flatten/rasterize vùng che hoặc xóa text object - tuyệt đối không chỉ vẽ hộp đen phủ lên lớp chữ).

### Bước 4: Hậu kiểm ngôn ngữ & Đối chiếu số liệu (Post-processing & Verification)
- Rà soát chính tả tiếng Việt do lỗi OCR hay gặp (`l/I/1`, `o/0`, `đ/d`, nhầm dấu hỏi `?` và dấu ngã `~`, mất dấu mũ `â/ê/ô/ơ/ư`).
- Đối chiếu tổng cộng (sum) của các cột số liệu sau khi trích xuất bảng để đảm bảo không sót dòng khi bảng chuyển trang.

### Bảng quy chiếu chuyển đổi định dạng (Format Conversion Matrix)

| Định dạng đích | Khi nào nên chọn | Lưu ý bảo toàn cấu trúc |
| :--- | :--- | :--- |
| **Markdown (`.md`)** | Lưu wiki, Notion, tóm tắt nhanh | Giữ phân cấp `H1`-`H3`, bảng Markdown chuẩn |
| **Word (`.docx`)** | Cần chỉnh sửa câu chữ, ký duyệt lại | Tách header/footer lặp, khôi phục đoạn văn liền mạch |
| **CSV / Excel (`.xlsx`)** | Cần tính toán, lọc bảng giá/hóa đơn | Tách riêng cột đơn vị tính & số lượng, chuẩn hóa ngày `DD/MM/YYYY` |
| **PDF biên tập** | Gộp, tách trang, hoặc che thông tin mật | Luôn thao tác trên bản sao, flatten lớp chữ khi redact |

### Xử lý tình huống ngoại lệ (Edge Cases)
- **PDF bị khóa mật khẩu hoặc cấm copy**: Thông báo rõ giới hạn kỹ thuật, không tự ý bẻ khóa; hướng dẫn người dùng xuất bản in hoặc cung cấp bản gốc có quyền truy cập.
- **Bảng nhiều cấp tiêu đề (multi-level header)**: Phẳng hóa tiêu đề theo dạng `Nhóm_Con` (VD: `Q3_DoanhThu`, `Q3_ChiPhi`) khi xuất CSV/Excel để PivotTable đọc được ngay.
- **Tài liệu song ngữ / nhiều bảng mã**: Tách rõ từng cột ngôn ngữ khi cần đối chiếu, chuẩn hóa toàn bộ đầu ra về UTF-8 NFC để tránh lỗi nhảy dấu tiếng Việt trên Windows/macOS.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Tùy theo tác vụ, đầu ra được trình bày theo khung chuẩn sau:

1. **Thông tin tệp & Chế độ xử lý**:
   - Tên file, tổng số trang, phân loại PDF (Native / Scan OCR), phạm vi trang đã xử lý.
2. **Tóm tắt điều hành (Executive Summary)** *(nếu tóm tắt)*:
   - Mục đích tài liệu & 3-5 kết luận cốt lõi.
   - Bảng **Action Items**: `| STT | Hạng mục công việc | Phụ trách | Thời hạn | Ghi chú |`.
3. **Nội dung / Bảng biểu đã trích xuất hoặc chuyển đổi**:
   - Văn bản sạch định dạng Markdown hoặc khối code CSV/JSON sẵn sàng dán vào Excel.
   - Ghi chú rõ các vị trí `[cần kiểm tra lại]` nếu bản gốc bị mờ/che.
4. **Kế hoạch / Lệnh thao tác biên tập** *(nếu Merge/Split/Redact)*:
   - Trình bày từng bước hoặc script gợi ý (`pypdf` / `pdfplumber` / `qpdf`) để người dùng chạy an toàn trên bản sao, không ghi đè file gốc.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi bàn giao kết quả cho người dùng, kiểm tra đầy đủ các tiêu chí sau:
- [ ] **Bảo toàn tiếng Việt**: Không lỗi font (TCVN3/VNI), không mất dấu thanh, không dính chữ do ngắt dòng PDF.
- [ ] **Toàn vẹn bảng biểu**: Đủ số cột, khớp số dòng, bảng vắt trang đã được nối liền mạch và kiểm tra lại số tổng.
- [ ] **Trung thực với bản gốc**: Không tự suy diễn số liệu mờ; mọi điểm nghi ngờ đều gắn nhãn `[cần đối chiếu bản gốc]`.
- [ ] **An toàn biên tập**: Khi gộp/tách/che thông tin, luôn thao tác trên bản sao (`_edited.pdf`) và nhắc người dùng kiểm tra lại khả năng bôi đen/copy chữ ẩn sau khi redact.
- [ ] **Tham chiếu mẫu chuẩn**: Đã áp dụng cấu trúc prompt và mẫu đầu ra tại [references/templates.md](./references/templates.md).
