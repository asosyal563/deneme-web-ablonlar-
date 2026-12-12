import { useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Building2,
  CheckCircle2,
  Home,
  MapPin,
  MessageCircle,
  PhoneCall,
  Scale,
  Truck,
} from 'lucide-react';
import { AnimatedCounter, ChainMilestone, ChainSpine, RevealBlock, SafeImage } from '../components/ChainFlow';
import { WhatsAppQuoteBuilder } from '../components/WhatsAppQuoteBuilder';
import { BUSINESS_INFO, IMAGES, RoutePath, SCRAP_TYPES } from '../data/businessData';

interface HomePageProps {
  onNavigate: (path: RoutePath, scrapName?: string) => void;
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Hurda Türü ve Konumu İletin',
    detail: 'Telefonla arayın veya aşağıdaki modülden hurda türünü ve kilonuzu seçip WhatsApp mesajı gönderin.',
  },
  {
    step: '02',
    title: 'Kundu Çıkışlı Hızlı Yönlendirme',
    detail: 'Yükünüzün cinsine uygun aracımız ve ekibimiz Antalya’daki adresinize en kısa sürede yola çıksın.',
  },
  {
    step: '03',
    title: 'Dijital Kantarla Şeffaf Tartım',
    detail: 'Tüm metaller ve kablolar gözünüzün önünde kalibreli dijital kantarlarla kuruşu kuruşuna tartılır.',
  },
  {
    step: '04',
    title: 'Anında Nakit veya EFT Ödeme',
    detail: 'Tartım onaylandığı anda tutar kapıda nakit veya anında banka EFT/FAST hesabınıza ödenir.',
  },
];

const SERVICE_SCENARIOS = {
  individual: {
    title: 'Bireysel, Evsel & Esnaf Alımları',
    summary:
      'Klima değişimi, ev tadilatı, depo temizliği veya küçük atölye artıklarınız için kapınıza kadar gelen hızlı mobil ekip.',
    specs: [
      { label: 'Araç Tipi', value: 'Kamyonet & Mobil Terazi' },
      { label: 'Tartım Yöntemi', value: 'Kapıda Kalibreli Dijital Baskül' },
      { label: 'Ödeme Şekli', value: 'Anında Nakit veya FAST / EFT' },
    ],
  },
  commercial: {
    title: 'Otel Tadilatı, Fabrika & Şantiye Sökümü',
    summary:
      'Kundu, Lara, Belek ve Antalya şantiyelerinde chiller, kazan dairesi, VRF, iskele ve yüksek tonajlı metal sökümü.',
    specs: [
      { label: 'Araç & Ekip', value: 'Vinçli Kamyon & Kesim Ekibi' },
      { label: 'Tartım Yöntemi', value: 'Resmi Kantar Fişi + Şantiye Tutanağı' },
      { label: 'Ödeme Şekli', value: 'Anında Kurumsal EFT / Nakit' },
    ],
  },
};

