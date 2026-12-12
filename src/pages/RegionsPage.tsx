import { useMemo, useState } from 'react';
import { ArrowDown, Clock, MapPin, PhoneCall, Search, Truck } from 'lucide-react';
import { ChainMilestone, ChainSpine, RevealBlock } from '../components/ChainFlow';
import { WhatsAppQuoteBuilder } from '../components/WhatsAppQuoteBuilder';
import { BUSINESS_INFO, DistrictItem, SERVICE_REGIONS } from '../data/businessData';

export function RegionsPage() {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Kundu');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allDistrictCards = useMemo<DistrictItem[]>(() => {
    return SERVICE_REGIONS.flatMap((group) => group.districts);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return [];
    return allDistrictCards.filter(
      (item) =>
        item.name.toLocaleLowerCase('tr-TR').includes(q) ||
        item.detail.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [searchQuery, allDistrictCards]);

  const handleChooseDistrict = (name: string) => {
    const cleanName = name.includes('&') ? name.split('&')[0].trim() : name;
    setSelectedDistrict(cleanName);
    const el = document.getElementById('bolge-teklif');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ChainSpine>
      {/* Üst Başlık & Hızlı Bölge Arama */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs sm:text-sm font-medium text-amber-400">
                Antalya Geneli Hizmet Ağımız · Merkez Çıkış: Kundu
              </span>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Kundu’dan Tüm Antalya İlçelerine Hızlı Araç Yönlendirme
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Kundu ve Kundu Oteller Bölgesi merkezli filomuzla Muratpaşa, Aksu, Kepez,
                Konyaaltı, Döşemealtı başta olmak üzere Serik’ten Alanya’ya, Kemer’den Kaş’a
                kadar tüm Antalya ilçelerinde yerinde alım yapıyoruz.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
              <div className="flex items-center gap-2 text-amber-400 text-sm font-bold">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Bölgenize Varış Süresini Sorgulayın</span>
              </div>

              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="İlçe veya semt yazın (ör. Lara, Belek, Kepez)..."
                  aria-label="Antalya ilçe veya semt ara"
                  className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {searchQuery.trim() !== '' && (
                <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2 max-h-56 overflow-y-auto">
                  {searchResults.length > 0 ? (
                    searchResults.map((res) => (
                      <div
                        key={res.name}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-slate-900 border border-slate-800"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-white truncate">{res.name}</div>
                          <div className="text-xs text-slate-400 truncate">
                            <span className="font-mono text-amber-400 tabular-nums">{res.eta}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{res.vehicle}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleChooseDistrict(res.name)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shrink-0 whitespace-nowrap"
                        >
                          Araç İste
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-slate-400 p-2">
                      Aradığınız semt Antalya il sınırları içindeyse doğrudan telefon veya WhatsApp ile
                      araç yönlendiriyoruz.
                    </div>
                  )}
                </div>
              )}

              <a
                href={BUSINESS_INFO.telHref}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors tabular-nums"
              >
                <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Direkt Ara: {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bölge Grupları (Zincir Akışıyla 01, 02, 03) */}
      {SERVICE_REGIONS.map((group, idx) => {
        const isDark = idx === 1;
        return (
          <section
            key={group.id}
            className={`py-14 lg:py-20 border-b ${
              isDark
                ? 'bg-slate-900 text-white border-slate-800'
                : 'bg-white text-slate-900 border-slate-200/80'
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
              <ChainMilestone
                index={`0${idx + 1}`}
                label={group.title}
                dark={isDark}
              />

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{group.title}</h2>
                  <p className={`mt-2 text-sm sm:text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {group.subtitle}
                  </p>
                </div>
                <div
                  className={`inline-flex items-center gap-2 text-xs font-mono font-semibold shrink-0 ${
                    isDark ? 'text-amber-400' : 'text-amber-700'
                  }`}
                >
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{group.dispatchWindow}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.districts.map((dist) => (
                  <RevealBlock
                    key={dist.name}
                    className={`rounded-xl p-5 border flex flex-col justify-between transition-colors ${
                      isDark
                        ? 'bg-slate-950/60 border-slate-800 hover:border-amber-500/60'
                        : 'bg-slate-50 border-slate-200 hover:border-amber-500'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <MapPin
                            className={`w-4 h-4 shrink-0 ${isDark ? 'text-amber-400' : 'text-amber-600'}`}
                            aria-hidden="true"
                          />
                          <h3 className="text-base font-bold truncate">{dist.name}</h3>
                        </div>
                        <span
                          className={`text-xs font-mono font-semibold tabular-nums shrink-0 ${
                            isDark ? 'text-amber-400' : 'text-amber-700'
                          }`}
                        >
                          {dist.eta}
                        </span>
                      </div>
                      <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {dist.detail}
                      </p>
                      <p className={`mt-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Ekipman: {dist.vehicle}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChooseDistrict(dist.name)}
                      className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold transition-colors w-fit ${
                        isDark
                          ? 'text-amber-400 hover:text-amber-300'
                          : 'text-slate-900 hover:text-amber-600'
                      }`}
                    >
                      <span>{dist.name} için Araç İste</span>
                      <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* 04. Seçilen Bölge İçin Hızlı Teklif */}
      <section className="bg-slate-50 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-16 lg:pl-20">
          <ChainMilestone index="04" label="Bölgenizden Hızlı WhatsApp Mesajı Oluşturun" />
          <WhatsAppQuoteBuilder id="bolge-teklif" preselectedDistrict={selectedDistrict} />
        </div>
      </section>
    </ChainSpine>
  );
}
