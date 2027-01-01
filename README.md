# auth-demo

Bài thực tập tuần 1: đăng nhập với DummyJSON bằng Next.js.

## Cách chạy
1. Cài Node.js 20.9 trở lên
2. npm install
3. npm run dev
4. Mở http://localhost:3000/login (tài khoản thử: emilys / emilyspass)

## Cấu trúc chính
- app/layout.tsx: khung chung của các trang
- app/page.tsx: trang chủ
- app/login/page.tsx: trang đăng nhập
- app/profile/page.tsx: trang thông tin người dùng
- public/: file tĩnh

## Luồng xác thực
1. Gửi username, password tới POST /auth/login
2. Nhận accessToken, refreshToken và lưu vào localStorage
3. Gọi GET /auth/me kèm header Authorization: Bearer <accessToken>
4. Đăng xuất: xóa token, quay về /login

## Lỗi đã gặp và cách sửa
- Không chạy được npm, npx: máy chỉ có file node.exe, cần cài Node.js đầy đủ
- "The default export is not a React Component": file page.tsx chưa lưu
- git nhận cả thư mục người dùng làm kho: chạy git init trong thư mục dự án

## Hạn chế
- Token lưu trong localStorage chỉ phù hợp để học
- Chưa tự làm mới token bằng /auth/refresh