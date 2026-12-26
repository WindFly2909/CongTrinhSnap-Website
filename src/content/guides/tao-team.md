---
title: "Gói Team-Pro (5 / 15 / 50 chỗ ngồi) & Cloud tốc độ cao"
description: "Tổng quan quyền lợi Team-Pro sẵn dùng ngay không cần cài máy chủ (50–500 GB Cloud tốc độ cao, thương hiệu chung) kèm tài liệu lưu trữ cho các đội Firebase riêng cũ."
order: 9
category: "Team-Pro"
draft: false
---

## Dùng ngay Team-Pro không cần thiết lập máy chủ

Từ phiên bản mới nhất, **Team-Pro (5 / 15 / 50 chỗ ngồi)** hoạt động **sẵn sàng ngay sau khi nâng cấp** trên hạ tầng đám mây chính thức của CongTrinhSnap mà **không cần tự tạo dự án Firebase hay cấu hình kỹ thuật phức tạp**:

- **Dung lượng Cloud tốc độ cao (mã hóa CTS2) đi kèm sẵn:**
  - **Team-Pro 5 chỗ:** **50 GB** Cloud tốc độ cao.
  - **Team-Pro 15 chỗ:** **150 GB** Cloud tốc độ cao.
  - **Team-Pro 50 chỗ:** **500 GB** Cloud tốc độ cao.
  - Có thể mua cộng dồn thêm **Add-on dung lượng (+50 / +200 / +500 GB)** bất cứ lúc nào.
- **Quyền lợi toàn đội:** Mọi thành viên tham gia công trình của Chủ Team đều được dùng mức Pro không quảng cáo, xuất báo cáo PDF gắn **thương hiệu công ty dùng chung (logo, 9 trường, chữ ký & con dấu)**, mở khóa vai trò **Kế toán vật tư**, **gán quyền hàng loạt nhiều công trình** và **Bàn giao quyền Chủ**.
- **Ân hạn 30 ngày:** Nếu gói Team-Pro hết hạn, toàn bộ tệp Cloud được giữ ở chế độ chỉ-đọc thêm **30 ngày** (vẫn xem, tải và xuất PDF / `.zip`) để bạn kịp gia hạn hoặc sao lưu.

---

## Phụ lục (Nâng cao / Đội cũ): Thiết lập máy chủ Firebase riêng (BYO)

> **Lưu ý:** Lối vào tạo máy chủ Firebase riêng (BYO) đã được ẩn mặc định với người dùng mới để đơn giản hóa trải nghiệm. Các đội đã thiết lập Team Firebase riêng từ phiên bản trước vẫn được duy trì hoạt động và tương thích đầy đủ; hướng dẫn 9 bước bên dưới được giữ lại để tra cứu bảo trì.

**Chuẩn bị cho đội quản trị Firebase riêng:**
- Tài khoản Gmail (cùng Gmail đã đăng ký gói Team-Pro / Pro).
- Máy tính có trình duyệt, mở song song ứng dụng **CongTrinhSnap** trên điện thoại.

---

## Bước 1. Chọn nơi lưu ảnh trong ứng dụng

Trong ứng dụng, vào **Tài khoản → Team của tôi → Tạo Team** (hoặc **Thiết lập Pro → Máy chủ Firebase riêng**).

Chọn **Kho Drive**: ảnh nằm trên Google Drive của người chụp và được sao về kho của chủ Team. Nếu thành viên xóa ảnh trên Drive của họ thì bản sao ở kho chủ Team vẫn còn nguyên. Hoàn toàn miễn phí với gói Google Cloud miễn phí.

![Bước 1: Chọn nơi lưu ảnh Kho Drive trong ứng dụng CongTrinhSnap](/images/guides/team-setup/app-step1-storage.png)

---

## Bước 2. Chấp nhận điều khoản Google Cloud

