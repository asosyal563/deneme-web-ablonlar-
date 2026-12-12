import { Clock, MapPin, MessageCircle, PhoneCall, UserCheck } from 'lucide-react';
import { ChainMilestone, ChainSpine, RevealBlock } from '../components/ChainFlow';
import { WhatsAppQuoteBuilder } from '../components/WhatsAppQuoteBuilder';
import { BUSINESS_INFO } from '../data/businessData';

export function ContactPage() {
  return (
    <ChainSpine>
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-medium text-amber-400">
              İletişim &amp; Yerinde Keşif Talebi
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Hurdacı Hüseyin ile Doğrudan İletişime Geçin
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Antalya genelinde yerinde hurda alımı, güncel fiyat bilgisi ve ücretsiz araç
              yönlendirme için tek tıkla arayabilir veya aşağıdaki formdan otomatik WhatsApp mesajı
              hazırlayabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* 01. İletişim Kartları */}
      <section className="bg-slate-50 py-14 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="01" label="Doğrudan İletişim Kanalları" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <RevealBlock className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <PhoneCall className="w-5 h-5 text-amber-600 mb-3" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-slate-500">Telefon Hattı</h2>
                <p className="text-lg font-extrabold text-slate-900 font-mono tabular-nums mt-1">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
              <a
                href={BUSINESS_INFO.telHref}
                className="mt-5 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap"
              >
                <span>Tek Tıkla Ara</span>
              </a>
            </RevealBlock>

            <RevealBlock delay={0.05} className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <MessageCircle className="w-5 h-5 text-emerald-600 mb-3" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-slate-500">WhatsApp Fotoğraf &amp; Fiyat</h2>
                <p className="text-lg font-extrabold text-slate-900 font-mono tabular-nums mt-1">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
              <a
                href={BUSINESS_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors whitespace-nowrap"
              >
                <span>WhatsApp Sohbet Aç</span>
              </a>
            </RevealBlock>

            <RevealBlock delay={0.1} className="rounded-xl bg-white border border-slate-200 p-6">
              <UserCheck className="w-5 h-5 text-slate-700 mb-3" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-slate-500">İşletme &amp; Yetkili</h2>
              <p className="text-base font-bold text-slate-900 mt-1">{BUSINESS_INFO.brandName}</p>
              <p className="text-sm text-slate-600 mt-1">Yetkili: {BUSINESS_INFO.ownerName}</p>
              <p className="text-xs text-slate-500 mt-3">{BUSINESS_INFO.headquarters}</p>
            </RevealBlock>

            <RevealBlock delay={0.15} className="rounded-xl bg-white border border-slate-200 p-6">
              <MapPin className="w-5 h-5 text-slate-700 mb-3" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-slate-500">Çalışma Saatleri &amp; Bölge</h2>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                Kundu ve Tüm Antalya İlçeleri
              </p>
              <div className="mt-2 flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                <Clock className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.workingHours}</span>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 02. Hızlı Teklif & WhatsApp Mesaj Oluşturucu */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="02" label="Hurda Türü, Kilo ve Konum Seçerek Teklif Oluşturun" />
          <WhatsAppQuoteBuilder id="iletisim-teklif" />
        </div>
      </section>
    </ChainSpine>
  );
}
