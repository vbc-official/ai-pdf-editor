# AI PDF Editor

> **EN:** Edit, convert, and summarize PDF documents | **VI:** Chỉnh sửa, chuyển đổi và tóm tắt PDF
> **Target Users / Đối tượng:** Office Staff / Nhân viên văn phòng | **Group:** Priority #6 (AI PDF & Documents) | **Categories:** `Popular, Documents`

Edit, convert, and summarize PDF documents. Chỉnh sửa, chuyển đổi và tóm tắt PDF.

---

## When to Use / Khi nào sử dụng

- **Tóm tắt nhanh tài liệu dài**: Hợp đồng, báo cáo tài chính, thông tư, hồ sơ thầu, biên bản họp định dạng PDF cần rút gọn thành Executive Summary và Action Items.
- **Trích xuất bảng biểu & số liệu**: Lấy bảng giá, danh sách nhân sự, bảng kê hóa đơn từ PDF sang CSV/Excel mà không bị vỡ cột hay lỗi font tiếng Việt.
- **Chuyển đổi định dạng (Conversion)**: Chuyển PDF sang Markdown (để lưu tri thức/wiki), Word `.docx` (để chỉnh sửa tiếp) hoặc JSON/CSV có cấu trúc.
- **Xử lý PDF scan / ảnh chụp**: Tài liệu đóng dấu mộc, scan nghiêng hoặc ảnh chụp điện thoại cần OCR tiếng Việt chính xác trước khi biên tập.
- **Biên tập & bảo mật tài liệu**: Gộp nhiều file PDF (merge), tách trang theo mục lục (split), xoay trang, hoặc che thông tin cá nhân/giá mật (redaction) trước khi gửi đối tác.

## Workflow / Quy trình thực hiện

1. Phân loại & Kiểm tra chất lượng PDF (Triage & Inspection)
2. Tiền xử lý & Trích xuất / OCR (Extraction & OCR)
3. Thực thi tác vụ chính (Core Processing)
4. Hậu kiểm ngôn ngữ & Đối chiếu số liệu (Post-processing & Verification)
5. Bảng quy chiếu chuyển đổi định dạng (Format Conversion Matrix)
6. Xử lý tình huống ngoại lệ (Edge Cases)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-pdf-editor/SKILL.md](./skills/ai-pdf-editor/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-pdf-editor/references/templates.md](./skills/ai-pdf-editor/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-pdf-editor.git
```

### Antigravity (Plugin)
Copy `ai-pdf-editor/` into your plugins directory / Chép thư mục `ai-pdf-editor/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-pdf-editor\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-pdf-editor/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-pdf-editor/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-pdf-editor/SKILL.md` and bilingual templates in `skills/ai-pdf-editor/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Tóm tắt nhanh tài liệu dài: Hợp đồng, báo cáo tài chính, thông tư, hồ sơ thầu, biên bản họp định dạng PDF cần rút gọn thành Executive Summary và Action Items"*
- *"Trích xuất bảng biểu & số liệu: Lấy bảng giá, danh sách nhân sự, bảng kê hóa đơn từ PDF sang CSV/Excel mà không bị vỡ cột hay lỗi font tiếng Việt"*
- *"Chuyển đổi định dạng (Conversion): Chuyển PDF sang Markdown (để lưu tri thức/wiki), Word .docx (để chỉnh sửa tiếp) hoặc JSON/CSV có cấu trúc"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
