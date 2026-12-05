import { CategoryId, MenuItem, ToppingItem } from '../types/menu';

/**
 * HÌNH ẢNH MÓN UỐNG
 * Chủ quán có thể thay bằng ảnh chụp thật của quán trong thư mục /public/images/
 * (Ví dụ: '/images/tra-xoai-chanh-day.jpg') để hiển thị 100% ảnh thật miễn phí qua GitHub + Vercel.
 */
const IMAGES = {
  fruitTeaCitrus: '/images/cat-fruit-tea.jpg',
  fruitTeaBerry:
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  fruitTeaTropical: '/images/cat-fruit-tea.jpg',
  milkTeaClassic:
    'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=800&q=80',
  milkTeaBrownSugar:
    'https://images.unsplash.com/photo-1627998792088-f8016b438988?auto=format&fit=crop&w=800&q=80',
  milkTeaGreen:
    'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
  matchaLatte:
    'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80',
  matchaCream:
    'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
  hongTra:
    'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=80',
  soda:
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  yogurt:
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
};

export const HERO_IMAGE = '/images/hero-drinks.jpg';

export const STORY_IMAGE =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  note?: string;
}

export const MENU_CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'tra-trai-cay', label: 'Trà trái cây tươi', note: 'Size 700ml' },
  { id: 'tra-sua', label: 'Trà sữa', note: 'Có size 700ml & 1 Lít' },
  { id: 'matcha', label: 'Matcha Latte', note: 'Chỉ có size 700ml' },
  { id: 'hong-tra', label: 'Hồng trà', note: 'Có size 700ml & 1 Lít' },
  { id: 'soda', label: 'Soda', note: 'Chỉ có size 700ml' },
  { id: 'sua-chua', label: 'Sữa chua', note: 'Size 700ml' },
  { id: 'topping', label: 'Topping', note: 'Thêm tùy thích' },
];

/**
 * THỰC ĐƠN CHÍNH THỨC TIỆM NHÀ SÓC
 * Đối chiếu trực tiếp từ bảng giá menu thực tế của quán.
 */
