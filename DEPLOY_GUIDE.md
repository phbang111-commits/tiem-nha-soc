# Hướng Dẫn Xuất Bản Website Tiệm Nhà Sóc — 100% Miễn Phí (0đ)

Hướng dẫn từng bước để đưa website từ máy tính của bạn lên Internet hoàn toàn miễn phí, không cần thẻ tín dụng.

---

## Bước 1 & Bước 2: Chạy và kiểm thử trên Local

Mở terminal trong thư mục `tiem-nha-soc`:

```bash
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ hiển thị (thường là `http://localhost:5173`).
- Chỉnh sửa SĐT, Zalo, Facebook, địa chỉ, giờ mở cửa tại: `src/data/siteConfig.ts`
- Chỉnh sửa tên món, giá, topping tại: `src/data/menu.ts`
- Thay ảnh thật của quán bằng cách chép ảnh vào thư mục `public/images/` và cập nhật đường dẫn trong `src/data/menu.ts`.

---

## Bước 3: Đẩy mã nguồn lên GitHub (Miễn phí 0đ)

1. Đăng ký/đăng nhập tại [github.com](https://github.com) và tạo một Repository mới tên `tiem-nha-soc` (chọn **Public** hoặc **Private** đều miễn phí).
2. Chạy các lệnh sau trong thư mục dự án:

```bash
git init
git add .
git commit -m "Khoi tao website Tiem Nha Soc"
git branch -M main
git remote add origin https://github.com/<ten-github-cua-ban>/tiem-nha-soc.git
git push -u origin main
```

---

## Bước 4: Lưu trữ Database & Hình ảnh/Video (Miễn phí 0đ, không cần thẻ)

- **Hình ảnh website (menu, banner, mascot)**: Đã nằm sẵn trong `public/images/`, tự động đẩy lên GitHub và phân phối qua CDN toàn cầu miễn phí của Vercel (100GB băng thông/tháng).
- **Database (nếu muốn lưu đơn hàng / đánh giá / sửa menu online)**:
  1. Vào [console.firebase.google.com](https://console.firebase.google.com) -> Tạo dự án mới (gói **Spark Plan — Miễn phí 0đ**).
  2. Bật **Cloud Firestore** (miễn phí 1 GiB lưu trữ, 50.000 lượt đọc/ngày).
  3. Lấy cấu hình Web App Firebase và dán vào file `.env.local` (theo mẫu `.env.example`), sau đó cũng thêm các biến `VITE_FIREBASE_*` đó vào phần **Environment Variables** trên Vercel.
- **Nếu sau này cần lưu nhiều video/âm thanh dung lượng lớn (0đ, không cần thẻ)**:
  - Dùng **Cloudinary Free** (25GB miễn phí) hoặc **Supabase Storage Free** (1GB miễn phí) thay cho Firebase Storage (vì Firebase Storage hiện yêu cầu nâng lên gói Blaze có gắn thẻ).

---

## Bước 5: Tạo tên miền miễn phí trên Vercel App (0đ)

1. Truy cập [vercel.com](https://vercel.com) và đăng nhập bằng tài khoản **GitHub** của bạn (chọn gói **Hobby — Free**).
2. Bấm **Add New... -> Project** -> Chọn kho `tiem-nha-soc`.
3. Vercel tự nhận diện **Framework Preset: Vite** (`npm run build`, thư mục output `dist`).
4. Bấm **Deploy** -> Sau ~1 phút bạn sẽ có ngay tên miền miễn phí dạng:
   `https://tiem-nha-soc.vercel.app` (kèm chứng chỉ HTTPS tự động).
5. Từ nay về sau, mỗi khi bạn sửa giá/ảnh và chạy `git push`, Vercel sẽ **tự động cập nhật website** sau vài chục giây!
