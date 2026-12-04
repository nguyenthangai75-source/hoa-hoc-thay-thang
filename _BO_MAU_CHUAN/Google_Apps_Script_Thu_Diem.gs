/**
 * GOOGLE APPS SCRIPT PRO – THU ĐIỂM & PHÂN TÍCH LỚP TỰ ĐỘNG
 * HÓA HỌC THẦY THẮNG • Trường THPT số 1 Bảo Thắng
 *
 * CÁCH CÀI ĐẶT (2 PHÚT – LÀM 1 LẦN DÙNG CẢ NĂM):
 * 1. Tạo 1 Google Sheet mới (ví dụ: "Bang_Diem_Hoa_Hoc_Thay_Thang").
 * 2. Vào menu: Tiện ích mở rộng (Extensions) → Apps Script.
 * 3. Xóa mã mặc định, dán toàn bộ đoạn mã này vào → Bấm Lưu (Ctrl + S).
 * 4. Bấm "Triển khai" (Deploy) → "Tạo triển khai mới" (New deployment):
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi với tư cách: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)
 * 5. Bấm Triển khai → Cấp quyền → Sao chép "URL ứng dụng web" (kết thúc bằng /exec).
 * 6. Dán URL đó vào "google_sheet_webapp_url" trong file web_config.json rồi chạy dong_bo_web_github.ps1.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000); // Chống ghi đè khi 40–45 học sinh nộp bài cùng lúc

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("KetQua") || ss.insertSheet("KetQua");

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời gian nộp",
        "Họ và tên",
        "Lớp",
        "Chế độ",
        "Tên bài / Đề luyện",
        "Tổng điểm",
        "Điểm P.I",
        "Điểm P.II",
        "Điểm P.III",
        "Chi tiết",
        "Các câu làm sai",
        "Thời gian làm"
      ]);
      sheet.getRange(1, 1, 1, 12)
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
      data.diemSo !== undefined ? Number(data.diemSo) : "",
      data.diemP1 !== undefined ? Number(data.diemP1) : "",
      data.diemP2 !== undefined ? Number(data.diemP2) : "",
      data.diemP3 !== undefined ? Number(data.diemP3) : "",
      data.chiTiet || "",
      data.cauSai || "",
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

/**
 * API đọc dữ liệu tổng hợp & phân tích cho Dashboard Giáo viên (thong_ke_gv.html)
 * Hỗ trợ: ?action=summary
 */
function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "status";
    if (action !== "summary") {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "ok", message: "Web App thu điểm & phân tích Hóa học Thầy Thắng đang hoạt động!" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("KetQua");
    if (!sheet || sheet.getLastRow() <= 1) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "ok", rows: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, 12).getValues();
    var rows = values.map(function (r) {
      return {
        ngayGio: r[0] ? Utilities.formatDate(new Date(r[0]), Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm") : "",
        hoTen: String(r[1] || ""),
        lop: String(r[2] || ""),
        cheDo: String(r[3] || ""),
        tenBai: String(r[4] || ""),
        diemSo: Number(r[5] || 0),
        diemP1: r[6] !== "" ? Number(r[6]) : null,
        diemP2: r[7] !== "" ? Number(r[7]) : null,
        diemP3: r[8] !== "" ? Number(r[8]) : null,
        chiTiet: String(r[9] || ""),
        cauSai: String(r[10] || ""),
        thoiGian: String(r[11] || "")
      };
    });

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok", rows: rows }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
