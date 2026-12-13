import React from 'react';
import { Plus } from 'lucide-react';
import { MENU_ITEMS, formatVnd } from '../data/menu';
import { MenuItem } from '../types/menu';
import { BotanicalSprig } from './BrandArt';

interface FeaturedMenuProps {
  onSelectProduct: (item: MenuItem) => void;
}

export const FeaturedMenu: React.FC<FeaturedMenuProps> = ({ onSelectProduct }) => {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured);

  return (
    <section className="py-10 sm:py-12 bg-cream-dark/45 border-y border-caramel/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-sage-dark font-semibold text-xs sm:text-sm mb-1">
              <BotanicalSprig className="w-5 h-4" />
              <span>Gợi ý từ Nhà Sóc</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-wood tracking-tight">
              Món Nổi Bật Được Yêu Thích
            </h2>
          </div>
          <a
            href="#thuc-don"
            className="text-xs sm:text-sm font-semibold text-sage-dark hover:text-wood underline underline-offset-4 transition-colors"
          >
            Xem toàn bộ thực đơn →
          </a>
        </div>

        {/* Compact Product Grid: all 6 items neatly visible */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="group paper-surface rounded-2xl overflow-hidden shadow-card hover:shadow-soft transition-all flex flex-col"
            >
              <div className="relative h-36 sm:h-40 overflow-hidden bg-[#FAF3E8] p-2 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                {item.badge && (
                  <span className="absolute top-2 left-2 bg-white/95 text-wood text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs border border-caramel/60">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="p-3 flex-1 flex flex-col justify-between gap-2.5 bg-white">
                <h3 className="text-xs sm:text-sm font-bold text-wood leading-snug line-clamp-2">
                  {item.name}
                </h3>

                <div className="space-y-2 pt-2 border-t border-[#F0E6DC]">
                  <div>
                    <p className="text-sm font-extrabold text-price leading-none">
                      {formatVnd(item.price700ml)}
                    </p>
                    <p className="text-[11px] text-wood-soft mt-0.5">
                      {item.price1L ? `1L: ${formatVnd(item.price1L)}` : '700ml'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="w-full inline-flex items-center justify-center gap-1 bg-sage hover:bg-sage-dark text-white text-xs font-semibold py-1.5 px-2.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Chọn món</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
