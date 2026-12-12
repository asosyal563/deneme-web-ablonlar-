import { useEffect, useState } from 'react';
import { ArrowDown, BatteryCharging, Building2, Cable, Check, Layers, Package, Wind, Wrench } from 'lucide-react';
import { ChainMilestone, ChainSpine, RevealBlock, SafeImage } from '../components/ChainFlow';
import { WhatsAppQuoteBuilder } from '../components/WhatsAppQuoteBuilder';
import { SCRAP_TYPES, ScrapTypeItem } from '../data/businessData';

interface ScrapTypesPageProps {
  initialScrap?: string;
}

const CATEGORIES: Array<'Tümü' | ScrapTypeItem['category']> = [
  'Tümü',
  'Metal',
  'Kablo & Alaşım',
  'Ekipman & Şantiye',
];

function getScrapIcon(id: string) {
  switch (id) {
    case 'kablo':
      return Cable;
    case 'aku':
      return BatteryCharging;
    case 'klima-beyaz-esya':
      return Wind;
    case 'otel-santiye':
      return Building2;
    case 'sari-pirinc':
    case 'krom-paslanmaz':
      return Wrench;
    case 'diger':
      return Package;
    default:
      return Layers;
  }
}

export function ScrapTypesPage({ initialScrap }: ScrapTypesPageProps) {
  const [activeCategory, setActiveCategory] = useState<'Tümü' | ScrapTypeItem['category']>('Tümü');
  const [selectedScrapForQuote, setSelectedScrapForQuote] = useState<string>(initialScrap || 'Demir');

  useEffect(() => {
    if (initialScrap) {
      setSelectedScrapForQuote(initialScrap);
    }
  }, [initialScrap]);

  const filteredScraps =
    activeCategory === 'Tümü'
      ? SCRAP_TYPES
      : SCRAP_TYPES.filter((item) => item.category === activeCategory);

  const handleSelectScrap = (scrapName: string) => {
    setSelectedScrapForQuote(scrapName);
    const target = document.getElementById('hurda-teklif-formu');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ChainSpine>
      {/* Üst Başlık */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-medium text-amber-400">
              Alınan Hurda Çeşitleri · Antalya Güncel Alım Listesi
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Değerinde Satın Aldığımız Tüm Hurda Türleri
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Elinizdeki hurdanın kartına tıklayarak aşağıdaki WhatsApp teklif oluşturucuyu otomatik
              olarak o türle doldurabilir, kilonuzu girip saniyeler içinde fiyat alabilirsiniz.
            </p>
          </div>

          {/* Kategori Filtre Sekmeleri */}
          <div className="mt-8 inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-900 border border-slate-800">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 01. Hurda Kartları Izgarası */}
      <section className="bg-slate-50 py-14 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="01" label="Hurda Türünü Seçin ve WhatsApp Mesajı Oluşturun" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScraps.map((scrap, index) => {
              const IconComponent = getScrapIcon(scrap.id);
              const isSelected = selectedScrapForQuote === scrap.name;
              const showPhoto = Boolean(scrap.image) && index < 4;

              return (
                <RevealBlock
                  key={scrap.id}
                  delay={Math.min(index * 0.04, 0.2)}
                  className={`group rounded-2xl bg-white border transition-colors flex flex-col overflow-hidden ${
                    isSelected ? 'border-amber-500 ring-1 ring-amber-500/40' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {showPhoto && scrap.image ? (
                    <div className="h-44 bg-slate-900 overflow-hidden">
                      <SafeImage
                        src={scrap.image}
                        alt={`${scrap.shortTitle} – Hurdacı Hüseyin Antalya`}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        fallbackTitle={scrap.shortTitle}
                      />
                    </div>
                  ) : (
                    <div className="px-6 pt-6 flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center">
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-slate-500">{scrap.category}</span>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-xl font-bold text-slate-900">{scrap.shortTitle}</h2>
                        {showPhoto && (
                          <span className="text-xs font-medium text-slate-500 shrink-0">
                            {scrap.category}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{scrap.description}</p>

                      <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                        {scrap.examples.map((ex) => (
                          <li key={ex} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <div className="text-xs font-semibold text-slate-900 mb-1.5">
                          Değerlendirme Sınıfları
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {scrap.qualityGrades.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                      <p className="text-xs text-slate-500">{scrap.weighingNote}</p>
                      <button
                        type="button"
                        onClick={() => handleSelectScrap(scrap.name)}
                        className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        <span>{scrap.name} Seç &amp; Kilo Gir</span>
                        <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02. Seçili Hurda İçin Otomatik WhatsApp Oluşturucu */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="02" label="Seçilen Hurda İçin Otomatik WhatsApp Mesajı" />
          <WhatsAppQuoteBuilder
            id="hurda-teklif-formu"
            preselectedScrap={selectedScrapForQuote}
          />
        </div>
      </section>
    </ChainSpine>
  );
}
