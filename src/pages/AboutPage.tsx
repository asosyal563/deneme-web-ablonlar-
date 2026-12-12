import { ArrowRight, Banknote, PhoneCall, Scale, ShieldCheck, Truck } from 'lucide-react';
import { AnimatedCounter, ChainMilestone, ChainSpine, RevealBlock, SafeImage } from '../components/ChainFlow';
import { BUSINESS_INFO, IMAGES, RoutePath } from '../data/businessData';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <ChainSpine>
      {/* Üst Başlık Bandı */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-medium text-amber-400">
              Hurdacı Hüseyin · Kurumsal Tanıtım
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Dürüst Esnaflık, Şeffaf Kantar ve Yerinde Çözüm
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Antalya’da Kundu çıkışlı olarak faaliyet gösteren Hurdacı Hüseyin, bireysel ev
              hurdalarından büyük ölçekli otel tadilatlarına ve sanayi şantiyelerine kadar her işi
              aynı titizlikle ve doğrudan muhataplık güvencesiyle yürütür.
            </p>
          </div>
        </div>
      </section>

      {/* 01. Esnaflık ve Güven İlkelerimiz */}
      <section className="bg-white py-14 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="01" label="Çalışma Prensiplerimiz" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <RevealBlock className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Aracısız, Net Fiyat ve Gözünüzün Önünde Tartım
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Hurda ticaretinde en büyük endişenin eksik tartım ve sonradan değişen fiyatlar olduğunu
                biliyoruz. Hurdacı Hüseyin olarak telefonla veya WhatsApp üzerinden verdiğimiz fiyat
                ilkesine sahada da birebir sadık kalıyoruz.
              </p>
              <p className="text-slate-600 leading-relaxed">
                İşletmemizin yetkisi doğrudan Hüseyin tarafından yürütülür; böylece keşif aşamasından
                yükleme ve ödeme anına kadar her zaman tek bir yetkili muhatapla iletişim kurarsınız.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-amber-600 mb-2" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-slate-900">Sözünün Eri Esnaflık</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Belirtilen randevu saatinde adreste olur, anlaşılan şartları değiştirmeyiz.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <Banknote className="w-5 h-5 text-amber-600 mb-2" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-slate-900">Anında Nakit veya EFT</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Tartım bittiği anda bekleme veya vadeli ödeme olmadan hesabınızı kapatırız.
                  </p>
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08} className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
                <SafeImage
                  src={IMAGES.digitalScale}
                  alt="Hurdacı Hüseyin kalibreli dijital platform kantar tartımı"
                  className="w-full aspect-[4/3] object-cover"
                  fallbackTitle="Dijital Kantar Güvencesi"
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 02. Saha Kapasitesi ve Rakamlar */}
      <section className="bg-slate-900 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="02" label="Antalya Saha Kapasitesi ve Filo" dark />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="p-6 rounded-xl bg-slate-950/60 border border-slate-800">
              <div className="text-3xl font-extrabold text-amber-400 font-mono">
                <AnimatedCounter target={19} suffix=" İlçe" />
              </div>
              <p className="text-sm text-slate-300 mt-2">Tüm Antalya il genelinde kesintisiz kapsama</p>
            </div>
            <div className="p-6 rounded-xl bg-slate-950/60 border border-slate-800">
              <div className="text-3xl font-extrabold text-white font-mono">
                <AnimatedCounter target={7} suffix=" Gün" />
              </div>
              <p className="text-sm text-slate-300 mt-2">Haftanın her günü aktif saha aracı ve ekip</p>
            </div>
            <div className="p-6 rounded-xl bg-slate-950/60 border border-slate-800">
              <div className="text-3xl font-extrabold text-amber-400 font-mono">
                <AnimatedCounter target={100} suffix="%" />
              </div>
              <p className="text-sm text-slate-300 mt-2">Dijital kantar ve anında ödeme şeffaflığı</p>
            </div>
            <div className="p-6 rounded-xl bg-slate-950/60 border border-slate-800">
              <div className="text-3xl font-extrabold text-white font-mono">
                <AnimatedCounter target={0} suffix=" TL" />
              </div>
              <p className="text-sm text-slate-300 mt-2">Yerinde keşif ve araç yönlendirme ücreti</p>
            </div>
          </div>

          <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-800">
              <SafeImage
                src={IMAGES.hotelDismantling}
                alt="Kundu ve Antalya otel tadilatlarında profesyonel ekipman sökümü"
                className="w-full aspect-video object-cover"
                fallbackTitle="Otel ve Şantiye Söküm Ekibi"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Kundu Çıkışlı Ekipman &amp; Söküm Gücü</span>
              </div>
              <h3 className="text-2xl font-bold">
                Otel Tadilatları ve Şantiyeler İçin Özel Ekipman Desteği
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Kundu Oteller Bölgesi, Lara, Belek, Kemer ve Manavgat’taki konaklama tesislerinin
                sezon yenileme dönemlerinde chiller grupları, kazan daireleri, paslanmaz mutfak
                üniteleri ve tesisat kablolarının sökümünü çevreye zarar vermeden hızla tamamlıyoruz.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors tabular-nums"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/iletisim')}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition-colors"
                >
                  <span>Teklif Sayfasına Geç</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 03. Kantar & Çevre Duyarlılığı */}
      <section className="bg-slate-50 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="03" label="Geri Dönüşüm Standartlarımız" />
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Scale className="w-4 h-4 text-amber-600" aria-hidden="true" />
                <span>Sürdürülebilir Geri Dönüşüm Zinciri</span>
              </div>
              <p className="text-sm sm:text-base text-slate-600">
                Toplanan tüm metaller, aküler ve kablolar lisanslı geri dönüşüm tesislerine
                ayrıştırılarak kazandırılır; böylece hem ekonomiye hem Antalya’nın çevresine katkı sağlanır.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/hurda-cesitleri')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Aldığımız Hurdaları Gör</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </ChainSpine>
  );
}
