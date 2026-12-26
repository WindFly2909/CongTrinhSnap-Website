---
title: "Ghi chú, Két riêng tư, Cứu hộ mất Gmail & Bảo mật CTS2"
description: "Lưu nhật ký công trình, Két ghi chú Zero-Knowledge Argon2id, mã hóa CTS2, Mật khẩu dự phòng, Mã khôi phục 24 ký tự, Đổi email và Bàn giao quyền Chủ."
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
- **Mã PIN khi xóa:** Vào **Tài khoản → Cài đặt → Bảo mật → Mã PIN khi xóa** để đặt mã PIN 4–6 số (có tính năng **Quên PIN** xác thực lại tài khoản Google). Mỗi khi xóa công trình hoặc xóa dữ liệu quan trọng, ứng dụng sẽ yêu cầu nhập PIN để chống xóa nhầm.
- **Mã hóa luồng dữ liệu chuẩn `CTS2`:** Toàn bộ ảnh, video, bản vẽ, chú thích vector và ảnh hóa đơn chia sẻ được mã hóa AES-256-GCM chuẩn `CTS2` gắn chặt ngữ cảnh công trình/mục/phiên bản khóa (tương thích ngược 100% với tệp `CTS1` cũ).
- **Lưu trữ thông tin đăng nhập chuẩn theo hệ điều hành:** Phiên đăng nhập và khóa bảo mật được lưu trong kho bảo mật gốc của từng nền tảng (**Android Keystore**, **Windows DPAPI** `CryptProtectData`, **Apple Keychain**).

## 5. Phòng mất Gmail: Mật khẩu dự phòng, Mã khôi phục 24 ký tự & Đổi Email

Để không bao giờ bị mất quyền truy cập hồ sơ công trình nếu tài khoản Gmail bị khóa hoặc mất quyền kiểm soát, hãy thiết lập sẵn 3 lớp cứu hộ trong **Tài khoản → Cài đặt → Bảo mật**:

1. **Mật khẩu đăng nhập dự phòng:** Tạo mật khẩu gắn trực tiếp với cùng tài khoản (UID) của bạn. Khi mất Gmail, bạn vẫn đăng nhập được bằng `Email + Mật khẩu dự phòng` và bật **Chế độ cứu hộ ngoại tuyến** để xuất toàn bộ công trình ra tệp `.zip`.
2. **Mã khôi phục tài khoản 24 ký tự:** Tạo và lưu giữ mã khôi phục 24 ký tự phòng khi vừa mất Gmail vừa quên mật khẩu dự phòng. Mã được băm một chiều (`scrypt`) trên máy chủ, khóa chống dò sau 5 lần nhập sai và **tự động xoay sang mã mới ngay sau mỗi lần sử dụng**.
3. **Đổi email đăng nhập:** Khi đã có mật khẩu dự phòng, bạn có thể chuyển toàn bộ tài khoản sang một **địa chỉ Gmail mới** (xác thực Google ID Token hợp lệ) mà **giữ nguyên 100% công trình, danh sách thành viên, nhóm và gói Pro/Team**.

## 6. Bàn giao quyền Chủ công trình (Owner Handover) & Xóa tài khoản

- **Bàn giao quyền Chủ:** Khi đổi nhân sự phụ trách hoặc trước khi xóa tài khoản, Chủ công trình có thể mở **Thành viên → menu `⋮` trên thành viên nhận → Chuyển quyền chủ công trình**. Hệ thống tự động chuyển quyền sở hữu kèm toàn bộ tệp đám mây và hạn mức lưu trữ (hỗ trợ tự động nối vòng và nút **Tiếp tục bàn giao** cho các công trình hàng nghìn tệp).
- **Xóa tài khoản an toàn:** Vào **Cài đặt → Bảo mật → Xóa tài khoản** để xóa sạch dữ liệu công trình, hồ sơ thành viên, dữ liệu khôi phục/hạn mức trên máy chủ và xếp hàng xóa vĩnh viễn tệp trên Cloud R2.
