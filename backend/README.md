# AI Mock Interview Platform Lite — Backend

Hệ thống API Backend cho nền tảng luyện phỏng vấn giả lập tích hợp AI, được xây dựng bằng **Node.js** và **Express** (ES Modules).

## Công nghệ chính

- **Runtime:** Node.js
- **Framework:** Express 5
- **Dev Tool:** Nodemon

## Cấu trúc thư mục

```text
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── package.json
└── README.md
```

- `config/`: Cấu hình kết nối cơ sở dữ liệu và biến môi trường.
- `routes/`: Định nghĩa các đường dẫn API (endpoints).
- `controllers/`: Tiếp nhận request, điều phối xử lý và trả response.
- `middlewares/`: Kiểm tra xác thực, phân quyền, dữ liệu đầu vào và xử lý lỗi tập trung.
- `models/`: Định nghĩa cấu trúc dữ liệu và tương tác với Database.
- `utils/`: Các hàm tiện ích dùng chung (mã hóa, định dạng dữ liệu...).
- `app.js`: Khởi tạo ứng dụng Express và gắn kết middlewares, routes.
- `server.js`: Điểm khởi chạy HTTP server lắng nghe kết nối.

## Cài đặt & Khởi chạy

Di chuyển vào thư mục `backend` và cài đặt thư viện:

```bash
cd backend
npm install
```

Tạo file `.env` tại thư mục `backend/` dựa trên `.env.example` (nếu có):

```env
PORT=3000
```

Chạy server ở chế độ phát triển (tự động khởi động lại khi lưu file):

```bash
npm run dev
```
