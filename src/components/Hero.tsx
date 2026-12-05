import React from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '../data/menu';
import { SITE_CONFIG } from '../data/siteConfig';
import { BotanicalSprig, MascotAvatar } from './BrandArt';

interface HeroProps {
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow }) => {
  return (
    <section
      id="trang-chu"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 bg-caramel-light/85 border border-wood-soft/30 px-4 py-2 rounded-full">
              <BotanicalSprig className="w-5 h-4" />
              <span className="text-xs sm:text-sm font-semibold text-wood">
                {SITE_CONFIG.tagline}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-wood leading-[1.15] tracking-tight">
              {SITE_CONFIG.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-wood/80 leading-relaxed max-w-xl">
              {SITE_CONFIG.heroSubheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#thuc-don"
                className="inline-flex items-center justify-center gap-2 bg-sage hover:bg-sage-dark text-cream font-semibold px-6 py-3.5 rounded-full shadow-soft transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sage"
              >
                <span>Khám phá thực đơn</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOrderNow}
                className="inline-flex items-center justify-center gap-2 bg-cream hover:bg-caramel-light text-wood font-semibold px-6 py-3.5 rounded-full border-2 border-wood-soft/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-wood"
              >
                <span>Đặt món ngay</span>
              </button>
            </div>

            {/* Mascot Welcome Strip */}
            <div className="pt-4 flex items-center gap-4 max-w-md bg-cream-dark/70 border border-wood-soft/20 rounded-2xl p-3.5">
              <MascotAvatar size="md" />
              <div className="text-sm leading-snug">
                <p className="font-bold text-wood flex items-center gap-1.5">
                  <span>Bé Sóc chào bạn!</span>
                  <Sparkles className="w-3.5 h-3.5 text-sage" />
                </p>
                <p className="text-wood/75 mt-0.5">
                  Hơn 40 món trà trái cây, trà sữa 700ml &amp; 1 Lít và 15 loại topping nhà làm.
                </p>
              </div>
            </div>
          </div>

          {/* Right Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2rem] overflow-hidden border-4 border-caramel/70 shadow-soft bg-caramel-light">
              <img
                src={HERO_IMAGE}
                alt="Các món trà trái cây tươi, trà sữa trân châu đường đen và matcha latte tại Tiệm Nhà Sóc"
                className="w-full h-[340px] sm:h-[440px] lg:h-[480px] object-cover"
              />
              {/* Subtle warm bottom badge */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-cream/95 backdrop-blur-sm border border-wood-soft/25 rounded-2xl px-4 py-3 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wider text-sage-dark">
                  Thực đơn mỗi ngày
                </p>
                <p className="text-sm sm:text-base font-bold text-wood mt-0.5">
                  Giá dễ thương chỉ từ 17.000đ – 37.000đ
                </p>
              </div>
            </div>

            {/* Restrained decorative corner frame */}
            <div
              className="hidden sm:block absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-[2rem] border-2 border-dashed border-wood-soft/35"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
