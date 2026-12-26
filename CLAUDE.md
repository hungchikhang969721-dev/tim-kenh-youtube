# Tìm Kênh YouTube: ghi chú cho Claude

Trả lời bằng tiếng Việt, ngắn gọn. Người dùng không biết code.

## Yêu cầu cố định của người dùng
- **Phải hỏi và được đồng ý trước khi xuất bản mới** (đưa lên `main`).
- Miễn phí hoàn toàn: không dùng dịch vụ hay API trả phí, chỉ dùng khóa YouTube Data API.
- Dán link bất kỳ + "Từ khóa tổng" (bắt buộc) thì phải tìm được kênh cùng chủ đề. Không cố định một chủ đề.
- Không hiện danh sách kênh bị loại.
- **Không dùng số sub để lọc, chia nhóm hay xếp hạng**, chỉ hiện để tham khảo. Đánh giá bằng lượt view và nhịp đăng (`viewStats`, `viewScore`, `judge`).
- Loại kênh nghỉ đăng quá 60 ngày hoặc từ 60 ngày mới có 1 video (lấy số nhỏ hơn giữa trung bình và trung vị). Ưu tiên không bỏ sót kênh tiềm năng.
- Mặc định rút từ 10 kênh thật (`tests/kenh-that.js`): 365 ngày, video 8-75 phút, nổ từ 100.000 view, ít nhất 2 video nổ và 10% số video, lần gần nhất trong 180 ngày. 🌱 chớm nổi: từ 20.000 view và 5 lần view thường.
- 3 nhóm theo view thường (trung vị): cao từ 1 triệu, vừa từ 100.000, thấp; mỗi nhóm 5 kênh, thiếu thì để thiếu. Thêm tối đa 5 kênh "cần xem lại" khi chưa chắc chủ đề.
- ⭐ = video nổ và từ 1,5 lần view thường. Câu tìm ưu tiên chủ đề của video nổ (`breakouts`, `searchWords`), không theo số lần lặp.
- Tìm kênh đi từ một chủ đề cụ thể (link), Xu hướng quét từ chủ đề tổng quan; **cả hai phải dùng chung tiêu chí và cùng một bảng kết quả** (`readFields`, `judge`, `toRow`, `pickGroups`). Sửa tiêu chí thì sửa ở phần chung.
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
