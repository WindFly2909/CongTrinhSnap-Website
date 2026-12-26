---
title: "Quản lý Tài chính công trình (Dự toán, Lãi/Lỗ & Phát sinh)"
description: "Theo dõi dự toán và lãi/lỗ công trình chính tách biệt với công trình phụ & phát sinh, khấu trừ kho vật tư cấp đội và phân quyền Kế toán."
order: 5
category: "Tài chính"
draft: false
---

Tính năng **Tài chính** (dành cho gói **Pro / Team-Pro**) giúp chủ thầu theo dõi dòng tiền minh bạch theo đúng thực tế thi công: **tách bạch phần dự toán công trình chính với phần phụ và phát sinh**.

![Màn hình Tổng quan tài chính và bảng Lãi/Lỗ công trình chính](/images/showcase/app-finance.png)

---

## 1. Công thức hạch toán minh bạch

- **Lợi nhuận Công trình chính** = `Tổng dự toán` − `Tổng chi phí Công trình chính`
- **Tổng chi phí Công trình chính** gồm:
  1. **Vật tư CT chính (ròng)** = Tổng mua vật tư kho công trình − Các **Phiếu vật tư cấp đội** đã xuất cho Công trình phụ & Phát sinh.
  2. **Nhân công CT chính** = Tổng chi phí nhân công hạng mục chính (cấn trừ tự động với phần **Đội đã ứng** để luôn biết chính xác số tiền còn phải trả đội thợ).
- **Chi phí ngoài dự toán** (hiển thị thành mục riêng, **không làm sai lệch dự toán công trình chính**):
  - **Công trình phụ** (vật tư + nhân công từng hạng mục phụ).
  - **Phát sinh** (vật tư phát sinh & nhân công phát sinh theo khoán hoặc theo ngày công).

## 2. Nhập liệu trên 4 tab Tài chính

1. **Tab Công trình chính:**
   - Bấm biểu tượng **Bút** trên banner đầu màn hình để nhập **Tổng dự toán** và **Ngày bắt đầu**.
   - Chọn **Chi tiết chi phí vật tư**, **Chi phí nhân công công trình chính**, hoặc **Lịch sử tiền ứng** để thêm/sửa từng khoản.
2. **Tab Công trình phụ:**
   - Thêm từng hạng mục phụ (ví dụ: *Hàng rào*, *Nhà kho + WC*), nhập riêng chi phí vật tư và nhân công, cập nhật trạng thái (*Đang thi công*, *Hoàn thành*...) và tiến độ %.
   - Bật tùy chọn **Phiếu vật tư cấp đội (khấu trừ kho CT chính)** nếu vật tư dùng cho hạng mục phụ lấy trực tiếp từ kho vật tư đã mua của công trình chính.
3. **Tab Phát sinh:**
   - Bấm **+ Thêm phát sinh** → chọn **Vật tư** (nhập nhiều dòng vật tư, bật/tắt **Phiếu vật tư cấp đội**) hoặc **Nhân công** (tính **Theo khoán** hoặc **Theo ngày công**: Số thợ × Số ngày × Đơn giá).
   - **Đồng bộ ảnh hóa đơn/chứng từ mã hóa đa thiết bị:** Mọi ảnh hóa đơn đính kèm trên dòng phát sinh hoặc chi phí vật tư đều được mã hóa `CTS2` và tự động đồng bộ qua Cloud/Drive giữa Chủ công trình và Kế toán (chỉ những người có quyền Tài chính mới xem được).

![Màn hình Thêm phát sinh vật tư với tùy chọn Phiếu vật tư cấp đội](/images/guides/features/finance-add-extra.png)

4. **Tab Ghi chú:**
   - Ghi nhanh các thỏa thuận thanh toán, đợt tạm ứng với chủ nhà — đồng bộ Cloud hai chiều theo từng công trình.
5. **Sao lưu ngoại tuyến `.zip`:** Xuất tệp `.zip` công trình hiện đã bao gồm trọn bộ dữ liệu **Tài chính** và ảnh chứng từ cục bộ để lưu trữ hoặc khôi phục khi đổi máy.

## 3. Phân quyền 2 tầng & Đồng bộ 2 chiều

- **Cấp tài khoản (Thiết lập Pro → Quản lý Tài chính):** Bật/tắt toàn cục và đặt mặc định cho công trình mới.
- **Cấp công trình (Chủ công trình):** Bấm `⋮` → **Cài đặt Tài chính** (hoặc cấu hình ngay trong màn **Phân quyền thành viên thống nhất**) để gán vai trò **Kế toán / Quản lý** (được xem & nhập liệu) hay **Chỉ xem** cho từng thành viên. Vai trò **Chủ nhà · Chỉ xem (`VIEWER`)** của công trình bị khóa không thấy dữ liệu Tài chính.
- Mọi thay đổi được đồng bộ realtime qua Firestore theo từng mục riêng biệt (không ghi đè chéo khi Chủ và Kế toán nhập liệu cùng lúc).

![Màn hình Phân quyền Tài chính cho Kế toán và thành viên](/images/guides/features/finance-roles.png)
