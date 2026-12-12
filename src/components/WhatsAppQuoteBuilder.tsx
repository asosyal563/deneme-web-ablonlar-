import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  PhoneCall,
  Plus,
  Scale,
  Trash2,
} from 'lucide-react';
import { ALL_DISTRICTS_FLAT, BUSINESS_INFO, SCRAP_TYPES } from '../data/businessData';

interface WhatsAppQuoteBuilderProps {
  preselectedScrap?: string;
  preselectedDistrict?: string;
  id?: string;
}

interface ScrapCartItem {
  id: string;
  scrap: string;
  amount: string;
  unit: 'kg' | 'ton';
}

const WEIGHT_PRESETS = [
  { label: '50 kg', amount: '50', unit: 'kg' as const },
  { label: '100 kg', amount: '100', unit: 'kg' as const },
  { label: '250 kg', amount: '250', unit: 'kg' as const },
  { label: '500 kg', amount: '500', unit: 'kg' as const },
  { label: '1 Ton', amount: '1', unit: 'ton' as const },
  { label: '5+ Ton', amount: '5+', unit: 'ton' as const },
];

const FACILITY_TYPES = [
  'Otel Tadilatı / Chiller & VRF',
  'İnşaat Şantiyesi / Demir & İskele',
  'Fabrika / Sanayi Tesisi',
  'Kazan Dairesi & Trafo Panosu',
];

