# Tìm Kênh YouTube

Công cụ tìm kênh YouTube có video dài đột biến, dùng cho mọi chủ đề. Cần có khóa YouTube Data API của riêng bạn.

## Tải về

- **Windows 10/11:** mở [TimKenhYouTube-Nhe-23b.exe](TimKenhYouTube-Nhe-23b.exe), bấm **Download raw file**. App chạy bằng Microsoft Edge hoặc Chrome có sẵn trên máy.
- **Mọi máy tính:** mở [tim-kenh-youtube.html](tim-kenh-youtube.html), bấm **Download raw file**, rồi mở file bằng Chrome hoặc Edge.

Bộ cài chưa có chữ ký số nên Windows có thể cảnh báo.

## Khóa API

Dán khóa trong mục **Cài đặt và khóa API** của app. Khóa chỉ lưu trên máy bạn. Đừng đưa khóa lên kho này.

## Mã nguồn

- `tim-kenh-youtube.html`: toàn bộ công cụ
- `src/bo-cai-nhe`: bộ cài nhẹ. Tạo lại bằng `makensis installer.nsi` trong thư mục này (NSIS 3)
- `src/app-electron`: bản Electron chạy riêng. Chép `tim-kenh-youtube.html` vào đây thành `index.html`, chạy `npm ci`, rồi `npx electron-builder --win dir --x64` và `makensis installer.nsi`
