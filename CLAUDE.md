# Tìm Kênh YouTube: ghi chú cho Claude

Trả lời bằng tiếng Việt, ngắn gọn. Người dùng không biết code.

## Yêu cầu cố định của người dùng
- **Phải hỏi và được đồng ý trước khi xuất bản mới** (đưa lên `main`).
- Miễn phí hoàn toàn: không dùng dịch vụ hay API trả phí, chỉ dùng khóa YouTube Data API.
- Dán link bất kỳ + "Từ khóa tổng" (bắt buộc) thì phải tìm được kênh cùng chủ đề. Không cố định một chủ đề.
- Không hiện danh sách kênh bị loại.
- Mặc định: 365 ngày, kênh lớn không giới hạn sub trên, 45 lượt tìm; chống ăn may chỉ xét 90 ngày gần nhất, kênh lớn nới gấp đôi.
- Kết quả chia 3 nhóm, mặc định 5 kênh lớn + 5 vừa + 5 nhỏ = 15; thiếu nhóm nào thì để thiếu, không lấy nhóm khác bù.
- Mặc định rút từ 8 kênh mẫu thật (`tests/kenh-that.js`): đột biến lớn 500.000 / vừa 300.000 / nhỏ 100.000 view; video 8-75 phút; chống ăn may 10 (nhỏ x1,5, lớn x2).
- ⭐ = đạt mức đột biến và từ 1,5 lần view thường (trung vị) của kênh; chỉ đánh dấu, không dùng để loại kênh.
- Hashtag là đầu mối để suy ra từ khóa và chủ đề liên quan.
- Tiết kiệm token: gom việc vào ít bước, không đọc lại cả file khi không cần.

## Cấu trúc
- `tim-kenh-youtube.html`: toàn bộ app. `<script id="logic">` là phần lõi, script sau là giao diện.
  - `THEMES`, `themeOf`, `themeHit`: hiểu Từ khóa tổng, nhận tiêu đề đúng chủ đề
  - `learnFrom`, `learnHit`: tự học từ lặp lại ở tiêu đề kênh mẫu; `dictHit`: khớp theo từ điển `THEMES`
  - `splitTag`, `tagStats`, `relatedTags`: tách hashtag viết liền, đếm hashtag kênh mẫu, lấy hashtag liên quan giữa chừng để tìm tiếp
  - `similarity`: điểm 0-100 (65 chủ đề tổng, 30 đồ vật trùng, 5 nhóm YouTube)
  - `searchWords`: câu tìm; `runKeywords`: tìm và kiểm kênh; `analyze`: đọc kênh mẫu
- `src/bo-cai-nhe`: bộ cài NSIS, mở HTML bằng Edge. `src/app-electron`: bản Electron, ít dùng.

## Xuất bản
1. Đổi số bản trong HTML (2 chỗ), rồi `./dong-goi.sh <số>` (tự chạy `tests/e2e.js` và `tests/kenh-that-test.js`; cần `apt-get install nsis`).
2. Commit, đẩy `main`, gửi link `https://github.com/hungchikhang969721-dev/tim-kenh-youtube/raw/main/TimKenhYouTube-Nhe-<số>.exe`.

## Đã biết
- Thử nghiệm chỉ dùng dữ liệu giả; chưa thử bộ cài trên Windows trong máy ảo.
- Kênh thật từng bị sai: @welldonetips (chế tạo) ra kênh chạy xe ở Bản 25.
- Ý tưởng để dành: đọc thumbnail bằng mô hình ảnh chạy trên máy người dùng.
