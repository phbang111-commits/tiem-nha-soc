import React from 'react';
import { STORY_IMAGE } from '../data/menu';
import { BotanicalSprig, MascotAvatar } from './BrandArt';

const HIGHLIGHTS = [
  {
    iconImg: '/images/icon-cam.jpg',
    iconAlt: 'Minh họa lát cam tươi',
    title: 'Trái cây tươi mát',
    description:
      'Những ly trà xoài chanh dây, mãng cầu, dâu, vải, quýt tươi được chuẩn bị gọn gàng để giữ vị thanh mát tự nhiên.',
    outerBorder: 'border-[#E09145]',
    innerBorder: 'border-[#E09145]/60',
    shadowColor: 'shadow-[5px_5px_0px_#FAD9B8]',
    badgeBg: 'border-[#E09145]/70',
  },
  {
    iconImg: '/images/icon-nho.jpg',
    iconAlt: 'Minh họa chùm nho',
    title: 'Thực đơn phong phú',
    description:
      'Đủ lựa chọn từ trà trái cây, trà sữa 700ml & 1 Lít, matcha latte, hồng trà, soda, sữa chua đến 15 loại topping.',
    outerBorder: 'border-[#A688C4]',
    innerBorder: 'border-[#A688C4]/60',
    shadowColor: 'shadow-[5px_5px_0px_#E6D9F2]',
    badgeBg: 'border-[#A688C4]/70',
  },
  {
    iconImg: '/images/icon-dao.jpg',
    iconAlt: 'Minh họa trái đào',
    title: 'Dễ uống mỗi ngày',
    description:
      'Hương vị hài hòa, giá cả gần gũi chỉ từ 17.000đ, hợp gu học sinh, sinh viên và dân văn phòng.',
    outerBorder: 'border-[#E38D9B]',
    innerBorder: 'border-[#E38D9B]/60',
    shadowColor: 'shadow-[5px_5px_0px_#FADADD]',
    badgeBg: 'border-[#E38D9B]/70',
  },
  {
    iconImg: '/images/icon-chanh.jpg',
    iconAlt: 'Minh họa chanh vàng',
    title: 'Phục vụ thân thiện',
    description:
      'Từng ly nước được pha chế cẩn thận theo đúng độ ngọt, lượng đá bạn thích với nụ cười ấm áp tại xe trà Nhà Sóc.',
    outerBorder: 'border-[#DFB43B]',
    innerBorder: 'border-[#DFB43B]/65',
    shadowColor: 'shadow-[5px_5px_0px_#F9EBB8]',
    badgeBg: 'border-[#DFB43B]/75',
  },
];

export const BrandStory: React.FC = () => {
  return (
    <section
      id="ve-nha-soc"
      className="py-16 sm:py-24 bg-white border-y border-wood-soft/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-[2rem] overflow-hidden border-4 border-cream shadow-soft bg-caramel-light">
              <img
                src={STORY_IMAGE}
                alt="Không gian pha chế ấm áp của Tiệm Nhà Sóc"
                loading="lazy"
                className="w-full h-[320px] sm:h-[380px] object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -right-3 sm:right-5 bg-cream border border-caramel rounded-2xl p-3.5 shadow-card flex items-center gap-3">
              <MascotAvatar size="sm" />
              <div>
                <p className="text-xs font-extrabold text-wood">Tiệm Nhà Sóc</p>
                <p className="text-[11px] text-sage-dark font-semibold">
                  Tươi ngon mỗi ngày
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-sage-dark font-semibold text-sm">
              <BotanicalSprig className="w-5 h-4" />
              <span>Câu chuyện thương hiệu</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-wood tracking-tight leading-tight">
              Góc nhỏ mát lành mang tên Nhà Sóc
            </h2>

            <div className="space-y-4 text-wood/80 leading-relaxed text-sm sm:text-base">
              <p>
                <strong>Tiệm Nhà Sóc</strong> bắt đầu từ mong muốn thật giản dị: tạo nên một
                xe trà – trà sữa nhỏ xinh, gần gũi, nơi ai ghé qua giữa ngày nắng cũng tìm thấy
                một ly nước mát lành, tròn vị và giá cả nhẹ nhàng.
              </p>
              <p>
                Dù là buổi trưa cần một ly <em>Trà xoài chanh dây</em> chua ngọt giải khát,
                buổi chiều muốn nhâm nhi <em>Trà sữa truyền thống full topping</em> cùng bạn bè,
                hay một chút béo dịu từ <em>Matcha latte kem muối</em>, Nhà Sóc luôn chăm chút
                từng công đoạn để bạn thưởng thức trọn vẹn nhất.
              </p>
            </div>
          </div>
        </div>

        {/* Brand Highlights with Hand-Drawn Fruit Frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className={`relative doodle-grid-bg rounded-[1.5rem] p-2 border-2 ${item.outerBorder} ${item.shadowColor} hover:-translate-y-1 transition-transform`}
            >
              {/* Inner dashed doodle frame */}
              <div
                className={`h-full rounded-[1.15rem] border-2 border-dashed ${item.innerBorder} p-4 sm:p-5 flex flex-col`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl overflow-hidden bg-white border-2 ${item.badgeBg} p-1 shadow-xs mb-3.5 flex items-center justify-center`}
                >
                  <img
                    src={item.iconImg}
                    alt={item.iconAlt}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-base font-extrabold text-wood">{item.title}</h3>
                <p className="text-sm text-wood/80 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
