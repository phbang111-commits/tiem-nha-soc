import React from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '../data/menu';
import { SITE_CONFIG } from '../data/siteConfig';
import { BotanicalSprig } from './BrandArt';

interface HeroProps {
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow }) => {
  return (
    <section id="trang-chu" className="relative overflow-hidden">
      {/* Full-width Flagship Banner right below Header */}
      <div className="relative w-full bg-[#F6EFE0] border-b border-wood-soft/20">
        <div className="max-w-6xl mx-auto relative">
          {/* Soft side fades so the banner blends seamlessly across wide screens */}
          <div
            className="hidden xl:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F6EFE0] to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="hidden xl:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F6EFE0] to-transparent z-10"
            aria-hidden="true"
          />

          <img
            src={HERO_IMAGE}
            alt="Banner chính thức Trà trái cây tươi Nhà Sóc — Tươi ngon mỗi ngày, uống là mê!"
            className="w-full max-h-[380px] object-contain sm:object-cover object-center block mx-auto"
          />
        </div>
      </div>

      {/* Overlapping Welcome & CTA Bar */}
      <div className="bg-gradient-to-br from-[#FAF4EB] via-[#F4E3CE] to-[#EED6BC] pb-14 sm:pb-16 pt-8 sm:pt-10 border-b border-caramel">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Heading + White Promo Callout */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#E8DACB] px-3.5 py-1.5 rounded-full">
                <BotanicalSprig className="w-4 h-3.5" />
                <span className="text-xs font-bold text-wood">
                  {SITE_CONFIG.tagline}
                </span>
                <Sparkles className="w-3.5 h-3.5 text-sage" />
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-wood tracking-tight leading-tight">
                {SITE_CONFIG.heroHeadline}
              </h1>

              <p className="text-sm sm:text-base text-wood-soft leading-relaxed">
                {SITE_CONFIG.heroSubheadline}
              </p>

              {/* White Highlight Strip with dark brown left accent (matching reference style) */}
              <div className="bg-white rounded-2xl p-4 border border-caramel border-l-4 border-l-sage shadow-card flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-wood">
                    Giá dễ thương chỉ từ 17.000đ – 37.000đ
                  </p>
                  <p className="text-xs text-wood-soft mt-0.5">
                    40+ món trà trái cây tươi, trà sữa 700ml &amp; 1 Lít, cùng 15 loại topping.
                  </p>
                </div>
                <a
                  href="#thuc-don"
                  className="inline-flex items-center gap-1.5 bg-sage hover:bg-sage-dark text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>Xem thực đơn</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Dark Espresso Card (matching reference style) */}
            <div className="lg:col-span-5 bg-[#5C361A] text-white rounded-3xl p-6 shadow-soft space-y-4">
              <div className="bg-white/10 rounded-2xl p-4 text-center space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#EBD6C0]">
                  Tiệm Nhà Sóc
                </p>
                <p className="text-lg font-extrabold text-white">
                  Trà Trái Cây Tươi &amp; Trà Sữa
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold">
                <span className="bg-white/15 px-3 py-1.5 rounded-full">Size 700ml &amp; 1 Lít</span>
                <span className="bg-white/15 px-3 py-1.5 rounded-full">15 loại Topping</span>
                <span className="bg-white/15 px-3 py-1.5 rounded-full">Pha mới mỗi ly</span>
              </div>

              <button
                type="button"
                onClick={onOrderNow}
                className="w-full bg-white hover:bg-[#F6ECE1] text-[#5C361A] font-bold text-sm py-3 px-5 rounded-xl transition-colors"
              >
                Đặt món ngay
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
