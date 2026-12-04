# HƯỚNG DẪN GẮN GOOGLE SHEET & NHÚNG LÊN GOOGLE SITES (3 PHÚT)

Bộ sản phẩm gồm 2 tệp trong thư mục này:
1. `Cong_Hoc_Tap_Luyen_De_Hoa_10_KNTT.html` — Ứng dụng web 1 tệp duy nhất (chạy offline lẫn online, không phụ thuộc thư viện ngoài).
2. `Google_Apps_Script_Thu_Diem.gs` — Mã thu điểm tự động vào Google Sheet (có khóa chống trùng dòng khi cả lớp nộp cùng lúc).

---

## BƯỚC 1: TẠO BẢNG ĐIỂM GOOGLE SHEET (2 PHÚT — CHỈ LÀM 1 LẦN)
1. Mở Google Drive → tạo 1 **Google Trang tính (Google Sheets)** mới, đặt tên ví dụ: `Bang_Diem_Hoa_10_KNTT`.
2. Trên thanh menu, chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. Xóa toàn bộ mã mẫu trong khung soạn thảo, copy toàn bộ nội dung tệp `Google_Apps_Script_Thu_Diem.gs` dán vào → bấm **Lưu (`Ctrl + S`)**.
4. Bấm nút **Triển khai (Deploy)** ở góc trên bên phải → chọn **Tạo triển khai mới (New deployment)**:
   - Biểu tượng bánh răng chọn loại: **Ứng dụng web (Web app)**.
   - **Thực thi với tư cách (Execute as):** `Tôi (Me)`.
   - **Người có quyền truy cập (Who has access):** `Bất kỳ ai (Anyone)`.
5. Bấm **Triển khai** → bấm **Ủy quyền truy cập** → chọn tài khoản Google của thầy → nếu hiện cảnh báo *"Google chưa xác minh ứng dụng này"*, chọn **Nâng cao (Advanced)** → **Đi tới ... (không an toàn)** → **Cho phép**.
6. Sao chép **URL ứng dụng web** (có dạng `https://script.google.com/macros/s/AKfycb.../exec`).

---

## BƯỚC 2: GẮN URL VÀO TỆP HTML (10 GIÂY)
1. Mở tệp `Cong_Hoc_Tap_Luyen_De_Hoa_10_KNTT.html` bằng Notepad / VS Code.
2. Tìm dòng:
   ```js
   const GOOGLE_SHEET_WEBAPP_URL = "";
   ```
3. Dán URL vừa sao chép vào giữa hai dấu ngoặc kép rồi lưu lại:
   ```js
   const GOOGLE_SHEET_WEBAPP_URL = "https://script.google.com/macros/s/AKfycb.../exec";
   ```
   *(Mở tệp HTML lên kiểm tra: góc trên bên phải thanh thông tin học sinh sẽ tự chuyển sang nhãn xanh **🟢 Đã kết nối Google Sheet GV**).*

---

## BƯỚC 3: NHÚNG LÊN GOOGLE SITES (30 GIÂY — GIỐNG HỆT TRANG MẪU HĐTN11)
1. Truy cập [sites.google.com](https://sites.google.com) → tạo **Trang web trống (Blank site)** → đặt tên (ví dụ: `Hóa học 10 – KNTT | Luyện tập & Luyện đề`).
2. Có thể bấm **Xóa tiêu đề (Delete header)** trên trang chủ để giao diện gọn tối đa như trang mẫu `hdtn11cd4t2`.
3. Ở bảng công cụ bên phải, chọn **Chèn (Insert)** → **Nhúng (Embed)** → chuyển sang tab **Nhúng mã (Embed code)**.
4. Mở tệp `Cong_Hoc_Tap_Luyen_De_Hoa_10_KNTT.html`, bấm `Ctrl + A` rồi `Ctrl + C`, dán toàn bộ vào ô **Nhúng mã** → bấm **Tiếp theo (Next)** → **Chèn (Insert)**.
5. Kéo khung nhúng rộng hết chiều ngang trang và kéo chiều cao khoảng `900 – 1100 px` (hoặc dài hơn để học sinh ít phải cuộn lồng nhau).
6. Bấm **Xuất bản (Publish)** → đặt đuôi đường dẫn đẹp (ví dụ: `hoa10kntt-thpt1bt`) → gửi link hoặc mã QR cho học sinh làm bài!

---

## MẸO MỞ RỘNG BÀI HỌC / ĐỀ LUYỆN SAU NÀY
- Trong tệp HTML, toàn bộ dữ liệu câu hỏi được tách gọn thành 2 mảng ở đầu phần `<script>`:
  - `DATA_BAI_HOC`: thêm bài mới cho **Chế độ 1 (Game theo bài)**.
  - `DATA_DE_THI`: thêm đề mới cho **Chế độ 2 (Luyện đề 3 phần)**.
- Khi muốn thêm bài mới (ví dụ Bài 13, Bài 14, Đề giữa kì 1, Đề cuối kì 1...), thầy chỉ cần gửi yêu cầu cho tôi (hoặc gửi file Word/PDF đề thi sẵn có) để tôi tự động nạp thêm vào đúng file HTML này.
