#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
