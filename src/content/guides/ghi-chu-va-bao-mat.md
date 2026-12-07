---
title: "Ghi chú công trình, Két ghi chú riêng & Bảo mật đa lớp"
description: "Lưu nhật ký công trình chung cho cả nhóm, tạo Ghi chú riêng mã hóa Zero-Knowledge Argon2id + AES-256-GCM và đặt mã PIN bảo vệ xóa."
order: 4
category: "Ghi chú"
draft: false
---

CongTrinhSnap tách bạch **Ghi chú chung** (đồng bộ cho toàn bộ thành viên công trình) với **Ghi chú riêng** (chỉ mình bạn xem được, khóa PIN và niêm phong mã hóa đầu cuối Zero-Knowledge), đồng thời trang bị lớp bảo vệ PIN xóa cho toàn bộ ứng dụng.

![Màn hình Bảo mật trong Cài đặt 3x2 trên CongTrinhSnap](/images/showcase/app-security.png)

---

## 1. Tạo và quản lý Ghi chú chung

1. Mở công trình → chọn thẻ **Ghi chú** → bấm **+ Thêm ghi chú**.
2. Nhập tiêu đề, nội dung (nhật ký công trường, hạng mục cần kiểm tra, danh mục vật tư cần đặt...) và giữ phạm vi ở **Tất cả thành viên**.
3. Bấm **Lưu**: ghi chú tự động đồng bộ realtime lên đám mây cho toàn bộ thành viên trong công trình và sẵn sàng đưa vào **Báo cáo Nhật ký thi công**.
4. **Phát hiện xung đột thông minh:** Nếu có đồng nghiệp sửa cùng một ghi chú trong lúc bạn đang soạn, ứng dụng sẽ cảnh báo và cho bạn chọn **Ghi đè**, **Lưu thành bản sao mới** hoặc **Tải bản mới nhất** để không bao giờ mất dữ liệu.

## 2. Ghi chú riêng ("Chỉ mình tôi")

- Khi đang đăng nhập Google, chuyển phạm vi ghi chú sang **Chỉ mình tôi**.
- Phù hợp để lưu đơn giá nội bộ, lưu ý thương lượng với chủ nhà, kế hoạch dòng tiền hoặc ghi nhớ nhạy cảm không muốn thành viên khác thấy.
- Bạn có thể chuyển đổi qua lại giữa *Ghi chú chung* và *Ghi chú riêng* đối với các ghi chú do chính bạn tạo.

## 3. Khóa PIN & Két niêm phong mã hóa đầu cuối (CSNV Zero-Knowledge)

- Mở thiết lập bảo mật ghi chú riêng để kích hoạt:
  - **Khóa PIN (4–6 số):** Yêu cầu xác thực PIN mỗi khi mở khu vực ghi chú riêng.
  - **Niêm phong mã hóa đầu cuối (Argon2id + AES-256-GCM):** Toàn bộ nội dung ghi chú riêng được dẫn xuất khóa bằng **Argon2id** và mã hóa **AES-256-GCM** ngay trên thiết bị trước khi đồng bộ lên đám mây. Không ai — kể cả quản trị viên hệ thống hay DoS Studio — có thể giải mã nội dung này.
- **Lưu Mã khôi phục (Recovery Code):** Ngay khi bật Niêm phong, hãy lưu trữ cẩn thận **Mã khôi phục** (xuất ảnh/PDF hoặc ghi ra giấy cất riêng). Do kiến trúc Zero-Knowledge, hệ thống không thể cấp lại mật khẩu nếu bạn quên cả mật khẩu lẫn mã khôi phục.

## 4. Bảo vệ quyền riêng tư tự động & Mã PIN khi xóa

- **Chặn chụp màn hình:** Khi mở hoặc soạn **Ghi chú riêng**, ứng dụng tự động bật cờ chống chụp màn hình (`FLAG_SECURE`) và ẩn nội dung khỏi danh sách ứng dụng chạy gần đây (*Recents*).
- **Tự động khóa:** Rời ứng dụng quá thời gian chờ cài đặt sẽ tự động khóa khu vực ghi chú riêng.
- **Mã PIN khi xóa:** Vào **Tài khoản → Cài đặt → Bảo mật → Mã PIN khi xóa** để đặt mã PIN 4–6 số. Mỗi khi xóa công trình hoặc xóa dữ liệu quan trọng, ứng dụng sẽ yêu cầu nhập PIN để chống xóa nhầm.
- **Lưu trữ thông tin đăng nhập chuẩn theo hệ điều hành:** Phiên đăng nhập và khóa bảo mật được lưu trong kho bảo mật gốc của từng nền tảng (**Android Keystore**, **Windows DPAPI** `CryptProtectData`, **Apple Keychain**).
