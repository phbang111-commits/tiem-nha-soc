import React from 'react';
import { Clock, ExternalLink, Facebook, MapPin, Phone, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BotanicalSprig } from './BrandArt';

export const ContactSection: React.FC = () => {
  const { contact } = SITE_CONFIG;

  return (
    <section
      id="lien-he"
      className="py-16 sm:py-24 bg-cream-dark/45 border-t border-caramel/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Info */}
          <div className="lg:col-span-6 doodle-grid-bg rounded-[1.5rem] p-2 border-2 border-[#8C5E3C] shadow-[5px_5px_0px_#EBD6C0]">
            <div className="h-full rounded-[1.15rem] border-2 border-dashed border-[#B58B64]/75 p-6 sm:p-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-sage-dark font-semibold text-sm mb-2">
                  <BotanicalSprig className="w-5 h-4" />
                  <span>Ghé thăm &amp; Đặt hàng</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-wood tracking-tight">
                  Liên Hệ Tiệm Nhà Sóc
                </h2>
                <p className="text-sm text-wood/75 mt-2">
                  Bạn muốn đặt trước để ghé lấy nhanh hoặc tìm đường đến xe trà? Nhắn cho Nhà Sóc nhé!
                </p>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sage-light text-sage-dark flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <dt className="font-bold text-wood">Địa chỉ xe trà</dt>
                    <dd className="text-wood/80 mt-0.5">{contact.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sage-light text-sage-dark flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <dt className="font-bold text-wood">Giờ mở cửa</dt>
                    <dd className="text-wood/80 mt-0.5">{contact.openingHours}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sage-light text-sage-dark flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <dt className="font-bold text-wood">Số điện thoại</dt>
                    <dd className="mt-0.5">
                      <a
                        href={contact.phoneHref}
                        className="text-sage-dark font-semibold hover:underline"
                      >
                        {contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Social / Order Links */}
              <div className="pt-4 border-t border-wood-soft/15 flex flex-wrap gap-3">
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2 bg-sage hover:bg-sage-dark text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Gọi đặt món: {contact.phoneDisplay}</span>
                </a>

                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-caramel-light text-wood font-semibold text-sm px-5 py-2.5 rounded-full border border-wood-soft/40 transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Facebook</span>
                </a>

                <a
                  href={contact.shopeeFoodUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-caramel-light text-wood font-semibold text-sm px-5 py-2.5 rounded-full border border-wood-soft/40 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ShopeeFood</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Live Google Maps Card */}
          <div className="lg:col-span-6 doodle-grid-bg rounded-[1.5rem] p-2 border-2 border-[#8C5E3C] shadow-[5px_5px_0px_#EBD6C0]">
            <div className="h-full rounded-[1.15rem] border-2 border-dashed border-[#B58B64]/75 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-sage-dark bg-sage-light px-3 py-1 rounded-full">
                    Bản đồ chỉ đường
                  </span>
                  <h3 className="text-xl font-extrabold text-wood mt-2">
                    Tìm Tiệm Nhà Sóc trên Google Maps
                  </h3>
                </div>
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sage-dark hover:text-wood underline underline-offset-4"
                >
                  <span>Mở chỉ đường</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden border border-caramel bg-cream-dark h-[260px] sm:h-[300px]">
                <iframe
                  title="Bản đồ Tiệm Nhà Sóc - 13/1A Tiền Lân 2, Xã Bà Điểm, TP. Hồ Chí Minh"
                  src={contact.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
