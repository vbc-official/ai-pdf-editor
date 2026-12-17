# AI PDF Editor

> **Chỉnh sửa, chuyển đổi và tóm tắt PDF.** - Dành cho **Nhân viên văn phòng** | Phân nhóm: **Ưu tiên #6 (AI PDF & Documents)** | Danh mục: `Popular, Documents`

Chỉnh sửa, chuyển đổi và tóm tắt PDF.

---

## Khi nào sử dụng (When to Use)

- **Tóm tắt nhanh tài liệu dài**: Hợp đồng, báo cáo tài chính, thông tư, hồ sơ thầu, biên bản họp định dạng PDF cần rút gọn thành Executive Summary và Action Items.
- **Trích xuất bảng biểu & số liệu**: Lấy bảng giá, danh sách nhân sự, bảng kê hóa đơn từ PDF sang CSV/Excel mà không bị vỡ cột hay lỗi font tiếng Việt.
- **Chuyển đổi định dạng (Conversion)**: Chuyển PDF sang Markdown (để lưu tri thức/wiki), Word `.docx` (để chỉnh sửa tiếp) hoặc JSON/CSV có cấu trúc.
- **Xử lý PDF scan / ảnh chụp**: Tài liệu đóng dấu mộc, scan nghiêng hoặc ảnh chụp điện thoại cần OCR tiếng Việt chính xác trước khi biên tập.
- **Biên tập & bảo mật tài liệu**: Gộp nhiều file PDF (merge), tách trang theo mục lục (split), xoay trang, hoặc che thông tin cá nhân/giá mật (redaction) trước khi gửi đối tác.

## Quy trình thực hiện (Workflow)

1. Phân loại & Kiểm tra chất lượng PDF (Triage & Inspection)
2. Tiền xử lý & Trích xuất / OCR (Extraction & OCR)
3. Thực thi tác vụ chính (Core Processing)
4. Hậu kiểm ngôn ngữ & Đối chiếu số liệu (Post-processing & Verification)
5. Bảng quy chiếu chuyển đổi định dạng (Format Conversion Matrix)
6. Xử lý tình huống ngoại lệ (Edge Cases)

## Tài liệu bên trong

- [skills/ai-pdf-editor/SKILL.md](./skills/ai-pdf-editor/SKILL.md) - Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-pdf-editor/references/templates.md](./skills/ai-pdf-editor/references/templates.md) - Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-pdf-editor.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-pdf-editor/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-pdf-editor\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-pdf-editor/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-pdf-editor/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
