import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MascotAvatar } from './BrandArt';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#trang-chu', label: 'Trang chủ' },
  { href: '#thuc-don', label: 'Thực đơn' },
  { href: '#ve-nha-soc', label: 'Về Nhà Sóc' },
  { href: '#uu-dai', label: 'Ưu đãi' },
  { href: '#lien-he', label: 'Liên hệ' },
];

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-wood-soft/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#trang-chu"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded-xl"
        >
          <MascotAvatar size="sm" className="group-hover:scale-105 transition-transform" />
          <div>
            <span className="block text-lg sm:text-xl font-extrabold tracking-tight text-wood leading-none">
              {SITE_CONFIG.brandName}
            </span>
            <span className="block text-[11px] font-medium text-wood-soft mt-1">
              Trà trái cây tươi &amp; Trà sữa
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-3" aria-label="Điều hướng chính">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
                idx === 0
                  ? 'bg-sage-light text-wood shadow-xs'
                  : 'text-wood/85 hover:text-wood hover:bg-caramel-light/70'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 bg-sage hover:bg-sage-dark text-cream font-semibold text-sm px-4 sm:px-5 py-2.5 rounded-full shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sage"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Đặt món</span>
            {cartCount > 0 && (
              <span className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold bg-cream text-wood rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-xl border border-wood-soft/30 text-wood hover:bg-caramel/30 transition-colors"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav
          className="md:hidden bg-cream border-b border-wood-soft/20 px-4 pt-2 pb-5 space-y-1 shadow-soft"
          aria-label="Điều hướng di động"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-semibold text-wood hover:bg-caramel/30 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
