---
title: "Chia sẻ công trình, Phân quyền Nhóm & Mã QR"
description: "Mời kỹ sư, giám sát và chủ đầu tư vào công trình qua Gmail hoặc mã QR, phân quyền Chủ / Thành viên / Chỉ xem và đồng bộ thời gian thực."
order: 8
category: "Cộng tác"
draft: false
---

Làm việc nhóm ngoài công trường trở nên đồng bộ tức thì: kỹ sư chụp ảnh tại hiện trường, chủ thầu và chủ đầu tư ở văn phòng xem được ngay sau vài giây.

---

## 1. Mời thành viên bằng Gmail hoặc Mã QR

1. Mở công trình → bấm biểu tượng **Thành viên / Chia sẻ** (hoặc tab **Nhóm** ở thanh điều hướng dưới).
2. Chọn **Mời thành viên**:
   - **Nhập Gmail:** Gõ đúng địa chỉ Gmail của thành viên và chọn vai trò.
   - **Quét mã QR tài khoản:** Thành viên mở **Tài khoản → Mã QR tài khoản**, bạn quét mã để mời nhanh không cần gõ tay.
   - **Tạo mã QR mời hàng loạt:** Tạo mã QR dùng cho nhiều thành viên cùng tham gia vào một công trình hoặc một Nhóm thi công.
3. Người được mời mở biểu tượng **Hộp thư (Thư mời)** ở góc trên bên phải Trang chủ để bấm **Chấp nhận** hoặc **Từ chối**.

## 2. Ba vai trò cốt lõi trong công trình

| Vai trò | Quyền hạn chính |
|---|---|
| **Chủ công trình (Owner)** | Toàn quyền quản lý: thêm/sửa/xóa mọi nội dung, quản lý thành viên, cài đặt Tài chính & Kho vật tư, khôi phục từ Thùng rác. |
| **Thành viên (Member)** | Chụp/nhập ảnh, thêm bản vẽ, viết ghi chú, sửa/ẩn nội dung do chính mình tạo. Có thể được Chủ công trình cấp thêm quyền **Kế toán**, **Thủ kho**, **Tổ trưởng**, **Giám sát** hoặc **Quyền chia sẻ tiếp**. |
| **Chỉ xem (Viewer)** | Dành cho chủ đầu tư hoặc khách hàng: chỉ xem ảnh, bản vẽ, ghi chú chung và xuất báo cáo; **không thấy nút thêm/xóa**, không sửa được chú thích và không truy cập được Tài chính nội bộ. |

## 3. Quản lý Nhóm thi công & Đồng bộ realtime

- Trong mỗi công trình, bạn có thể tạo nhiều **Nhóm thi công** (Xây thô, MEP, Hoàn thiện...) và gán **Tổ trưởng** / **Giám sát** phụ trách từng nhóm.
- Ảnh và ghi chú từ nhiều thiết bị được **mã hóa trên máy** trước khi tải lên Google Drive và đồng bộ danh sách realtime qua Firestore — hoạt động mượt cả khi mất mạng (tự động đẩy lên ngay khi có 4G/Wi-Fi).