export function WhatsAppQuoteBuilder({
  preselectedScrap,
  preselectedDistrict,
  id = 'teklif-olustur',
}: WhatsAppQuoteBuilderProps) {
  const [mode, setMode] = useState<'standard' | 'dismantling'>('standard');
  const [selectedScrap, setSelectedScrap] = useState<string>(preselectedScrap || 'Demir');
  const [amount, setAmount] = useState<string>('250');
  const [unit, setUnit] = useState<'kg' | 'ton'>('kg');
  const [cartItems, setCartItems] = useState<ScrapCartItem[]>([]);

  // Otel / Şantiye Söküm Alanları
  const [facilityType, setFacilityType] = useState<string>(FACILITY_TYPES[0]);
  const [needsEquipment, setNeedsEquipment] = useState<'Evet (Vinç / Kesim Ekibi)' | 'Hayır (Hazır Yük)'>(
    'Evet (Vinç / Kesim Ekibi)'
  );
  const [dismantlingTonnage, setDismantlingTonnage] = useState<string>('2+ Ton');

  // Ortak Konum Alanları
  const [district, setDistrict] = useState<string>(preselectedDistrict || 'Kundu');
  const [addressDetail, setAddressDetail] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedScrap) {
      setMode('standard');
      setSelectedScrap(preselectedScrap);
    }
  }, [preselectedScrap]);

  useEffect(() => {
    if (preselectedDistrict) {
      setDistrict(preselectedDistrict);
    }
  }, [preselectedDistrict]);

  const cleanAmount = amount.trim() || 'Belirtilmedi';
  const formattedQuantity =
    cleanAmount === 'Belirtilmedi' ? 'Keşif gerekli' : `${cleanAmount} ${unit}`;

  const locationString = addressDetail.trim()
    ? `${district} (${addressDetail.trim()})`
    : district;

  const handleAddToList = () => {
    const qtyLabel = cleanAmount === 'Belirtilmedi' ? 'Belirsiz' : cleanAmount;
    setCartItems((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        scrap: selectedScrap,
        amount: qtyLabel,
        unit,
      },
    ]);
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const whatsappMessage = useMemo(() => {
    if (mode === 'dismantling') {
      return `Merhaba Hurdacı Hüseyin, ${locationString} bölgesinde ${facilityType} kapsamında toplu hurda ve söküm işimiz var. Tahmini miktar: ${dismantlingTonnage}, Vinç/Kesim ihtiyacı: ${needsEquipment}. Yerinde keşif ve fiyat bilgisi alabilir miyim?`;
    }

    if (cartItems.length > 0) {
      const itemsText = cartItems
        .map((item) => `${item.amount} ${item.unit} ${item.scrap}`)
        .join(', ');
      return `Merhaba Hurdacı Hüseyin, ${locationString} bölgesinden karma hurdalarım var: ${itemsText}. Fiyat ve yerinde alım için bilgi alabilir miyim?`;
    }

    return `Merhaba Hurdacı Hüseyin, ${locationString} bölgesinden ${selectedScrap} hurdam var. Tahmini miktar: ${formattedQuantity}. Fiyat ve alım için bilgi alabilir miyim?`;
  }, [
    mode,
    locationString,
    facilityType,
    dismantlingTonnage,
    needsEquipment,
    cartItems,
    selectedScrap,
    formattedQuantity,
  ]);

  const whatsappHref = `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(whatsappMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
    >
      {/* Üst Başlık ve Mod Seçici */}
      <div className="bg-slate-900 px-6 py-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 id={`${id}-heading`} className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Hızlı Teklif &amp; WhatsApp Mesaj Oluşturucu
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Tekli hurda, çoklu karma liste veya otel/şantiye sökümü seçerek mesajınızı otomatik oluşturun.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-950 border border-slate-800 self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setMode('standard')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'standard'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Standart Hurda Alımı</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('dismantling')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'dismantling'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Otel / Şantiye Sökümü</span>
          </button>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sol Kolon: Seçimler */}
        <div className="lg:col-span-7 space-y-6">
          {mode === 'standard' ? (
            <>
              {/* 1. Hurda Türü */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-3">
                  1. Hurda Türünü Seçin
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {SCRAP_TYPES.map((scrap) => {
                    const active = selectedScrap === scrap.name;
                    return (
                      <button
                        key={scrap.id}
                        type="button"
                        onClick={() => setSelectedScrap(scrap.name)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2.5 rounded-lg text-left text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                          active
                            ? 'bg-slate-900 text-amber-400 border-slate-900 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {scrap.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Tahmini Miktar / Kilo + Çoklu Ekleme */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label htmlFor={`${id}-amount`} className="text-sm font-semibold text-slate-900">
                    2. Tahmini Miktar / Kilo
                  </label>
                  <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setUnit('kg')}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        unit === 'kg'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Kilogram (kg)
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnit('ton')}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        unit === 'ton'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Ton
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <input
                      id={`${id}-amount`}
                      type="text"
                      inputMode="decimal"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Örn: 250"
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-semibold text-slate-500 uppercase">
                      {unit}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToList}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                    <span>Karma Listeye Ekle</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {WEIGHT_PRESETS.map((preset) => {
                    const isSelected = amount === preset.amount && unit === preset.unit;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setAmount(preset.amount);
                          setUnit(preset.unit);
                        }}
                        className={`px-3 py-1.5 rounded-md text-xs font-mono tabular-nums border transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950 border-amber-500 font-semibold'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                {/* Eklenen Karma Kalemler */}
                {cartItems.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>Mesaja Eklenen Karma Hurdalar ({cartItems.length})</span>
                      <button
                        type="button"
                        onClick={() => setCartItems([])}
                        className="text-slate-500 hover:text-slate-900 underline"
                      >
                        Listeyi Temizle
                      </button>
                    </div>
                    <ul className="space-y-1.5">
                      {cartItems.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm"
                        >
                          <span className="font-medium text-slate-900">
                            <span className="font-mono font-bold text-amber-700 tabular-nums">
                              {item.amount} {item.unit}
                            </span>{' '}
                            {item.scrap}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            aria-label={`${item.scrap} kalemini kaldır`}
                            className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Otel / Şantiye Sökümü Alanları */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-3">
                  1. Tesis / Proje Türünü Seçin
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FACILITY_TYPES.map((type) => {
                    const active = facilityType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFacilityType(type)}
                        className={`min-h-[44px] px-3.5 py-2.5 rounded-lg text-left text-xs sm:text-sm font-medium border transition-colors ${
                          active
                            ? 'bg-slate-900 text-amber-400 border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${id}-tonnage`} className="block text-sm font-semibold text-slate-900 mb-2">
                    2. Tahmini Tonaj
                  </label>
                  <select
                    id={`${id}-tonnage`}
                    value={dismantlingTonnage}
                    onChange={(e) => setDismantlingTonnage(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="500 kg – 2 Ton">500 kg – 2 Ton</option>
                    <option value="2+ Ton">2 – 10 Ton</option>
                    <option value="10+ Ton">10 – 50 Ton</option>
                    <option value="50+ Ton (Büyük Proje)">50+ Ton (Büyük Proje)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Ekipman &amp; Söküm İhtiyacı
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Evet (Vinç / Kesim Ekibi)', 'Hayır (Hazır Yük)'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setNeedsEquipment(opt)}
                        className={`min-h-[44px] px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                          needsEquipment === opt
                            ? 'bg-slate-900 text-amber-400 border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt.startsWith('Evet') ? 'Vinç / Söküm Gerekli' : 'Yüklemeye Hazır'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 3. Antalya İlçe / Semt & Adres */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${id}-district`} className="block text-sm font-semibold text-slate-900 mb-2">
                3. Antalya İlçe / Semt
              </label>
              <div className="relative">
                <MapPin
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id={`${id}-district`}
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                >
                  {ALL_DISTRICTS_FLAT.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor={`${id}-address`} className="block text-sm font-semibold text-slate-900 mb-2">
                Mahalle / Otel / Şantiye (Opsiyonel)
              </label>
              <input
                id={`${id}-address`}
                type="text"
                value={addressDetail}
                onChange={(e) => setAddressDetail(e.target.value)}
                placeholder="Örn: Özlü Mah. veya Otel adı"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Sağ Kolon: Otomatik WhatsApp Önizleme ve Gönderim */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900 rounded-xl p-6 text-white border border-slate-800">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <span className="text-xs font-semibold tracking-wide text-amber-400">
                Otomatik Hazırlanan WhatsApp Mesajı
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kopyala</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 rounded-lg bg-slate-950/70 border border-slate-800 p-4 text-sm leading-relaxed text-slate-100">
              “{whatsappMessage}”
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-3 text-xs border-t border-slate-800 pt-4">
              <div>
                <dt className="text-slate-400">Hizmet Modu</dt>
                <dd className="font-semibold text-white mt-0.5 truncate">
                  {mode === 'dismantling'
                    ? 'Otel / Şantiye Sökümü'
                    : cartItems.length > 0
                      ? `Karma Liste (${cartItems.length} kalem)`
                      : selectedScrap}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Tahmini Miktar</dt>
                <dd className="font-mono font-semibold text-amber-400 mt-0.5 tabular-nums truncate">
                  {mode === 'dismantling'
                    ? dismantlingTonnage
                    : cartItems.length > 0
                      ? 'Çoklu Kalem'
                      : formattedQuantity}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-slate-400">Konum</dt>
                <dd className="font-semibold text-white mt-0.5 truncate">{locationString}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp&apos;tan Gönder</span>
            </a>

            <a
              href={BUSINESS_INFO.telHref}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-colors whitespace-nowrap tabular-nums"
            >
              <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Direkt Ara: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