Mở [Google Cloud Console](https://console.cloud.google.com/) bằng Gmail của bạn và chấp nhận điều khoản sử dụng nếu được hỏi. Nếu tài khoản của bạn đã từng dùng Google Cloud trước đó thì có thể bỏ qua bước này.

![Bước 2: Mở Google Cloud Console và chấp nhận điều khoản](/images/guides/team-setup/step2-google-cloud.png)

---

## Bước 3. Tạo dự án máy chủ cho Team

1. Mở [Firebase Console](https://console.firebase.google.com/) và bấm **Create a new Firebase project** (*Get started by setting up a Firebase project*).

![Bước 3a: Màn hình chào mừng Firebase Console](/images/guides/team-setup/step3-firebase-home.png)

2. Đặt tên dự án tùy ý (ví dụ tên công ty hoặc tên Team), tích đồng ý điều khoản Firebase rồi bấm **Continue**.

![Bước 3b: Đặt tên dự án trên Firebase Console](/images/guides/team-setup/step3-project-name.png)

3. **Tắt Gemini và Google Analytics** vì không cần thiết, sau đó bấm **Create project** và chờ vài giây để Google tạo dự án.

![Bước 3c: Tắt Google Analytics rồi bấm Create project](/images/guides/team-setup/step3-disable-analytics.png)

---

## Bước 4. Thêm ứng dụng Android

Trong dự án vừa tạo, vào biểu tượng **Android** (hoặc **Project Settings → Your apps → Add app → Android**).

1. Trong ứng dụng CongTrinhSnap ở Bước 4, bấm **Sao chép tên gói** (`com.constructionhub.app`).
2. Dán tên gói vào ô **Android package name** trên Firebase. **Để trống phần SHA-1** rồi bấm **Register app**.

> Nếu Firebase báo cảnh báo trùng OAuth client, bạn cứ bỏ qua cảnh báo đó.

![Bước 4a: Sao chép tên gói trong ứng dụng CongTrinhSnap](/images/guides/team-setup/app-step4-copy-pkg.png)

![Bước 4b: Dán tên gói Android và bấm Register app trên Firebase Console](/images/guides/team-setup/step4-add-android.png)

---

## Bước 5. Bật cơ sở dữ liệu Firestore

Trong menu bên trái, chọn **Build → Firestore Database → Create database**.

1. Chọn bản **Standard edition** (nếu được hỏi) và chọn vùng máy chủ **`asia-southeast1` (Singapore)** để tốc độ tải tại Việt Nam nhanh nhất.
2. Ở bước cấu hình quyền truy cập, chọn **Start in production mode** rồi bấm **Next / Create**.

![Bước 5: Tạo Firestore Database ở chế độ Production](/images/guides/team-setup/step5-firestore-create.png)

---

## Bước 6. Bật đăng nhập Google

Trong menu bên trái, chọn **Build → Authentication → Get started → Sign-in method → Google**.

1. Gạt công tắc **Enable** sang bật.
2. Ở mục **Support email for project**, chọn địa chỉ Gmail của bạn.

![Bước 6: Bật đăng nhập Google và chọn email hỗ trợ](/images/guides/team-setup/step6-auth-google.png)

---

## Bước 7. Cho phép đăng nhập từ ứng dụng CongTrinhSnap

Ngay bên dưới trong cấu hình đăng nhập **Google**:

1. Quay lại ứng dụng CongTrinhSnap ở Bước 7, bấm **Sao chép mã client**.
2. Trên Firebase Console, mở rộng mục **Safelist client IDs from external projects**, dán mã client vừa sao chép vào, bấm **Add** rồi bấm **Save**.

> Thiếu bước này, thành viên sẽ không đăng nhập được vào Team (ứng dụng sẽ báo *"Máy chủ của Team chưa cho phép đăng nhập từ ứng dụng này"*).

![Bước 7a: Sao chép mã client trong ứng dụng CongTrinhSnap](/images/guides/team-setup/app-step7-copy-client.png)

![Bước 7b: Mở mục Safelist client IDs from external projects và thêm mã client](/images/guides/team-setup/step7-safelist.png)

---

## Bước 8. Dán quy tắc bảo mật (Firestore Rules)

1. Trong ứng dụng CongTrinhSnap ở Bước 8, bấm **Sao chép quy tắc**.
2. Trên Firebase Console, vào **Build → Firestore Database → tab Rules**.
3. Xóa toàn bộ nội dung mặc định trong khung soạn thảo, dán quy tắc vừa sao chép vào rồi bấm **Publish**.

![Bước 8: Dán quy tắc bảo mật tại tab Rules của Firestore Database](/images/guides/team-setup/step8-firestore-rules.png)

---

## Bước 9. Tải và chọn tệp `google-services.json`

1. Trên Firebase Console, vào **Project Settings → Your apps → Android app** (hoặc ngay bước 2 lúc thêm Android app) và bấm **Download google-services.json** để tải tệp về máy / điện thoại.

![Bước 9a: Bấm Download google-services.json trên Firebase Console](/images/guides/team-setup/step9-download-json.png)

2. Quay lại ứng dụng CongTrinhSnap ở Bước 9, chọn tệp `google-services.json` vừa tải, sau đó bấm nút **Kiểm tra**. Ứng dụng sẽ tự động rà soát từng bước và hoàn tất tạo Team.

![Bước 9b: Chọn tệp google-services.json và bấm Kiểm tra trong ứng dụng](/images/guides/team-setup/app-step9-pick-file.png)

---

## Câu hỏi thường gặp

- **Dữ liệu của tôi nằm ở đâu?** Công trình, ghi chú, danh sách thành viên nằm trong dự án Google Cloud của chính bạn. Ảnh và tài liệu nằm trên Google Drive của người chụp và được sao về kho của chủ Team (mã hóa trên thiết bị trước khi tải lên).
- **Có tốn tiền không?** Thường là không: gói miễn phí (Spark) của Google cho 50.000 lượt đọc/ngày, đủ dùng cho nhóm tới 50 người.
- **Hết hạn Team-Pro thì sao?** Team vẫn hoạt động bình thường thêm 30 ngày, sau đó chuyển sang chế độ **chỉ đọc** (vẫn xem và xuất PDF, `.zip`). Không có dữ liệu nào bị xóa.
- **Thành viên không vào được Team?** Kiểm tra lại: đã mời đúng Gmail chưa, Bước 7 đã dán đúng mã client vào mục Safelist và bấm Save chưa, và thành viên đã chấp nhận lời mời trong ứng dụng chưa.
