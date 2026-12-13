import React from 'react';
import { Gift } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BotanicalSprig } from './BrandArt';

export const OffersSection: React.FC = () => {
  return (
    <section id="uu-dai" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-sage-dark font-semibold text-sm mb-2">
            <BotanicalSprig className="w-5 h-4" />
            <span>Ưu đãi &amp; Gợi ý chọn món</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-wood tracking-tight">
            Uống Ngon Hơn Cùng Nhà Sóc
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONFIG.offers.map((offer) => (
            <div
              key={offer.id}
              className="doodle-grid-bg rounded-[1.5rem] p-2 border-2 border-[#8C5E3C] shadow-[5px_5px_0px_#EBD6C0] hover:-translate-y-0.5 transition-transform"
            >
              <div className="h-full rounded-[1.15rem] border-2 border-dashed border-[#B58B64]/75 p-5 flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-caramel-light text-wood px-3 py-1 rounded-full border border-wood-soft/25">
                    <Gift className="w-3.5 h-3.5 text-sage-dark" />
                    {offer.tag}
                  </span>
                  <h3 className="text-lg font-extrabold text-wood mt-4 leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-wood/75 mt-2 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-wood-soft/15 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-price">
                    {offer.highlight}
                  </span>
                  <a
                    href="#thuc-don"
                    className="text-xs font-bold text-wood hover:text-sage-dark underline underline-offset-4"
                  >
                    Xem menu
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
