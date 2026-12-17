# Mẫu & Ví dụ thực tế: AI PDF Editor

Tài liệu này cung cấp các mẫu cấu trúc đầu ra, prompt tái sử dụng và một ví dụ minh họa hoàn chỉnh bằng tiếng Việt cho kỹ năng `ai-pdf-editor`.

---

## Mẫu 1: Blueprint Tóm tắt điều hành & Trích xuất Action Items từ PDF

```markdown
# Báo cáo tóm tắt tài liệu: {{ten_file_pdf}}
- **Loại PDF**: {{Native / Scan OCR}} | **Phạm vi**: Trang {{tu_trang}}–{{den_trang}} / {{tong_trang}}
- **Chủ đề chính**: {{tom_tat_1_cau}}

## 1. Tóm tắt điều hành (Executive Summary)
- **Bối cảnh / Mục tiêu**: ...
- **Điểm nhấn tài chính / Số liệu chính**: ...
- **Rủi ro / Lưu ý quan trọng**: ...

## 2. Danh sách việc cần làm (Action Items)
| STT | Đầu việc | Bộ phận / Người phụ trách | Thời hạn | Trạng thái / Ghi chú |
| :---: | :--- | :--- | :--- | :--- |
| 1 | ... | ... | DD/MM/YYYY | ... |

## 3. Điểm cần kiểm tra lại (nếu có vùng scan mờ)
- Trang X, mục Y: `[cần đối chiếu bản gốc]`
```

---

## Mẫu 2: Blueprint Trích xuất bảng PDF sang CSV/Excel chuẩn tiếng Việt

```markdown
## Bảng trích xuất: {{ten_bang}} (Trang {{so_trang}})
- **Quy ước số**: Giữ nguyên định dạng gốc; ngày tháng chuẩn hóa `DD/MM/YYYY`.
- **Kiểm tra đối chiếu**: Tổng giá trị cột Thành tiền = {{tong_cong}} VNĐ (Khớp / Lệch: ...).

```csv
STT,Mã hàng,Tên hàng hóa / Dịch vụ,ĐVT,Số lượng,Đơn giá (VNĐ),Thành tiền (VNĐ)
1,SP-01,"Giấy in A4 Double A 80gsm",Ram,50,78000,3900000
```
```

---

## Mẫu 3: Kế hoạch Gộp / Tách / Che thông tin (Merge, Split, Redact)

```markdown
## Kế hoạch biên tập PDF an toàn
- **Tệp nguồn**: `{{file_nguon}}` (Luôn giữ bản gốc, xuất ra `{{file_dich}}`)
- **Thao tác 1 (Split/Merge)**: Lấy trang `{{dai_trang}}` từ file A + trang `{{dai_trang_B}}` từ file B.
- **Thao tác 2 (Redact vĩnh viễn)**:
  - Che số CCCD/CMND, số tài khoản cá nhân tại trang {{trang}}.
  - Yêu cầu kỹ thuật: Flatten lớp chữ (rasterize vùng che hoặc xóa text object), không chỉ vẽ hình chữ nhật đen.
```

---

## Ví dụ thực tế (Worked Vietnamese Example)

**Tình huống**: Nhân viên văn phòng nhận file scan `Bien_ban_hop_giao_ban_Q3.pdf` (8 trang, có 1 bảng phân bổ ngân sách vắt qua trang 4–5) và cần tóm tắt để gửi sếp + lấy bảng ngân sách vào Excel.

**Đầu ra chuẩn theo kỹ năng `ai-pdf-editor`**:

> **Thông tin tệp**: `Bien_ban_hop_giao_ban_Q3.pdf` | 8 trang | PDF Scan (đã chạy OCR tiếng Việt).
>
> **1. Tóm tắt điều hành**:
> - Doanh thu quý 3 đạt 12,4 tỷ VNĐ (đạt 96% kế hoạch), chi phí vận hành tăng 8% do mở rộng kho miền Trung.
> - Ban Giám đốc chốt điều chỉnh ngân sách Marketing Q4 tăng thêm 150 triệu VNĐ cho kênh B2B.
> - Yêu cầu rà soát lại hợp đồng vận chuyển trước ngày 15/10/2026 để cắt giảm 5% chi phí logistics.
>
> **2. Action Items**:
> | STT | Đầu việc | Phụ trách | Thời hạn | Ghi chú |
> | :---: | :--- | :--- | :--- | :--- |
> | 1 | Đề xuất phương án cắt giảm 5% chi phí kho vận | Phòng Vận hành | 15/10/2026 | Kèm báo giá 2 đơn vị mới |
> | 2 | Lập kế hoạch phân bổ 150 triệu Marketing B2B | Phòng Marketing | 10/10/2026 | Trình duyệt trước khi chi |
> | 3 | Đối chiếu công nợ quá hạn trên 60 ngày | Phòng Kế toán | 08/10/2026 | `[Trang 6 có dấu mộc đè số, cần kiểm tra lại]` |
>
> **3. Bảng ngân sách trích xuất (đã nối trang 4–5)**:
> ```csv
> STT,Hạng mục chi,Ngân sách duyệt (VNĐ),Đã giải ngân (VNĐ),Còn lại (VNĐ)
> 1,"Quảng cáo B2B",350000000,200000000,150000000
> 2,"Thuê kho miền Trung",420000000,420000000,0
> 3,"Tổng cộng",770000000,620000000,150000000
> ```