export const MENU_ITEMS: MenuItem[] = [
  // 1. TRÀ TRÁI CÂY TƯƠI
  {
    id: 'tra-xoai-chanh-day',
    name: 'Trà xoài chanh dây',
    category: 'tra-trai-cay',
    price700ml: 27000,
    featured: true,
    badge: 'Bán chạy',
    shortDesc: 'Vị chua ngọt nhiệt đới hài hòa, thanh mát giải nhiệt.',
    image: IMAGES.fruitTeaTropical,
  },
  {
    id: 'tra-mang-cau',
    name: 'Trà mãng cầu',
    category: 'tra-trai-cay',
    price700ml: 30000,
    featured: true,
    badge: 'Yêu thích',
    shortDesc: 'Mãng cầu tươi chua dịu kết hợp nền trà thơm thanh.',
    image: IMAGES.fruitTeaCitrus,
  },
  {
    id: 'tra-khe',
    name: 'Trà khế',
    category: 'tra-trai-cay',
    price700ml: 27000,
    shortDesc: 'Hương vị khế tươi mộc mạc, thanh mát dễ uống.',
    image: IMAGES.fruitTeaCitrus,
  },
  {
    id: 'tra-thom',
    name: 'Trà thơm',
    category: 'tra-trai-cay',
    price700ml: 27000,
    shortDesc: 'Vị thơm chín ngọt dịu, quyện cùng vị trà mát lành.',
    image: IMAGES.fruitTeaTropical,
  },
  {
    id: 'tra-dac-thom',
    name: 'Trà đác thơm',
    category: 'tra-trai-cay',
    price700ml: 27000,
    shortDesc: 'Thơm ngọt thanh đi kèm hạt đác dẻo bùi vui miệng.',
    image: IMAGES.fruitTeaTropical,
  },
  {
    id: 'tra-dao',
    name: 'Trà đào',
    category: 'tra-trai-cay',
    price700ml: 25000,
    shortDesc: 'Hương đào thơm dịu quen thuộc, uống là mê.',
    image: IMAGES.fruitTeaCitrus,
  },
  {
    id: 'tra-vai',
    name: 'Trà vải',
    category: 'tra-trai-cay',
    price700ml: 27000,
    shortDesc: 'Trà thanh kết hợp vải ngâm mọng nước ngọt dịu.',
    image: IMAGES.fruitTeaBerry,
  },
  {
    id: 'tra-dau',
    name: 'Trà dâu',
    category: 'tra-trai-cay',
    price700ml: 30000,
    shortDesc: 'Dâu tươi đỏ mọng, chua ngọt cân bằng, thơm mát.',
    image: IMAGES.fruitTeaBerry,
  },
  {
    id: 'tra-luu',
    name: 'Trà lựu',
    category: 'tra-trai-cay',
    price700ml: 27000,
    shortDesc: 'Sắc đỏ tươi tắn với vị lựu thanh nhẹ, sảng khoái.',
    image: IMAGES.fruitTeaBerry,
  },
  {
    id: 'tra-vai-luu',
    name: 'Trà vải lựu',
    category: 'tra-trai-cay',
    price700ml: 30000,
    badge: 'Món mới',
    shortDesc: 'Sự kết hợp tươi mát giữa vị ngọt của vải và thanh dịu của lựu.',
    image: IMAGES.fruitTeaBerry,
  },
  {
    id: 'tra-quyt',
    name: 'Trà quýt',
    category: 'tra-trai-cay',
    price700ml: 25000,
    badge: 'Món mới',
    shortDesc: 'Hương quýt tươi thơm lừng, chua ngọt dịu nhẹ mỗi ngày.',
    image: IMAGES.fruitTeaCitrus,
  },

  // 2. TRÀ SỮA (700ml | 1 Lít)
  {
    id: 'tra-sua-truyen-thong',
    name: 'Trà sữa truyền thống',
    category: 'tra-sua',
    price700ml: 20000,
    price1L: 30000,
    shortDesc: 'Đậm vị trà, béo thơm vị sữa, công thức quen thuộc nhà Sóc.',
    image: IMAGES.milkTeaClassic,
  },
  {
    id: 'tra-sua-truyen-thong-full-topping',
    name: 'Trà sữa truyền thống full topping',
    category: 'tra-sua',
    price700ml: 27000,
    price1L: 35000,
    featured: true,
    badge: 'Best Seller',
    shortDesc: 'Ly trà sữa đậm đà đi kèm đầy đủ topping nhai cực đã.',
    image: IMAGES.milkTeaClassic,
  },
  {
    id: 'tra-sua-thai-xanh',
    name: 'Trà sữa thái xanh',
    category: 'tra-sua',
    price700ml: 22000,
    price1L: 32000,
    shortDesc: 'Hương trà Thái xanh thơm đặc trưng, ngọt béo vừa phải.',
    image: IMAGES.milkTeaGreen,
  },
  {
    id: 'tra-sua-thai-xanh-full-topping',
    name: 'Trà sữa thái xanh full topping',
    category: 'tra-sua',
    price700ml: 30000,
    price1L: 37000,
    shortDesc: 'Trà sữa Thái xanh mát lành kết hợp trọn bộ topping hấp dẫn.',
    image: IMAGES.milkTeaGreen,
  },
  {
    id: 'tra-sua-gao',
    name: 'Trà sữa gạo',
    category: 'tra-sua',
    price700ml: 25000,
    price1L: 32000,
    shortDesc: 'Thơm thoang thoảng hương gạo rang, bùi béo nhẹ nhàng.',
    image: IMAGES.milkTeaClassic,
  },
  {
    id: 'luc-tra-sua',
    name: 'Lục trà sữa',
    category: 'tra-sua',
    price700ml: 22000,
    price1L: 30000,
    shortDesc: 'Nền lục trà thanh tao hòa quyện lớp sữa mịn màng.',
    image: IMAGES.milkTeaClassic,
  },
  {
    id: 'luc-tra-sua-full-topping',
    name: 'Lục trà sữa full topping',
    category: 'tra-sua',
    price700ml: 30000,
    price1L: 37000,
    shortDesc: 'Lục trà sữa thơm thanh cùng nhiều loại topping phong phú.',
    image: IMAGES.milkTeaClassic,
  },
  {
    id: 'sua-tuoi-tran-chau-duong-den',
    name: 'Sữa tươi trân châu đường đen',
    category: 'tra-sua',
    price700ml: 22000,
    price1L: 32000,
    featured: true,
    badge: 'Yêu thích',
    shortDesc: 'Sữa tươi mát lạnh hòa cùng trân châu đường đen dẻo thơm.',
    image: IMAGES.milkTeaBrownSugar,
  },
  {
    id: 'tra-sua-tran-chau-kem-trung',
    name: 'Trà sữa trân châu kem trứng',
    category: 'tra-sua',
    price700ml: 30000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Lớp kem trứng sánh mịn béo ngậy phủ trên trà sữa trân châu.',
    image: IMAGES.milkTeaBrownSugar,
  },
  {
    id: 'luc-tra-sua-xoai',
    name: 'Lục trà sữa xoài',
    category: 'tra-sua',
    price700ml: 28000,
    sizeNote: 'Size 700ml',
    badge: 'Món mới',
    shortDesc: 'Lục trà sữa béo nhẹ hòa quyện vị xoài chín thơm ngọt.',
    image: IMAGES.fruitTeaTropical,
  },

  // 3. MATCHA / LATTE (Chỉ có size 700ml)
  {
    id: 'matcha-latte',
    name: 'Matcha latte',
    category: 'matcha',
    price700ml: 25000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Matcha thanh thơm kết hợp sữa tươi mịn màng, dễ uống.',
    image: IMAGES.matchaLatte,
  },
  {
    id: 'matcha-latte-kem-muoi',
    name: 'Matcha latte kem muối',
    category: 'matcha',
    price700ml: 27000,
    sizeNote: 'Chỉ có size 700ml',
    featured: true,
    badge: 'Bán chạy',
    shortDesc: 'Matcha đậm vị phủ lớp kem muối mặn ngọt béo ngậy.',
    image: IMAGES.matchaCream,
  },
  {
    id: 'matcha-latte-dau',
    name: 'Matcha latte dâu',
    category: 'matcha',
    price700ml: 30000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Tầng dâu tươi chua ngọt hòa quyện cùng matcha thơm dịu.',
    image: IMAGES.matchaLatte,
  },
  {
    id: 'matcha-latte-xoai',
    name: 'Matcha latte xoài',
    category: 'matcha',
    price700ml: 30000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Vị xoài ngọt thanh kết hợp tinh tế với lớp matcha latte.',
    image: IMAGES.matchaLatte,
  },
  {
    id: 'matcha-latte-viet-quat',
    name: 'Matcha latte việt quất',
    category: 'matcha',
    price700ml: 30000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Việt quất thơm dịu tạo điểm nhấn thú vị cho ly matcha latte.',
    image: IMAGES.matchaCream,
  },

  // 4. HỒNG TRÀ
  {
    id: 'hong-tra-tac',
    name: 'Hồng trà tắc',
    category: 'hong-tra',
    price700ml: 20000,
    price1L: 25000,
    shortDesc: 'Hồng trà đậm vị pha cùng tắc tươi giải khát tức thì.',
    image: IMAGES.hongTra,
  },
  {
    id: 'hong-tra-tran-chau',
    name: 'Hồng trà trân châu',
    category: 'hong-tra',
    price700ml: 17000,
    price1L: 25000,
    shortDesc: 'Hồng trà thanh ngọt kết hợp trân châu dai mềm.',
    image: IMAGES.hongTra,
  },
  {
    id: 'hong-tra-5-loai-topping',
    name: 'Hồng trà 5 loại topping',
    category: 'hong-tra',
    price700ml: 25000,
    price1L: 30000,
    badge: 'Đầy ắp',
    shortDesc: 'Hồng trà mát lạnh đi kèm 5 loại topping đa dạng.',
    image: IMAGES.hongTra,
  },
  {
    id: 'hong-tra-tran-chau-kem-cheese',
    name: 'Hồng trà trân châu kem cheese',
    category: 'hong-tra',
    price700ml: 27000,
    sizeNote: 'Size 700ml',
    shortDesc: 'Hồng trà trân châu phủ lớp kem cheese mặn béo mịn màng.',
    image: IMAGES.hongTra,
  },
  {
    id: 'hong-tra-cu-nang',
    name: 'Hồng trà củ năng',
    category: 'hong-tra',
    price700ml: 22000,
    sizeNote: 'Size 700ml',
    badge: 'Món mới',
    shortDesc: 'Hồng trà thanh mát thêm củ năng giòn sần sật vui miệng.',
    image: IMAGES.hongTra,
  },

  // 5. SODA (Chỉ có size 700ml)
  {
    id: 'soda-dau',
    name: 'Soda dâu',
    category: 'soda',
    price700ml: 25000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Soda có ga mát lạnh quyện hương dâu ngọt dịu.',
    image: IMAGES.soda,
  },
  {
    id: 'soda-viet-quat',
    name: 'Soda việt quất',
    category: 'soda',
    price700ml: 25000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Sảng khoái bùng vị với soda việt quất mát lạnh.',
    image: IMAGES.soda,
  },
  {
    id: 'soda-xoai',
    name: 'Soda xoài',
    category: 'soda',
    price700ml: 25000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Vị xoài nhiệt đới kết hợp bọt ga tươi mát.',
    image: IMAGES.fruitTeaTropical,
  },
  {
    id: 'soda-dao',
    name: 'Soda đào',
    category: 'soda',
    price700ml: 25000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Soda đào thơm dịu, nhẹ nhàng cho ngày nắng.',
    image: IMAGES.fruitTeaCitrus,
  },
  {
    id: 'soda-vai',
    name: 'Soda vải',
    category: 'soda',
    price700ml: 25000,
    sizeNote: 'Chỉ có size 700ml',
    shortDesc: 'Hương vải thanh ngọt hòa cùng soda mát lạnh.',
    image: IMAGES.soda,
  },

  // 6. SỮA CHUA (700ml)
  {
    id: 'sua-chua-dau',
    name: 'Sữa chua dâu',
    category: 'sua-chua',
    price700ml: 30000,
    sizeNote: 'Size 700ml',
    shortDesc: 'Sữa chua sánh mịn quyện sốt dâu chua ngọt tươi tắn.',
    image: IMAGES.yogurt,
  },
  {
    id: 'sua-chua-viet-quat',
    name: 'Sữa chua việt quất',
    category: 'sua-chua',
    price700ml: 30000,
    sizeNote: 'Size 700ml',
    shortDesc: 'Sữa chua mát lạnh cùng hương việt quất thơm dịu.',
    image: IMAGES.yogurt,
  },
  {
    id: 'sua-chua-xoai',
    name: 'Sữa chua xoài',
    category: 'sua-chua',
    price700ml: 30000,
    sizeNote: 'Size 700ml',
    shortDesc: 'Vị xoài chín thơm ngọt kết hợp sữa chua dịu nhẹ.',
    image: IMAGES.yogurt,
  },
  {
    id: 'sua-chua-chanh-day-hat-dac',
    name: 'Sữa chua chanh dây hạt đác',
    category: 'sua-chua',
    price700ml: 30000,
    sizeNote: 'Size 700ml',
    featured: true,
    badge: 'Nên thử',
    shortDesc: 'Chanh dây chua thanh, sữa chua mịn và hạt đác dẻo bùi.',
    image: IMAGES.yogurt,
  },
];

