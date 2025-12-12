## Giới Thiệu
Ứng dụng quản lý khoá học LMS được xây dựng bằng Next.js App Router, Ant Design và MockAPI
 Project bao gồm các chức năng: Đăng Nhập, Bảo vệ Route (Auth Guard) và CRUD khóa học

 ## Công nghệ sử dụng
 - Framework: Next.js 14 (App Router), TypeScriptTypeScript
 - UI Library:  Ant Design, TailwindCSSTailwindCSS
 - State Management: Zustand
 - API: Axios + MockAPI
 - Deployment: VercelVercel

 ## Cách dạy Project
 1. CLone dự án về đám mây - git clone 
 2. Chạy 'npm install' để cài đặt thư viện
 3. Chạy 'npm run dev' để khởi động dự án
 4. Tài khoản demo:
    - Username: kminchelle
    - Password: 0lelplR

## Các chức năng đã hoàn thành
    1. Authencation
        * Đăng nhập (Validation form, Disable nút khi lỗi).
        * Chuyển hướng người dùng sau khi login.
    2. Route Guard (Bảo vệ Route)
        * Chặn truy cập trái phép vào trang /courses nếu chưa login.
        * Tự động đá về trang Login.
    3. Quản lý Khóa học
        * Hiển thị danh sách dạng Bảng (Table) có phân trang.
        * Tìm kiếm khóa học theo tên.
        * Thêm mới khóa học (Create).
        * Cập nhật thông tin khóa học (Update).
        * Xóa khóa học (Delete).