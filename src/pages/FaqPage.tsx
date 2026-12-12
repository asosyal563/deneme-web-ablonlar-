import { useState } from 'react';
import { ChevronDown, MessageCircle, PhoneCall } from 'lucide-react';
import { ChainMilestone, ChainSpine, RevealBlock } from '../components/ChainFlow';
import { BUSINESS_INFO, FAQ_ITEMS, RoutePath } from '../data/businessData';

interface FaqPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <ChainSpine>
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-medium text-amber-400">
              Sıkça Sorulan Sorular · Şeffaf Bilgilendirme
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Antalya Hurda Alımı Hakkında Merak Edilenler
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Hizmet bölgelerimiz, tartım standartlarımız, WhatsApp teklif süreci, otel sökümleri ve
              ödeme yöntemlerimizle ilgili tüm soruların yanıtları.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="01" label="Sorular ve Yanıtlar" />

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-btn-${idx}`;
              return (
                <RevealBlock
                  key={item.question}
                  delay={idx * 0.03}
                  className="rounded-xl bg-white border border-slate-200 overflow-hidden"
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <span className="text-base sm:text-lg font-bold text-slate-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-600' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100"
                    >
                      {item.answer}
                    </div>
                  )}
                </RevealBlock>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold">Aradığınız Yanıtı Bulamadınız mı?</h2>
              <p className="text-sm text-slate-300 mt-1">
                Hüseyin Bey’e doğrudan telefon açabilir veya hurda fotoğrafınızı WhatsApp’tan iletebilirsiniz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.telHref}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap tabular-nums"
              >
                <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Hemen Ara</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/iletisim')}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Teklif Oluştur</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </ChainSpine>
  );
}
