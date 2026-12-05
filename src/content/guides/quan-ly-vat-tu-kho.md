---
title: "Quản lý Vật tư & Kho công trình"
description: "Theo dõi tồn kho vật tư, lập phiếu Nhập/Xuất/Trả/Điều chuyển/Đề nghị mua, ký nhận tại công trường, kiểm kê và xuất báo cáo xuất-nhập-tồn."
order: 6
category: "Vật tư"
draft: false
---

Mục **Vật tư** giúp quản lý chặt chẽ lượng vật tư vào–ra tại từng công trình, chống thất thoát và đối chiếu rõ ràng giữa Thủ kho, Tổ trưởng, Kế toán và Chủ công trình.

![Màn hình Quản lý Vật tư và tồn kho công trình](/images/guides/features/inventory-main.png)

---

## 1. Bật kho & tạo Danh mục vật tư

1. Mở công trình (đã đồng bộ Cloud) → chọn thẻ **Vật tư** → bấm **Bật quản lý vật tư** và chọn chế độ quản lý (*Cấp vật tư*, *Khoán gọn* hoặc *Đơn giản*).
2. Tại tab **Tồn kho**, bấm **+ Thêm vật tư** để khai báo tên vật tư (ví dụ: *Xi măng PCB40*, *Thép D10*), đơn vị tính gốc (*bao*, *cây*, *m³*), đơn vị quy đổi (nếu có) và ngưỡng cảnh báo sắp hết hàng.

## 2. Các loại phiếu thao tác nhanh

- **Nhập kho:** Ghi nhận vật tư về công trình (nhà cung cấp, số lượng, đơn giá/chiết khấu/phí vận chuyển, chụp ảnh hóa đơn).
- **Xuất kho:** Xuất vật tư từ kho công trình cho từng **Nhóm thi công** cụ thể; hỗ trợ **ký tên trực tiếp trên màn hình** để xác nhận người nhận.
- **Xuất thẳng (Trực tiếp):** Vật tư giao thẳng ra hiện trường dùng ngay (vừa ghi nhận nhập vừa ghi nhận xuất).
- **Trả kho / Điều chuyển:** Trả lại vật tư/thiết bị thừa về kho, hoặc điều chuyển thiết bị/vật tư sang một công trình khác của bạn.
- **Đề nghị mua:** Tổ trưởng / Giám sát gửi yêu cầu mua vật tư để Chủ công trình hoặc Kế toán duyệt và chuyển nhanh thành phiếu Nhập.

## 3. Kiểm kê, Khóa kỳ & Phân quyền kho

- **Kiểm kê tồn kho:** Nhập số lượng đếm thực tế ngoài bãi → hệ thống tự đối chiếu số sổ sách, báo chênh lệch và lập phiếu điều chỉnh tồn kho.
- **Khóa sổ theo tháng:** Chủ công trình có thể khóa kỳ kế toán các tháng cũ để ngăn chỉnh sửa nhầm số liệu đã chốt.
- **Phân quyền kho (`Cài đặt → Phân quyền vật tư`):** Chủ công trình gán vai trò **Thủ kho (Keeper)** và **Kế toán (Accountant)**, đồng thời kiểm soát ai được xem/nhập đơn giá.

## 4. Báo cáo Xuất – Nhập – Tồn & Giá vốn

- Chuyển sang tab **Báo cáo** để xem tổng hợp nhập, xuất, tồn cuối kỳ theo **Tháng này**, **Tháng trước**, **Toàn bộ** hoặc **Khoảng tháng tùy chọn**.
- Bật công tắc **Hiện giá vốn** (nếu có quyền xem giá) để tính giá trị tồn kho và chi phí vật tư theo từng nhóm thi công, sau đó xuất **Excel / PDF** gửi kế toán.