/**
 * DANH SÁCH 15 LOẠI TOPPING THEO MENU NHÀ SÓC
 */
export const TOPPING_ITEMS: ToppingItem[] = [
  { id: 'tran-chau', name: 'Trân châu', price: 5000 },
  { id: 'tran-chau-khong-lo', name: 'Trân châu khổng lồ', price: 7000 },
  { id: 'tran-chau-trang', name: 'Trân châu trắng', price: 5000 },
  { id: 'tc-hoang-kim', name: 'Trân châu hoàng kim', price: 5000 },
  { id: 'pho-mai-vien', name: 'Phô mai viên', price: 5000, unit: '3 viên' },
  { id: 'khuc-bach-trang', name: 'Khúc bạch trắng', price: 10000, unit: '3 viên' },
  { id: 'khuc-bach-pho-mai-tuoi', name: 'Khúc bạch phô mai tươi', price: 10000, unit: '3 viên' },
  { id: 'pudding-trung', name: 'Pudding trứng', price: 7000, unit: '3 viên' },
  { id: 'pudding-socola', name: 'Pudding socola', price: 7000, unit: '3 viên' },
  { id: 'cu-nang', name: 'Củ năng', price: 7000 },
  { id: 'rau-cau-ca-phe', name: 'Rau câu cà phê', price: 5000 },
  { id: 'kem-cheese', name: 'Kem cheese', price: 10000 },
  { id: 'kem-trung', name: 'Kem trứng', price: 10000 },
  { id: 'kem-muoi', name: 'Kem muối', price: 7000 },
  { id: 'trai-cay-them', name: 'Trái cây thêm', price: 7000 },
];

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}

export function getCategoryLabel(categoryId: CategoryId): string {
  return MENU_CATEGORIES.find((c) => c.id === categoryId)?.label ?? '';
}
