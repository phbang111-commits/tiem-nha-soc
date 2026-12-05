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
      <div className="relative w-full bg-[#F6EFE0] border-b border-wood-soft/20 py-2 sm:py-3">
        <div className="max-w-4xl mx-auto relative flex justify-center">
          {/* Soft side fades so the banner blends seamlessly across wide screens */}
          <div
            className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F6EFE0] to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F6EFE0] to-transparent z-10"
            aria-hidden="true"
          />

          <img
            src={HERO_IMAGE}
            alt="Banner chính thức Trà trái cây tươi Nhà Sóc — Tươi ngon mỗi ngày, uống là mê!"
            className="h-auto max-h-[340px] sm:max-h-[400px] lg:max-h-[430px] w-auto max-w-full object-contain block mx-auto"
          />
        </div>
      </div>

      {/* Overlapping Welcome & CTA Bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 sm:-mt-10 relative z-20 pb-14 sm:pb-16">
        <div className="paper-surface rounded-3xl p-6 sm:p-8 shadow-soft border border-caramel/80">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-sage-light/85 border border-sage/25 px-3.5 py-1 rounded-full">
                <BotanicalSprig className="w-4 h-3.5" />
                <span className="text-xs font-bold text-sage-dark">
                  {SITE_CONFIG.tagline}
                </span>
                <Sparkles className="w-3.5 h-3.5 text-sage-dark" />
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-wood tracking-tight leading-tight">
                {SITE_CONFIG.heroHeadline}
              </h1>

              <p className="text-sm sm:text-base text-wood/80 leading-relaxed">
                {SITE_CONFIG.heroSubheadline}
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap lg:flex-col items-stretch gap-3 shrink-0">
              <a
                href="#thuc-don"
                className="inline-flex items-center justify-center gap-2 bg-sage hover:bg-sage-dark text-cream font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sage"
              >
                <span>Khám phá thực đơn</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOrderNow}
                className="inline-flex items-center justify-center gap-2 bg-cream hover:bg-caramel-light text-wood font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full border-2 border-wood-soft/45 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-wood"
              >
                <span>Đặt món ngay</span>
              </button>
            </div>
          </div>

          {/* Quick Trust Strip */}
          <div className="mt-6 pt-5 border-t border-wood-soft/15 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-cream-dark/50 rounded-2xl py-2.5 px-3">
              <p className="text-sm sm:text-base font-extrabold text-wood">40+ món</p>
              <p className="text-xs text-wood-soft">Trà tươi, Trà sữa, Matcha</p>
            </div>
            <div className="bg-cream-dark/50 rounded-2xl py-2.5 px-3">
              <p className="text-sm sm:text-base font-extrabold text-wood">17k – 37k</p>
              <p className="text-xs text-wood-soft">Giá dễ thương mỗi ngày</p>
            </div>
            <div className="bg-cream-dark/50 rounded-2xl py-2.5 px-3">
              <p className="text-sm sm:text-base font-extrabold text-wood">700ml &amp; 1 Lít</p>
              <p className="text-xs text-wood-soft">Uống đã khát cực hời</p>
            </div>
            <div className="bg-cream-dark/50 rounded-2xl py-2.5 px-3">
              <p className="text-sm sm:text-base font-extrabold text-wood">15 Topping</p>
              <p className="text-xs text-wood-soft">Chỉ từ 5.000đ / phần</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
