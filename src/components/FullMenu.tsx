import React, { useMemo, useState } from 'react';
import { Image as ImageIcon, Plus, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  TOPPING_ITEMS,
  formatVnd,
  getCategoryLabel,
} from '../data/menu';
import { CategoryId, MenuItem } from '../types/menu';
import { BotanicalSprig } from './BrandArt';

interface FullMenuProps {
  onSelectProduct: (item: MenuItem) => void;
}

export const FullMenu: React.FC<FullMenuProps> = ({ onSelectProduct }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOriginalMenu, setShowOriginalMenu] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDrinks = useMemo(() => {
    if (activeCategory === 'topping') return [];
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        !normalizedQuery || item.name.toLowerCase().includes(normalizedQuery);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, normalizedQuery]);

  const filteredToppings = useMemo(() => {
    if (activeCategory !== 'all' && activeCategory !== 'topping') return [];
    return TOPPING_ITEMS.filter(
      (t) => !normalizedQuery || t.name.toLowerCase().includes(normalizedQuery)
    );
  }, [activeCategory, normalizedQuery]);

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section id="thuc-don" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-sage-dark font-semibold text-sm mb-2">
            <BotanicalSprig className="w-5 h-4" />
            <span>Bảng giá niêm yết tại xe</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-wood tracking-tight">
            Thực Đơn Tiệm Nhà Sóc
          </h2>
          <p className="text-wood/75 mt-3 text-sm sm:text-base">
            Chọn danh mục yêu thích bên dưới. Lưu ý: <strong>Soda</strong> và{' '}
            <strong>Matcha Latte</strong> chỉ phục vụ size 700ml.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Danh mục thực đơn"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
                    isActive
                      ? 'bg-wood text-cream shadow-sm'
                      : 'bg-cream-dark/80 text-wood hover:bg-caramel/60 border border-wood-soft/25'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-wood-soft absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm món (vd: trà vải, matcha...)"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/90 border border-wood-soft/30 rounded-full text-wood placeholder:text-wood-soft/80 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowOriginalMenu(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-wood bg-caramel-light hover:bg-caramel border border-wood-soft/30 rounded-full transition-colors shrink-0"
              title="Xem ảnh thực đơn giấy tại quán"
            >
              <ImageIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Menu giấy</span>
            </button>
          </div>
        </div>

        {/* Category Note */}
        {activeCategoryMeta?.note && (
          <div className="mb-6 inline-flex items-center gap-2 bg-sage-light/80 text-sage-dark text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl border border-sage/25">
            <span>★ {activeCategoryMeta.label}: {activeCategoryMeta.note}</span>
          </div>
        )}

        {/* Drinks Grid */}
        {filteredDrinks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDrinks.map((item) => (
              <article
                key={item.id}
                className="paper-surface rounded-2xl p-4 shadow-card hover:border-wood-soft/50 transition-all flex gap-4 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-24 h-24 rounded-2xl object-cover bg-caramel-light shrink-0 border border-wood-soft/15"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-sage-dark">
                      {getCategoryLabel(item.category)}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] font-bold bg-caramel/70 text-wood px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-wood mt-0.5 leading-snug">
                    {item.name}
                  </h3>

                  <div className="mt-2 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-base font-extrabold text-wood">
                        {formatVnd(item.price700ml)}
                        <span className="text-xs font-medium text-wood-soft ml-1">
                          / 700ml
                        </span>
                      </p>
                      {item.price1L && (
                        <p className="text-xs font-semibold text-sage-dark">
                          1 Lít: {formatVnd(item.price1L)}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-sage hover:bg-sage-dark text-cream transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                      aria-label={`Chọn ${item.name}`}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Toppings Section */}
        {filteredToppings.length > 0 && (
          <div className={filteredDrinks.length > 0 ? 'mt-14' : ''}>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-wood">
                  Topping Thêm Tùy Thích
                </h3>
                <p className="text-sm text-wood/75 mt-0.5">
                  Chọn thêm topping trực tiếp khi bấm vào từng món đồ uống.
                </p>
              </div>
              <span className="text-xs font-semibold bg-caramel-light text-wood px-3 py-1.5 rounded-full border border-wood-soft/25">
                {filteredToppings.length} loại topping
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {filteredToppings.map((topping) => (
                <div
                  key={topping.id}
                  className="paper-surface rounded-2xl p-4 text-center hover:border-sage/50 transition-colors"
                >
                  <p className="text-sm font-bold text-wood leading-snug">
                    {topping.name}
                  </p>
                  <p className="text-base font-extrabold text-sage-dark mt-1.5">
                    {formatVnd(topping.price)}
                    {topping.unit && (
                      <span className="text-xs font-medium text-wood-soft">
                        /{topping.unit}
                      </span>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredDrinks.length === 0 && filteredToppings.length === 0 && (
          <div className="text-center py-14 paper-surface rounded-3xl">
            <p className="text-base font-semibold text-wood">
              Không tìm thấy món phù hợp với &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 text-sm font-semibold text-sage-dark underline underline-offset-4"
            >
              Xem lại toàn bộ thực đơn
            </button>
          </div>
        )}
      </div>

      {/* Original Menu Photo Modal */}
      {showOriginalMenu && (
        <div
          className="fixed inset-0 z-50 bg-wood-deep/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Ảnh thực đơn giấy Tiệm Nhà Sóc"
          onClick={() => setShowOriginalMenu(false)}
        >
          <div
            className="bg-cream rounded-3xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-caramel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-wood-soft/20">
              <p className="font-bold text-wood text-sm">
                Thực đơn niêm yết tại Tiệm Nhà Sóc
              </p>
              <button
                type="button"
                onClick={() => setShowOriginalMenu(false)}
                className="p-1.5 rounded-full hover:bg-caramel/40 text-wood"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 overflow-y-auto max-h-[calc(90vh-56px)]">
              <img
                src="/images/menu-goc.jpg"
                alt="Bảng giá thực đơn giấy tại Tiệm Nhà Sóc"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