export function HomePage({ onNavigate }: HomePageProps) {
  const [scenario, setScenario] = useState<'individual' | 'commercial'>('individual');
  const activeScenario = SERVICE_SCENARIOS[scenario];

  const scrollToQuote = () => {
    const el = document.getElementById('ana-teklif');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ChainSpine>
      {/* HERO BÖLÜMÜ */}
      <section className="relative bg-slate-950 text-white border-b border-slate-800/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20 pt-10 pb-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Sol İçerik */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-amber-400 mb-4">
                <span>Kundu Çıkışlı</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>Tüm Antalya Geneli Yerinde Alım</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                Hurdacı Hüseyin – Antalya&apos;da Yerinde ve Değerinde Hurda Alımı
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Demir, bakır, kablo, alüminyum, klima ve otel/şantiye hurdalarınızı adresinizden
                ücretsiz araç yönlendirmesi ile alıyor, dijital kantarla şeffaf biçimde tartıp ödemenizi
                anında nakit veya EFT ile yapıyoruz.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="min-h-[48px] inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm sm:text-base transition-colors whitespace-nowrap tabular-nums"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Hemen Ara: {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base border border-slate-700 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Teklifi Hazırla</span>
                </button>
              </div>
            </div>

            {/* Sağ Görsel */}
            <div className="lg:col-span-5 flex">
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 min-h-[260px] lg:min-h-[380px]">
                <SafeImage
                  src={IMAGES.heroTruck}
                  alt="Hurdacı Hüseyin Antalya vinçli hurda toplama aracı ve ayrıştırılmış metal sahası"
                  className="w-full h-full object-cover lg:h-full"
                  fallbackTitle="Hurdacı Hüseyin – Antalya Saha Ekibi"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                  <span className="font-semibold">Kundu &amp; Antalya Merkez Filosu</span>
                  <span className="font-mono text-amber-400 tabular-nums">7 Gün Hizmet</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tam Genişlik Güven & KPI Şeridi */}
          <div className="mt-10 pt-8 border-t border-slate-800/90 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Adresten Alım</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400">
                Antalya’nın tüm 19 ilçesinde ücretsiz araç yönlendirme
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
                <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Dijital Kantar</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400">
                Kapınızda gözünüzün önünde kalibreli hassas tartım
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
                <Banknote className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Anında Ödeme</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400">
                Tartım sonrası beklemeden nakit veya banka EFT/FAST
              </p>
            </div>

            <div className="space-y-1">
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono tabular-nums">
                <AnimatedCounter target={25} suffix=" dk" />
              </div>
              <p className="text-xs sm:text-sm text-slate-400">
                Kundu, Lara &amp; Aksu hattında ortalama varış süresi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 01: İNTERAKTİF WHATSAPP TEKLİF MODÜLÜ */}
      <section className="bg-slate-50 py-14 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="01" label="Hızlı Fiyat ve Otomatik WhatsApp Mesajı" />
          <RevealBlock>
            <WhatsAppQuoteBuilder id="ana-teklif" />
          </RevealBlock>
        </div>
      </section>

      {/* BÖLÜM 02: ALINAN HURDA ÇEŞİTLERİ ÖZETİ */}
      <section className="bg-white py-14 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="02" label="Başlıca Alım Yaptığımız Hurda Çeşitleri" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Her Türlü Metal, Kablo, Klima ve Şantiye Hurdanızı Değerlendiriyoruz
              </h2>
              <p className="mt-2.5 text-slate-600 text-base">
                Güncel piyasa koşullarına göre sınıflandırılmış yüksek fiyat teklifleri için tür seçip
                detayları inceleyebilirsiniz.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/hurda-cesitleri')}
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-amber-600 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Tüm Hurda Çeşitlerini Gör</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <RevealBlock className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Büyük Vitrin Kartı 1: Bakır & Kablo */}
            <div className="md:col-span-7 group rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-1/2 min-h-[220px] bg-slate-900 overflow-hidden">
                <SafeImage
                  src={IMAGES.copperCable}
                  alt="Soyma bakır ve enerji kablo hurdası alımı Antalya"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackTitle="Bakır & Kablo Hurdası"
                />
              </div>
              <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-semibold text-amber-600">Yüksek Değerli Metaller</span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1.5">Bakır, Kablo &amp; Sarı</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Soyma bakır, yanık bakır, NYM/TTR tesisat kabloları ve pirinç batarya/vana hurdalarında
                    anlık borsa değeri.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/hurda-cesitleri', 'Bakır')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-amber-600 transition-colors w-fit"
                >
                  <span>Bakır &amp; Kablo Seç</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Vitrin Kartı 2: Demir, Alüminyum & Krom */}
            <div className="md:col-span-5 group rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
              <div className="h-44 bg-slate-900 overflow-hidden">
                <SafeImage
                  src={IMAGES.steelAluminum}
                  alt="İnşaat demiri, alüminyum profil ve paslanmaz krom hurdası"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackTitle="Demir, Alüminyum & Krom"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Demir, Alüminyum &amp; Krom</h3>
                  <p className="text-sm text-slate-600 mt-1.5">
                    İnşaat demiri, profil doğrama ve 304/316 paslanmaz mutfak ekipmanları için tonajlı alım.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/hurda-cesitleri', 'Demir')}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-amber-600 transition-colors w-fit"
                >
                  <span>Detayları İncele</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Alt Tam Genişlik Otel & Şantiye Sökümü + Tüm Türler Listesi */}
            <div className="md:col-span-12 rounded-2xl border border-slate-200 bg-slate-900 text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                    <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Kundu, Lara, Belek ve Tüm Antalya</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-2">
                    Otel Tadilatı, Chiller &amp; Şantiye Hurdası Sökümü
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-2xl leading-relaxed">
                    Turizm tesisleri, fabrikalar ve inşaat şantiyelerinden çıkan merkezi klima üniteleri,
                    kazan daireleri, iskele demirleri ve tüm metal stoklarını iş güvenliği kurallarına uygun
                    biçimde yerinden söküp alıyoruz.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-300">
                  {SCRAP_TYPES.map((item, idx) => (
                    <span key={item.id} className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('/hurda-cesitleri', item.name)}
                        className="hover:text-amber-400 transition-colors font-medium"
                      >
                        {item.name}
                      </button>
                      {idx < SCRAP_TYPES.length - 1 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 min-h-[220px] bg-slate-950">
                <SafeImage
                  src={IMAGES.hotelDismantling}
                  alt="Antalya otel tadilatı chiller ve metal söküm çalışması"
                  className="w-full h-full object-cover"
                  fallbackTitle="Otel & Şantiye Sökümü"
                />
              </div>
            </div>
          </RevealBlock>

          {/* İnteraktif Hizmet Tipi Karşılaştırıcı */}
          <div className="mt-10 rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  İhtiyacınıza Uygun Ekipman ve Alım Planı
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Miktar ve alan türüne göre sahaya yönlendirdiğimiz donanımı inceleyin.
                </p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 self-start">
                <button
                  type="button"
                  onClick={() => setScenario('individual')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    scenario === 'individual'
                      ? 'bg-slate-900 text-amber-400'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Ev &amp; İş Yeri Alımı</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScenario('commercial')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    scenario === 'commercial'
                      ? 'bg-slate-900 text-amber-400'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Otel &amp; Şantiye Sökümü</span>
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <h4 className="text-base font-bold text-slate-900">{activeScenario.title}</h4>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{activeScenario.summary}</p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeScenario.specs.map((spec) => (
                  <div key={spec.label} className="p-4 rounded-xl bg-white border border-slate-200">
                    <div className="text-xs font-medium text-slate-500">{spec.label}</div>
                    <div className="text-sm font-bold text-slate-900 mt-1">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 03: 4 ADIMLI KESİNTİSİZ ÇALIŞMA SÜRECİ */}
      <section className="bg-slate-900 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="03" label="4 Adımda Şeffaf Alım Süreci" dark />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Aradığınız Andan Ödeme Alana Kadar Kesintisiz Süreç
              </h2>
              <p className="mt-3 text-slate-300 text-base max-w-xl">
                Aracı komisyonu olmadan doğrudan Hurdacı Hüseyin ile görüşür, tartımı canlı takip
                edersiniz.
              </p>

              <div className="mt-8 space-y-5">
                {PROCESS_STEPS.map((item) => (
                  <RevealBlock
                    key={item.step}
                    className="flex items-start gap-4 pb-5 border-b border-slate-800 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-sm font-bold text-amber-400 tabular-nums pt-0.5 shrink-0">
                      {item.step}.
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-slate-300 mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  </RevealBlock>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <RevealBlock className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
                <SafeImage
                  src={IMAGES.digitalScale}
                  alt="Dijital endüstriyel kantar ile hassas hurda tartımı"
                  className="w-full aspect-[4/3] object-cover"
                  fallbackTitle="Dijital Kantar Güvencesi"
                />
                <div className="p-5 border-t border-slate-800 flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-300 font-medium">Kalibreli Dijital Tartım</span>
                  <span className="font-mono text-amber-400 font-semibold tabular-nums">%100 Şeffaf</span>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 04: ANTALYA BÖLGE ÖZETİ & SON ÇAĞRI */}
      <section className="bg-slate-50 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="04" label="Kundu Çıkışlı Tüm Antalya Hizmet Ağı" />

          <RevealBlock className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-600">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Kundu · Lara · Muratpaşa · Aksu · Kepez · Konyaaltı · Tüm Antalya</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Antalya’nın Neresinde Olursanız Olun Adresinize Geliyoruz
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Kundu ve Lara merkezli hareket kabiliyetimiz sayesinde merkez ilçelere dakikalar içinde,
                Belek, Serik, Manavgat, Alanya, Kemer, Kumluca, Finike, Kaş ve yayla ilçelerine ise
                aynı gün araç yönlendiriyoruz.
              </p>

              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  Ücretsiz Keşif
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  Yerinden Yükleme
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  Anında Nakit / EFT
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={BUSINESS_INFO.telHref}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap tabular-nums"
              >
                <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Hemen Ara: {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/hizmet-bolgeleri')}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>İlçe Listesini İncele</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>
    </ChainSpine>
  );
}
