/**
 * KẾT NỐI FIREBASE SPARK PLAN (MIỄN PHÍ 0Đ) - TÙY CHỌN MỞ RỘNG
 *
 * Website Tiệm Nhà Sóc chạy độc lập 100% không cần backend (đọc menu từ src/data/menu.ts).
 * Khi bạn muốn nâng cấp lên lưu đơn hàng hoặc chỉnh sửa menu trực tuyến qua Firebase Firestore (gói Spark 0đ):
 * 1. Cài đặt SDK: npm install firebase
 * 2. Điền biến môi trường vào file .env.local (dựa theo .env.example)
 * 3. Bỏ comment phần khởi tạo bên dưới.
 */

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);
