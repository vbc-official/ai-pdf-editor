import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-pdf-editor",
  "title": "AI PDF Editor - Edit, convert, and summarize PDF documents | Chỉnh sửa, chuyển đổi và tóm tắt PDF",
  "description": "Edit, convert, and summarize PDF documents. Chỉnh sửa, chuyển đổi và tóm tắt PDF. Target: Office Staff / Nhân viên văn phòng.",
  "prompts": [
    "Tóm tắt nhanh tài liệu dài: Hợp đồng, báo cáo tài chính, thông tư, hồ sơ thầu, biên bản họp định dạng PDF cần rút gọn thành Executive Summary và Action Items",
    "Trích xuất bảng biểu & số liệu: Lấy bảng giá, danh sách nhân sự, bảng kê hóa đơn từ PDF sang CSV/Excel mà không bị vỡ cột hay lỗi font tiếng Việt",
    "Chuyển đổi định dạng (Conversion): Chuyển PDF sang Markdown (để lưu tri thức/wiki), Word .docx (để chỉnh sửa tiếp) hoặc JSON/CSV có cấu trúc"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
