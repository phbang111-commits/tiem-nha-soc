import React from 'react';
import { Clock, ExternalLink, Facebook, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BotanicalSprig } from './BrandArt';

export const ContactSection: React.FC = () => {
  const { contact } = SITE_CONFIG;

  return (
    <section
      id="lien-he"
      className="py-16 sm:py-24 bg-caramel-light/50 border-t border-wood-soft/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Info */}
          <div className="lg:col-span-6 paper-surface rounded-3xl p-7 sm:p-9 shadow-card space-y-6">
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
                href={contact.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-sage hover:bg-sage-dark text-cream font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Nhắn Zalo đặt món</span>
              </a>

              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-cream hover:bg-caramel-light text-wood font-semibold text-sm px-5 py-2.5 rounded-full border border-wood-soft/40 transition-colors"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Right: Google Maps Placeholder Card */}
          <div className="lg:col-span-6 paper-surface rounded-3xl p-7 sm:p-9 shadow-card flex flex-col justify-between gap-6 bg-gradient-to-br from-cream to-caramel-light/60">
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-sage-dark bg-sage-light px-3 py-1 rounded-full">
                Bản đồ chỉ đường
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-wood">
                Tìm Tiệm Nhà Sóc trên Google Maps
              </h3>
              <p className="text-sm text-wood/75 leading-relaxed">
                {contact.googleMapsEmbedNote}. Sau khi gắn link bản đồ thật, khách hàng chỉ cần
                bấm một chạm là mở ngay chỉ đường đến xe trà.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-wood-soft/40 bg-cream/75 p-6 text-center space-y-3">
              <MapPin className="w-9 h-9 text-sage mx-auto" />
              <p className="text-sm font-bold text-wood">
                Khu vực bản đồ Google Maps (Placeholder)
              </p>
              <p className="text-xs text-wood-soft max-w-sm mx-auto">
                Dán link Google Maps hoặc mã nhúng <code>iframe</code> của quán vào{' '}
                <code>src/data/siteConfig.ts</code>.
              </p>
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-sage-dark hover:text-wood underline underline-offset-4 pt-1"
              >
                <span>Mở Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
