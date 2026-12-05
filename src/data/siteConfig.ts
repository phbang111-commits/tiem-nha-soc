/**
 * CẤU HÌNH THÔNG TIN TIỆM NHÀ SÓC
 * Chủ quán chỉ cần sửa các thông tin trong file này để cập nhật toàn bộ website.
 */

export const SITE_CONFIG = {
  brandName: 'Tiệm Nhà Sóc',
  shortName: 'Nhà Sóc',
  tagline: 'Tươi ngon mỗi ngày – Uống là mê!',
  heroHeadline: 'Một chút tươi mát, một ngày thêm vui',
  heroSubheadline:
    'Từ những ly trà trái cây tươi mát lành đến trà sữa béo thơm, matcha thanh dịu — Nhà Sóc pha chế tỉ mỉ mỗi ngày để bạn nạp lại năng lượng ngọt ngào.',

  // Thông tin liên hệ (Điền thông tin thật của quán vào đây)
  contact: {
    phoneDisplay: '09XX XXX XXX (Cập nhật số điện thoại)',
    phoneHref: 'tel:0900000000',
    zaloUrl: 'https://zalo.me/0900000000',
    zaloLabel: 'Zalo Tiệm Nhà Sóc (Cập nhật link Zalo)',
    facebookUrl: 'https://facebook.com/tiemnhasoc',
    facebookLabel: 'Fanpage Tiệm Nhà Sóc (Cập nhật link Facebook)',
    messengerUrl: 'https://m.me/tiemnhasoc',
    address: '[Cập nhật địa chỉ xe trà – ví dụ: Số ..., Đường ..., Quận ..., TP. ...]',
    openingHours: '[Cập nhật giờ mở cửa – ví dụ: 08:00 – 22:00 mỗi ngày]',
    googleMapsUrl: 'https://maps.google.com/?q=Tiem+Nha+Soc',
    googleMapsEmbedNote: 'Chủ quán dán link Google Maps thật của xe trà vào src/data/siteConfig.ts',
  },

  // Kênh đặt hàng mặc định khi bấm nút "Đặt món"
  // Hỗ trợ: 'zalo' | 'phone' | 'messenger'
  defaultOrderChannel: 'zalo' as 'zalo' | 'phone' | 'messenger',

  // Danh sách ưu đãi hiển thị trên trang (Dễ dàng thêm/sửa/ẩn)
  offers: [
    {
      id: 'offer-size-1l',
      tag: 'Tiết kiệm hơn',
      title: 'Lên size 1 Lít siêu đã khát',
      description:
        'Các dòng Trà sữa & Hồng trà đều có lựa chọn size 1 Lít cực hời, thích hợp để nhâm nhi cả buổi hoặc chia sẻ cùng bạn bè.',
      highlight: 'Chỉ từ 25.000đ – 37.000đ',
    },
    {
      id: 'offer-full-topping',
      tag: 'Được yêu thích',
      title: 'Combo Full Topping & 5 Loại Topping',
      description:
        'Trà sữa truyền thống, Thái xanh, Lục trà sữa Full Topping và Hồng trà 5 loại topping — đầy ắp vị ngon trong một ly.',
      highlight: 'Từ 25.000đ / ly 700ml',
    },
    {
      id: 'offer-custom',
      tag: 'Tùy chỉnh theo gu',
      title: 'Thêm Topping chuẩn vị nhà làm',
      description:
        'Hơn 15 loại topping đa dạng từ Trân châu hoàng kim, Củ năng giòn sần sật đến Khúc bạch phô mai tươi và Kem cheese béo mịn.',
      highlight: 'Chỉ từ 5.000đ / phần',
    },
  ],
};
