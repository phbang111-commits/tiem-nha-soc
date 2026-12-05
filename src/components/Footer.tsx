import React from 'react';
import { Facebook, Phone, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MascotAvatar } from './BrandArt';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-wood text-cream/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-cream/15">
          {/* Brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <MascotAvatar size="sm" />
              <div>
                <p className="text-lg font-extrabold text-cream leading-none">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-xs text-caramel mt-1">{SITE_CONFIG.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-cream/75 leading-relaxed max-w-sm">
              Trà trái cây tươi, trà sữa, matcha latte, hồng trà, soda, sữa chua và hơn 15 loại
              topping hấp dẫn. Cảm ơn bạn đã ủng hộ Nhà Sóc!
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-sm font-bold text-caramel uppercase tracking-wider">
              Điều hướng
            </p>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>
                <a href="#trang-chu" className="hover:text-caramel transition-colors">
                  Trang chủ
                </a>
              </li>
              <li>
                <a href="#ve-nha-soc" className="hover:text-caramel transition-colors">
                  Về Nhà Sóc
                </a>
              </li>
              <li>
                <a href="#thuc-don" className="hover:text-caramel transition-colors">
                  Thực đơn
                </a>
              </li>
              <li>
                <a href="#uu-dai" className="hover:text-caramel transition-colors">
                  Ưu đãi
                </a>
              </li>
              <li>
                <a href="#lien-he" className="hover:text-caramel transition-colors">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-sm font-bold text-caramel uppercase tracking-wider">
              Kết nối với Nhà Sóc
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.contact.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-cream/10 hover:bg-cream/20 px-3.5 py-2 rounded-full transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </a>
              <a
                href={SITE_CONFIG.contact.shopeeFoodUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-cream/10 hover:bg-cream/20 px-3.5 py-2 rounded-full transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>ShopeeFood</span>
              </a>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-cream/10 hover:bg-cream/20 px-3.5 py-2 rounded-full transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Gọi điện</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/65">
          <p>© {year} {SITE_CONFIG.brandName}. Cảm ơn bạn đã ủng hộ Nhà Sóc!</p>
          <p>Tươi ngon mỗi ngày – Uống là mê!</p>
        </div>
      </div>
    </footer>
  );
};
