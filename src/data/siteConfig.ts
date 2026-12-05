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

  // Thông tin liên hệ chính thức của Tiệm Nhà Sóc
  contact: {
    phoneDisplay: '0345 823 491',
    phoneHref: 'tel:0345823491',
    zaloUrl: 'https://zalo.me/0345823491',
    zaloLabel: 'Zalo Tiệm Nhà Sóc (0345 823 491)',
    facebookUrl: 'https://facebook.com/tiemnhasoc',
    facebookLabel: 'Fanpage Tiệm Nhà Sóc',
    messengerUrl: 'https://m.me/tiemnhasoc',
    address: '13/1A Tiền Lân 2, Xã Bà Điểm, TP. Hồ Chí Minh',
    openingHours: '16h30 – 23h00 mỗi ngày',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=13%2F1A+Ti%E1%BB%81n+L%C3%A2n+2%2C+X%C3%A3+B%C3%A0+%C4%90i%E1%BB%83m%2C+TP.+H%E1%BB%93+Ch%C3%AD+Minh',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=13%2F1A+Ti%E1%BB%81n+L%C3%A2n+2%2C+X%C3%A3+B%C3%A0+%C4%90i%E1%BB%83m%2C+TP.+H%E1%BB%93+Ch%C3%AD+Minh&output=embed',
  },

  // Kênh đặt hàng mặc định khi bấm nút "Đặt món"
  // Hỗ trợ: 'zalo' | 'phone' | 'messenger'
  defaultOrderChannel: 'phone' as 'zalo' | 'phone' | 'messenger',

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
