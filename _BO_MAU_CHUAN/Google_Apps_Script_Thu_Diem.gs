/**
 * GOOGLE APPS SCRIPT – THU ĐIỂM TỰ ĐỘNG TỪ CỔNG HỌC TẬP & LUYỆN ĐỀ HÓA HỌC 10
 * GV: Nguyễn Văn Thắng – Trường THPT số 1 Bảo Thắng
 *
 * CÁCH CÀI ĐẶT (2 PHÚT):
 * 1. Tạo 1 Google Sheet mới (ví dụ: "Bang_Diem_Hoa_10_KNTT").
 * 2. Vào menu: Tiện ích mở rộng (Extensions) → Apps Script.
 * 3. Xóa mã mặc định, dán toàn bộ đoạn mã này vào → Bấm Lưu (Ctrl + S).
 * 4. Bấm "Triển khai" (Deploy) → "Tạo triển khai mới" (New deployment):
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi với tư cách: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)
 * 5. Bấm Triển khai → Cấp quyền → Sao chép "URL ứng dụng web" (kết thúc bằng /exec).
 * 6. Dán URL đó vào dòng `const GOOGLE_SHEET_WEBAPP_URL = "..."` trong tệp HTML.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000); // Chống ghi đè khi 40–45 học sinh nộp bài cùng lúc

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("KetQua") || ss.insertSheet("KetQua");

    // Tự động tạo dòng tiêu đề nếu trang tính đang trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời gian ghi nhận",
        "Họ và tên",
        "Lớp",
        "Chế độ",
        "Tên bài / Đề luyện",
        "Điểm (thang 10)",
        "Kết quả hiển thị",
        "Chi tiết từng phần",
        "Thời gian làm"
      ]);
      sheet.getRange(1, 1, 1, 9)
        .setFontWeight("bold")
        .setBackground("#0f294a")
        .setFontColor("#ffffff");
      sheet.setFrozenRows(1);
    }

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    sheet.appendRow([
      new Date(),
      data.hoTen || "Chưa nhập tên",
      data.lop || "",
      data.cheDo || "",
      data.tenBai || "",
      data.diemSo !== undefined ? data.diemSo : "",
      data.diemHienThi || "",
      data.chiTiet || "",
      data.thoiGian || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput("Web App thu điểm Hóa học 10 đang hoạt động bình thường!")
    .setMimeType(ContentService.MimeType.TEXT);
}
