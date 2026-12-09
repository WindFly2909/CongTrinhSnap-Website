---
title: "Nhân công, Chấm công, Ứng & Tính lương"
description: "Quản lý danh sách thợ theo Nhóm thi công hoặc sổ riêng của Chủ công trình, chấm công hằng ngày, ghi nhận ứng lương, đối chiếu khấu trừ và xuất PDF / CSV / Google Sheets."
order: 6
category: "Nhân công"
draft: false
---

Phân hệ **Nhân công & Chấm công** giúp đội trưởng, kỹ sư hiện trường và chủ thầu quản lý toàn bộ thợ/công nhân ngoài công trường (không cần tài khoản ứng dụng), chấm công nhanh theo ngày, theo dõi ứng lương và đối chiếu bảng lương khấu trừ ngay trên máy — kể cả khi mất mạng.

---

## 1. Hai chế độ sổ & Bảo mật theo nhóm (1A)

- **Sổ theo Nhóm thi công (WorkGroup):**
  - Bảo mật chặt theo nhóm: chỉ thành viên thuộc đúng nhóm thi công mới xem được danh sách thợ, bảng chấm công và khoản ứng của nhóm đó.
  - **Trưởng nhóm** có quyền thêm/sửa nhân công, chấm công hằng ngày và ghi nhận ứng lương.
  - Mọi thành viên trong nhóm đều có thể xuất báo cáo PDF, CSV hoặc đồng bộ Google Sheets của nhóm mình.
  - Nếu thành viên bị gỡ khỏi nhóm, ứng dụng tự động dọn sạch dữ liệu cache cục bộ của nhóm đó trên máy.
- **Sổ riêng cấp công trình của Chủ (`_general`):**
  - Dành riêng cho **Chủ công trình** khi muốn tự chấm công đội thợ trực tiếp ở cấp công trình mà không cần chia nhóm thi công. Chỉ Chủ công trình có quyền xem và chỉnh sửa sổ này.

---

## 2. Quản lý nhân công & Đơn giá ngày công

Trong tab **Nhân sự**, bấm **+ Thêm nhân công** để nhập:
- **Họ tên**, **Vai trò / tay nghề** (Thợ chính, Thợ phụ, Điện, Nước...), **Số điện thoại**, **Số CCCD**, **Ghi chú**.
- **Đơn giá ngày công** và **Đơn giá giờ tăng ca** (tùy chọn, dùng để tự động tính bảng lương và đối chiếu ứng).
- **Trạng thái** (`Đang làm` / `Đã nghỉ`): khi thợ nghỉ việc, chỉ cần chuyển sang `Đã nghỉ` — lịch sử chấm công và ứng lương cũ vẫn được bảo toàn nguyên vẹn.

---

## 3. Chấm công nhanh theo ngày & Chạy offline

Trong tab **Chấm công**:
1. Chọn ngày cần chấm trên thanh lịch ở đầu màn hình.
2. Chạm chọn nhanh trạng thái cho từng thợ:
   - **Đủ (`1.0`)** · **Nửa (`0.5`)** · **Phép (`0`)** · **Vắng (`0`)**
3. Nhập **giờ tăng ca (OT)** và **ghi chú ngày** nếu có.
4. Khi ngoài công trường không có sóng, mọi lượt chấm công và ứng lương đều được lưu vào hàng đợi offline trên máy và tự động đồng bộ realtime lên Cloud ngay khi có mạng trở lại.

---

## 4. Ứng lương & Tab Đối chiếu / Khấu trừ lương

Trong tab **Ứng & Lương**:
- Ghi nhận từng khoản **ứng lương** theo thợ, ngày ứng, số tiền và ghi chú (hỗ trợ xóa mềm an toàn khi nhập nhầm).
- Ứng dụng tự động tổng hợp theo kỳ đã chọn:
  - **Tổng ngày công** × Đơn giá ngày công + **Tổng giờ tăng ca** × Đơn giá OT = **Tổng lương gộp**.
  - **Thực lĩnh** = `Tổng lương gộp` − `Tổng đã ứng`.
- Hỗ trợ xuất **CSV bảng lương** (UTF-8 BOM, mở trực tiếp trên Excel không lỗi phông tiếng Việt).

---

## 5. Tổng hợp liên công trình & Cảnh báo chấm trùng

Mở mục **Tổng hợp nhân công** ngay từ bảng điều khiển **Trang chủ (Home)**:
- Xem gom công và chi phí nhân công xuyên suốt nhiều công trình theo kỳ (tuần / tháng / tùy chọn).
- **Tự động phát hiện chấm trùng công trình**: cảnh báo ngay khi cùng một nhân công (khớp CCCD / SĐT / tên) bị chấm công vượt ngưỡng trong cùng một ngày ở hai công trình hoặc hai nhóm khác nhau.

---

## 6. Xuất PDF A4 ngang, CSV & Đồng bộ Google Sheets

Bấm biểu tượng **Xuất / Chia sẻ** ở góc trên màn hình Nhân công để chọn:
1. **PDF A4 ngang**: gồm danh sách nhân sự + ma trận bảng chấm công theo ngày, sẵn sàng in ký xác nhận.
2. **CSV (Excel)**: xuất bảng chấm công hoặc bảng đối chiếu lương chuẩn UTF-8 BOM, chống lỗi công thức Excel.
3. **Đồng bộ Google Sheets (API v4)**: tạo/cập nhật bảng tính Google Trang tính tách nhiều tab (Nhân sự, Chấm công theo tháng, Ứng & Lương) sử dụng đúng quyền hẹp `drive.file` trên Google Drive của bạn.
