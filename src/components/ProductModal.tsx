import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { TOPPING_ITEMS, formatVnd, getCategoryLabel } from '../data/menu';
import { CartItem, DrinkSize, MenuItem, ToppingItem } from '../types/menu';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (entry: CartItem) => void;
}

const ICE_OPTIONS: CartItem['iceLevel'][] = ['Vừa đá', 'Ít đá', 'Đá riêng'];
const SWEET_OPTIONS: CartItem['sweetLevel'][] = ['Vừa ngọt', 'Ít ngọt', 'Ngọt đậm'];

export const ProductModal: React.FC<ProductModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [size, setSize] = useState<DrinkSize>('700ml');
  const [selectedToppings, setSelectedToppings] = useState<ToppingItem[]>([]);
  const [iceLevel, setIceLevel] = useState<CartItem['iceLevel']>('Vừa đá');
  const [sweetLevel, setSweetLevel] = useState<CartItem['sweetLevel']>('Vừa ngọt');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (item) {
      setSize('700ml');
      setSelectedToppings([]);
      setIceLevel('Vừa đá');
      setSweetLevel('Vừa ngọt');
      setQuantity(1);
      setNote('');
    }
  }, [item]);

  if (!item) return null;

  const basePrice = size === '1L' && item.price1L ? item.price1L : item.price700ml;
  const toppingsTotal = selectedToppings.reduce((sum, t) => sum + t.price, 0);
  const unitPrice = basePrice + toppingsTotal;
  const lineTotal = unitPrice * quantity;

  const toggleTopping = (topping: ToppingItem) => {
    setSelectedToppings((prev) =>
      prev.some((t) => t.id === topping.id)
        ? prev.filter((t) => t.id !== topping.id)
        : [...prev, topping]
    );
  };

  const handleConfirm = () => {
    const toppingKey = selectedToppings
      .map((t) => t.id)
      .sort()
      .join(',');
    const cartKey = `${item.id}|${size}|${iceLevel}|${sweetLevel}|${toppingKey}|${note.trim()}`;

    onAddToCart({
      cartKey,
      item,
      size,
      unitPrice,
      toppings: selectedToppings,
      iceLevel,
      sweetLevel,
      quantity,
      note: note.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-wood-deep/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-cream w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-caramel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start gap-4 p-5 border-b border-wood-soft/20 bg-cream-dark/50">
          <img
            src={item.image}
            alt={item.name}
            className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-wood-soft/20"
          />
          <div className="flex-1 min-w-0">
            <span className="text-xs font-semibold text-sage-dark">
              {getCategoryLabel(item.category)}
            </span>
            <h3
              id="product-modal-title"
              className="text-lg sm:text-xl font-extrabold text-wood leading-snug"
            >
              {item.name}
            </h3>
            {item.shortDesc && (
              <p className="text-xs sm:text-sm text-wood/75 mt-1">{item.shortDesc}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-caramel/40 text-wood"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable options */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* Size */}
          <div>
            <p className="text-sm font-bold text-wood mb-2.5">Chọn kích cỡ</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSize('700ml')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  size === '700ml'
                    ? 'border-sage bg-sage-light/70 text-wood'
                    : 'border-wood-soft/25 bg-white/70 text-wood/80 hover:border-wood-soft'
                }`}
              >
                <span className="block text-sm font-bold">Ly 700ml</span>
                <span className="block text-xs font-semibold text-sage-dark mt-0.5">
                  {formatVnd(item.price700ml)}
                </span>
              </button>

              {item.price1L ? (
                <button
                  type="button"
                  onClick={() => setSize('1L')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    size === '1L'
                      ? 'border-sage bg-sage-light/70 text-wood'
                      : 'border-wood-soft/25 bg-white/70 text-wood/80 hover:border-wood-soft'
                  }`}
                >
                  <span className="block text-sm font-bold">Ly 1 Lít</span>
                  <span className="block text-xs font-semibold text-sage-dark mt-0.5">
                    {formatVnd(item.price1L)}
                  </span>
                </button>
              ) : (
                <div className="p-3 rounded-2xl border border-dashed border-wood-soft/25 bg-cream-dark/40 text-wood-soft flex items-center">
                  <span className="text-xs">Món này chỉ có size 700ml</span>
                </div>
              )}
            </div>
          </div>

          {/* Sweetness & Ice */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-bold text-wood mb-2">Độ ngọt</p>
              <div className="flex flex-wrap gap-1.5">
                {SWEET_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSweetLevel(opt)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      sweetLevel === opt
                        ? 'bg-wood text-cream border-wood'
                        : 'bg-white/70 text-wood border-wood-soft/25 hover:bg-caramel/30'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-bold text-wood mb-2">Lượng đá</p>
              <div className="flex flex-wrap gap-1.5">
                {ICE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setIceLevel(opt)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      iceLevel === opt
                        ? 'bg-wood text-cream border-wood'
                        : 'bg-white/70 text-wood border-wood-soft/25 hover:bg-caramel/30'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Toppings */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-bold text-wood">Thêm Topping (tùy chọn)</p>
              {selectedToppings.length > 0 && (
                <span className="text-xs font-semibold text-sage-dark">
                  Đã chọn {selectedToppings.length}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              {TOPPING_ITEMS.map((topping) => {
                const checked = selectedToppings.some((t) => t.id === topping.id);
                return (
                  <button
                    key={topping.id}
                    type="button"
                    onClick={() => toggleTopping(topping)}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left text-xs transition-colors ${
                      checked
                        ? 'border-sage bg-sage-light/70 text-wood'
                        : 'border-wood-soft/20 bg-white/75 text-wood/85 hover:border-wood-soft/50'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          checked
                            ? 'bg-sage border-sage text-cream'
                            : 'border-wood-soft/40 bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                      {topping.image && (
                        <img
                          src={topping.image}
                          alt={topping.name}
                          className="w-7 h-7 rounded-md object-contain bg-[#FAF3E8] shrink-0"
                        />
                      )}
                      <span className="font-semibold truncate">{topping.name}</span>
                    </span>
                    <span className="font-bold text-sage-dark shrink-0">
                      +{formatVnd(topping.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note */}
          <div>
            <label htmlFor="drink-note" className="block text-sm font-bold text-wood mb-1.5">
              Ghi chú thêm cho Nhà Sóc
            </label>
            <input
              id="drink-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: không lấy ống hút, ít trân châu..."
              className="w-full px-3.5 py-2.5 text-sm bg-white/85 border border-wood-soft/30 rounded-xl text-wood placeholder:text-wood-soft/75 focus:outline-none focus:border-sage"
            />
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 sm:p-5 border-t border-wood-soft/20 bg-cream-dark/50 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-white border border-wood-soft/25 rounded-full px-2 py-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-full flex items-center justify-center text-wood hover:bg-caramel/40"
              aria-label="Giảm số lượng"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-6 text-center text-sm font-bold text-wood">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-7 h-7 rounded-full flex items-center justify-center text-wood hover:bg-caramel/40"
              aria-label="Tăng số lượng"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 bg-sage hover:bg-sage-dark text-cream font-bold text-sm sm:text-base py-3 px-5 rounded-full shadow-sm transition-colors"
          >
            Thêm vào giỏ • {formatVnd(lineTotal)}
          </button>
        </div>
      </div>
    </div>
  );
};
