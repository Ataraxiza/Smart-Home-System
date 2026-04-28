Cấu hình node và npm chắc chắn sẽ chạy được code trong file zip:
node 24.9.0
npm 11.6.0

Các bước để chạy web từ file zip trên Windows:
1. Giải nén file zip, mở ra sẽ thấy 2 thư mục client và server
2. Vào thư mục client và mở terminal tại vị trí này. Chạy lệnh npm install.
3. Vào thư mục server và mở terminal tại vị trí này. Chạy lệnh npm install.
4. Tạo một Mongodb local. Thực hiện theo video ở đường dẫn này nếu không biết cách tạo (hệ điều hành Windows):
https://www.youtube.com/watch?v=ahML7nlaMAc
5. Vào thư mục server và mở file .env sẽ thấy có 2 biến môi trường:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smarthome
6. Biến PORT ta giữ nguyên. Với MONGO_URI, ta thay giá trị của biến này URI của local database vừa tạo.
Nếu database vừa tạo đặt tên là smarthome và sử dụng cấu hình cổng mặc định của mongodb thì không cần phải chỉnh sửa gì.
7. Vào thư mục client và mở terminal tại vị trí này. Chạy lệnh npm run dev.
8. Vào thư mục server và mở terminal tại vị trí này. Chạy lệnh npm run dev.
9. Dùng trình duyệt và truy cập vào đường dẫn localhost hiển thị trên terminal của thư mục client: http://localhost:5173/
10. Giao diện ứng dụng web của smarthome hiện ra, chạy dự án thành công.
