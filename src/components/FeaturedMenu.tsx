import React from 'react';
import { Plus } from 'lucide-react';
import { MENU_ITEMS, formatVnd, getCategoryLabel } from '../data/menu';
import { MenuItem } from '../types/menu';
import { BotanicalSprig } from './BrandArt';

interface FeaturedMenuProps {
  onSelectProduct: (item: MenuItem) => void;
}

export const FeaturedMenu: React.FC<FeaturedMenuProps> = ({ onSelectProduct }) => {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured);

  return (
    <section className="py-16 sm:py-20 bg-white border-y border-wood-soft/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-sage-dark font-semibold text-sm mb-2">
              <BotanicalSprig className="w-5 h-4" />
              <span>Gợi ý từ Nhà Sóc</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-wood tracking-tight">
              Món Nổi Bật Được Yêu Thích
            </h2>
          </div>
          <a
            href="#thuc-don"
            className="text-sm font-semibold text-sage-dark hover:text-wood underline underline-offset-4 transition-colors"
          >
            Xem toàn bộ thực đơn →
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="group paper-surface rounded-2xl overflow-hidden shadow-card hover:shadow-soft transition-all flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#F3DEC7] to-[#DFB995]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.badge && (
                  <span className="absolute top-3 left-3 bg-white/95 text-wood text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                    {item.badge}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 bg-[#5C361A]/90 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                  {getCategoryLabel(item.category)}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                <div>
                  <h3 className="text-lg font-extrabold text-wood leading-snug">
                    {item.name}
                  </h3>
                  {item.shortDesc && (
                    <p className="text-sm text-wood-soft mt-1.5 leading-relaxed">
                      {item.shortDesc}
                    </p>
                  )}
                </div>

                <div className="flex items-end justify-between gap-3 pt-3 border-t border-[#F0E6DC]">
                  <div>
                    <p className="text-lg font-extrabold text-price">
                      {formatVnd(item.price700ml)}
                    </p>
                    <p className="text-xs text-wood-soft">
                      {item.price1L
                        ? `700ml • 1 Lít: ${formatVnd(item.price1L)}`
                        : 'Size 700ml'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="inline-flex items-center gap-1.5 bg-sage hover:bg-sage-dark text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Thêm vào giỏ</span>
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
