---
title: "Chia sẻ công trình, Phân quyền Nhóm thi công & Kiểm duyệt QC"
description: "Mời kỹ sư, giám sát và chủ đầu tư qua Gmail hoặc mã QR, phân quyền Chủ/Thành viên/Chỉ xem, duyệt QC ảnh và tối ưu bộ nhớ theo nhóm."
order: 8
category: "Cộng tác"
draft: false
---

Làm việc nhóm giữa công trường và văn phòng trở nên đồng bộ tức thì: kỹ sư chụp ảnh ngoài công trình, chủ thầu và chủ đầu tư xem được ngay sau vài giây mà vẫn kiểm soát chặt chẽ từng quyền truy cập.

![Màn hình tab Nhóm quản lý thành viên cộng tác trên CongTrinhSnap](/images/showcase/app-groups.png)

---

## 1. Mời thành viên bằng Gmail hoặc Mã QR

1. Mở tab **Nhóm** ở thanh điều hướng dưới (hoặc mở công trình → **Thành viên / Chia sẻ**).
2. Bấm **+ Mời** để thêm cộng sự:
   - **Mời qua Gmail:** Nhập địa chỉ Gmail và chọn vai trò tương ứng.
   - **Quét mã QR tài khoản:** Thành viên mở **Tài khoản → Mã QR tài khoản**, bạn quét mã để mời ngay trong 2 giây mà không sợ gõ sai email.
   - **Tạo mã QR mời hàng loạt:** Tạo mã QR dùng chung để nhiều tổ đội cùng quét tham gia đúng công trình hoặc đúng Nhóm thi công.
3. Người được mời bấm biểu tượng **Hộp thư (Thư mời)** ở góc trên bên phải Trang chủ để **Chấp nhận** hoặc **Từ chối**. Chủ công trình có thể **Gửi lại lời mời** hoặc **Hủy lời mời** đang chờ bất cứ lúc nào.

## 2. Ba vai trò cốt lõi & Quyền chuyên biệt

| Vai trò | Quyền hạn chính |
|---|---|
| **Chủ công trình (Owner)** | Toàn quyền quản lý: thêm/sửa/xóa mọi dữ liệu, quản lý thành viên, cài đặt Tài chính & Kho vật tư, khôi phục từ Thùng rác và xóa công trình. |
| **Thành viên (Member)** | Chụp/nhập ảnh, thêm bản vẽ, viết ghi chú, sửa/ẩn nội dung do chính mình tạo. Có thể được Chủ công trình cấp thêm quyền **Kế toán**, **Thủ kho**, **Tổ trưởng**, **Giám sát** hoặc **Quyền chia sẻ tiếp**. |
| **Chỉ xem (Viewer)** | Dành cho chủ đầu tư hoặc khách hàng: xem ảnh, bản vẽ, ghi chú chung và xuất báo cáo; **không thấy nút thêm/xóa**, không sửa được chú thích và không xem được Tài chính nội bộ. |

## 3. Nhóm thi công & Kiểm duyệt chất lượng QC

- Trong mỗi công trình, tạo các **Nhóm thi công** riêng biệt (*Xây thô*, *Kết cấu*, *Điện MEP*, *Nước*, *Hoàn thiện*...) và chỉ định **Tổ trưởng** cùng **Giám sát** phụ trách từng nhóm.
- **Luồng duyệt QC ngay trên ảnh:**
  - Giám sát đánh dấu từng ảnh **Đạt (Pass)**, **Chưa đạt (Fail)** hoặc **Chụp lại (Retake)**.
  - Tổ trưởng đề xuất trạng thái nghiệm thu và nộp ảnh khắc phục để Giám sát duyệt lại chỉ với một chạm.
  - Toàn bộ kết quả QC được tự động thống kê trong **Trung tâm Báo cáo → Kiểm soát chất lượng (QC)**.

## 4. Tối ưu bộ nhớ: Chỉ tải ảnh nhóm mình & Dọn bộ nhớ nhóm khác

- Với công trình lớn có hàng nghìn ảnh từ nhiều tổ đội, bạn có thể bật tùy chọn **Chỉ tải ảnh nhóm mình** trong quản lý Nhóm thi công để máy chỉ tải xuống ảnh thuộc nhóm bạn tham gia.
- Khi cần giải phóng dung lượng điện thoại, dùng chức năng **Dọn bộ nhớ nhóm khác** — ứng dụng sẽ xóa sạch ảnh/video đệm cục bộ của các nhóm không liên quan ngay trên nền (background) mà **không ảnh hưởng đến dữ liệu gốc trên đám mây**.

## 5. Mã hóa AES-256 & Xoay khóa tự động khi gỡ thành viên

- Ảnh, video và bản vẽ của công trình chia sẻ được **mã hóa AES-256-GCM ngay trên thiết bị** trước khi tải lên Google Drive cá nhân của người tải lên; danh sách đồng bộ realtime qua Firestore và hoạt động mượt kể cả khi công trường mất sóng (tự đẩy lên khi có 4G/Wi-Fi).
- Khi bạn **gỡ một thành viên** khỏi công trình, hệ thống tự động **xoay khóa mã hóa mới** để thành viên đã rời nhóm không thể đọc các tệp mới phát sinh về sau.
