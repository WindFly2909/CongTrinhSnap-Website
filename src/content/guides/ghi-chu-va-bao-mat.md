---
title: "Ghi chú công trình & Ghi chú riêng bảo mật"
description: "Lưu nhật ký công trình cho cả đội nhóm hoặc tạo Ghi chú riêng được khóa PIN và niêm phong mã hóa đầu cuối."
order: 4
category: "Ghi chú"
draft: false
---

CongTrinhSnap tách rõ **Ghi chú chung** (cả nhóm cùng đọc) và **Ghi chú riêng** (chỉ mình bạn xem được, bảo vệ bằng PIN và mã hóa).

---

## 1. Tạo và quản lý Ghi chú chung

1. Mở công trình → chọn thẻ **Ghi chú** → bấm **+ Thêm ghi chú**.
2. Nhập tiêu đề, nội dung (nhật ký thi công, dặn dò tổ đội, danh mục cần mua...) và giữ phạm vi ở **Tất cả thành viên**.
3. Bấm **Lưu**: ghi chú tự động đồng bộ lên đám mây cho toàn bộ thành viên trong công trình.
4. **Phát hiện xung đột thông minh:** Nếu có người khác vừa sửa cùng ghi chú trong lúc bạn đang soạn, ứng dụng sẽ hỏi bạn chọn **Ghi đè**, **Lưu thành bản sao mới** hoặc **Tải bản mới nhất** để không bị mất nội dung.

## 2. Ghi chú riêng ("Chỉ mình tôi")

- Khi soạn ghi chú (đã đăng nhập Google), chuyển chip phạm vi sang **Chỉ mình tôi**.
- Ghi chú riêng phù hợp để lưu đơn giá nội bộ, lưu ý thương lượng với chủ nhà hoặc thông tin nhạy cảm không muốn thành viên khác thấy.
- Bạn có thể chuyển đổi qua lại giữa Ghi chú chung và Ghi chú riêng bất cứ lúc nào (chỉ áp dụng với ghi chú do bạn tạo).

## 3. Khóa PIN & Niêm phong mã hóa đầu cuối (Vault)

- Vào **Tài khoản → Cài đặt → Bảo mật ghi chú riêng** để thiết lập:
  - **Khóa PIN (4–6 số):** Yêu cầu nhập PIN mỗi khi mở khu vực ghi chú riêng.
  - **Niêm phong mã hóa (Vault):** Mã hóa nội dung ghi chú riêng ngay trên máy trước khi đồng bộ lên đám mây — kể cả quản trị máy chủ cũng không đọc được.
- **Mã khôi phục (Recovery Code):** Khi bật Niêm phong, hãy **lưu lại mã khôi phục** (lưu dưới dạng ảnh/PDF hoặc ghi ra giấy) để mở lại dữ liệu nếu bạn đổi điện thoại hoặc quên mật khẩu.

## 4. Tự động bảo vệ quyền riêng tư

- Khi mở hoặc đang soạn **Ghi chú riêng**, ứng dụng tự động **chặn chụp màn hình (`FLAG_SECURE`)** và **ẩn nội dung khỏi màn hình ứng dụng gần đây (Recents)**.
- Nếu bạn chuyển sang ứng dụng khác quá thời gian chờ cài đặt, khu vực ghi chú riêng sẽ **tự động khóa lại**.
