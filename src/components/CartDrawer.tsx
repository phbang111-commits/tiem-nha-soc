import React, { useState } from 'react';
import { Check, Copy, MessageCircle, Phone, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatVnd } from '../data/menu';
import { SITE_CONFIG } from '../data/siteConfig';
import { CartItem } from '../types/menu';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemove: (cartKey: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const totalAmount = items.reduce(
    (sum, entry) => sum + entry.unitPrice * entry.quantity,
    0
  );

  const buildOrderMessage = () => {
    if (items.length === 0) {
      return `Chào ${SITE_CONFIG.brandName}, mình muốn đặt đồ uống ạ!`;
    }
    const lines = items.map((entry, idx) => {
      const toppingText =
        entry.toppings.length > 0
          ? ` + Topping: ${entry.toppings.map((t) => t.name).join(', ')}`
          : '';
      const noteText = entry.note ? ` (Ghi chú: ${entry.note})` : '';
      return `${idx + 1}. ${entry.item.name} (${entry.size} - ${entry.sweetLevel}, ${entry.iceLevel})${toppingText}${noteText} x${entry.quantity} = ${formatVnd(entry.unitPrice * entry.quantity)}`;
    });
    return [
      `ĐƠN ĐẶT MÓN - ${SITE_CONFIG.brandName.toUpperCase()}`,
      ...lines,
      `Tổng tạm tính: ${formatVnd(totalAmount)}`,
    ].join('\n');
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const primaryOrderHref =
    SITE_CONFIG.defaultOrderChannel === 'phone'
      ? SITE_CONFIG.contact.phoneHref
      : SITE_CONFIG.defaultOrderChannel === 'messenger'
      ? SITE_CONFIG.contact.messengerUrl
      : SITE_CONFIG.contact.zaloUrl;

  return (
    <div
      className="fixed inset-0 z-50 bg-wood-deep/55 backdrop-blur-[2px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng đặt món"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-cream h-full flex flex-col shadow-2xl border-l border-caramel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-wood-soft/20 flex items-center justify-between bg-cream-dark/60">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-sage-dark" />
            <h2 className="text-lg font-extrabold text-wood">Đơn món của bạn</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-caramel/40 text-wood"
            aria-label="Đóng giỏ hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {items.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <p className="text-base font-bold text-wood">Giỏ món đang trống</p>
              <p className="text-sm text-wood/75">
                Hãy chọn những ly trà trái cây tươi hoặc trà sữa yêu thích từ thực đơn nhé!
              </p>
              <a
                href="#thuc-don"
                onClick={onClose}
                className="inline-block mt-2 bg-sage hover:bg-sage-dark text-cream text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
              >
                Xem thực đơn ngay
              </a>
            </div>
          ) : (
            <>
              {items.map((entry) => (
                <div
                  key={entry.cartKey}
                  className="paper-surface rounded-2xl p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-wood text-sm leading-snug">
                        {entry.item.name}
                      </p>
                      <p className="text-xs text-wood-soft mt-0.5">
                        Size {entry.size} • {entry.sweetLevel} • {entry.iceLevel}
                      </p>
                      {entry.toppings.length > 0 && (
                        <p className="text-xs text-sage-dark mt-0.5">
                          + {entry.toppings.map((t) => t.name).join(', ')}
                        </p>
                      )}
                      {entry.note && (
                        <p className="text-xs italic text-wood/70 mt-0.5">
                          Ghi chú: {entry.note}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(entry.cartKey)}
                      className="p-1 text-wood-soft hover:text-red-700 transition-colors"
                      aria-label={`Xóa ${entry.item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-wood-soft/15">
                    <span className="font-extrabold text-wood text-sm">
                      {formatVnd(entry.unitPrice * entry.quantity)}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(entry.cartKey, -1)}
                        className="w-7 h-7 rounded-full border border-wood-soft/30 text-wood font-bold text-sm hover:bg-caramel/40"
                      >
                        -
                      </button>
                      <span className="text-sm font-bold text-wood w-5 text-center">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(entry.cartKey, 1)}
                        className="w-7 h-7 rounded-full border border-wood-soft/30 text-wood font-bold text-sm hover:bg-caramel/40"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={onClear}
                className="text-xs font-semibold text-wood-soft hover:text-wood underline underline-offset-4"
              >
                Xóa tất cả món
              </button>
            </>
          )}
        </div>

        {/* Checkout Actions */}
        <div className="p-5 border-t border-wood-soft/20 bg-cream-dark/70 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-wood/80">Tổng tạm tính</span>
            <span className="text-xl font-extrabold text-wood">
              {formatVnd(totalAmount)}
            </span>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={handleCopyOrder}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-wood-soft/40 bg-white hover:bg-caramel-light text-wood text-xs sm:text-sm font-semibold transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-sage-dark" />
                  <span>Đã sao chép đơn! Dán vào Zalo/Messenger để gửi</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Sao chép nội dung đơn hàng</span>
                </>
              )}
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={primaryOrderHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-sage hover:bg-sage-dark text-cream font-bold text-sm py-3 px-4 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Gửi qua Zalo</span>
            </a>

            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 bg-wood hover:bg-wood-deep text-cream font-bold text-sm py-3 px-4 rounded-full transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Gọi đặt món</span>
            </a>
          </div>

          <p className="text-[11px] text-center text-wood-soft">
            Hotline / Zalo đặt nhanh: <strong>{SITE_CONFIG.contact.phoneDisplay}</strong> ({SITE_CONFIG.contact.openingHours})
          </p>
        </div>
      </div>
    </div>
  );
};
