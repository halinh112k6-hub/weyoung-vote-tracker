# WeYoung Vote Tracker — deploy public

Dashboard theo dõi Mason Nguyễn, CỔ ĐÔNG và BÁCK TOGETHER cùng Top 3 của từng hạng mục.

## Cách tạo link công khai bằng Vercel

1. Giải nén file ZIP này trên máy tính.
2. Đăng nhập hoặc tạo tài khoản tại https://vercel.com/
3. Tạo một repository GitHub mới và tải toàn bộ nội dung thư mục này lên repository (có thể dùng GitHub web: Add file → Upload files).
4. Trên Vercel chọn **Add New → Project**, kết nối GitHub và chọn repository vừa tạo.
5. Nhấn **Deploy**. Không cần chỉnh Build Command hay Output Directory.
6. Sau khi deploy thành công, Vercel cấp một URL dạng `https://ten-du-an.vercel.app`. Gửi link đó cho mọi người.

## Kiểm tra API sau khi deploy

Mở đường dẫn `https://TEN-DU-AN.vercel.app/api/votes?award=26`.
Nếu trả về JSON có `"ok": true`, dashboard có thể lấy dữ liệu hạng mục đó.

## Lưu ý

- Dashboard tự cập nhật mỗi 30 giây.
- API proxy chạy ở phía máy chủ Vercel để tránh lỗi CORS của trình duyệt.
- Đây là dự án cộng đồng, không phải website chính thức của WeYoung.
- Nếu API nguồn thay đổi, giới hạn truy cập hoặc từ chối request từ máy chủ Vercel, cần cập nhật API proxy.
