import { ReactNode, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Menu, MessageCircle, PhoneCall, X } from 'lucide-react';
import { BUSINESS_INFO, RoutePath } from '../data/businessData';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  children: ReactNode;
}

const NAV_LINKS: { path: RoutePath; label: string }[] = [
  { path: '/hakkimizda', label: 'Hakkımızda' },
  { path: '/hurda-cesitleri', label: 'Hurda Çeşitleri' },
  { path: '/hizmet-bolgeleri', label: 'Hizmet Bölgeleri' },
  { path: '/sss', label: 'SSS' },
  { path: '/iletisim', label: 'İletişim' },
];

const ALL_PAGES: { path: RoutePath; label: string }[] = [
  { path: '/', label: 'Ana Sayfa' },
  ...NAV_LINKS,
];

function toHashHref(path: RoutePath): string {
  return path === '/' ? '#/' : `#${path}`;
}

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Üst Navigasyon Çubuğu — 3 Bölgeli Kontrat */}
      <header className="sticky top-0 z-40 h-14 sm:h-16 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Bölge 1: Tek satırlık sade marka adı */}
          <a
            href={toHashHref('/')}
            onClick={(e) => handleLinkClick(e, '/')}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
          >
            {BUSINESS_INFO.brandName}
          </a>

          {/* Bölge 2: 5 adet tek satır metin navigasyon bağlantısı */}
          <nav aria-label="Ana menü" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={toHashHref(item.path)}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-amber-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-amber-400 rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Bölge 3: 1 ana aksiyon butonu + mobil menü düğmesi */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.telHref}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Hemen Ara</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Sayfa İlerleme Çizgisi (Kaydırma ile senkronize) */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: shouldReduceMotion ? 0 : scaleX, originX: 0 }}
          className="h-[2px] w-full bg-amber-500"
        />

        {/* Mobil Açılır Menü */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobil menü"
            className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 py-4 space-y-1 shadow-xl"
          >
            {ALL_PAGES.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={toHashHref(item.path)}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-slate-900 text-amber-400'
                      : 'text-slate-200 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* Ana İçerik */}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      {/* Kurumsal Alt Bilgi (Footer) */}
      <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-3">
              <a
                href={toHashHref('/')}
                onClick={(e) => handleLinkClick(e, '/')}
                className="text-xl font-extrabold text-white tracking-tight inline-block"
              >
                {BUSINESS_INFO.brandName}
              </a>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                Antalya merkezli ve Kundu çıkışlı ekiplerimizle tüm Antalya genelinde yerinde hurda alımı,
                otel ve şantiye sökümü, dijital kantar tartımı ve anında nakit veya EFT ödeme hizmeti sunuyoruz.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="font-mono font-semibold text-amber-400 hover:text-amber-300 tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-slate-400">Yetkili: {BUSINESS_INFO.ownerName}</span>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-white mb-4">Sayfalar</h3>
              <ul className="space-y-2.5 text-sm">
                {ALL_PAGES.map((item) => (
                  <li key={item.path}>
                    <a
                      href={toHashHref(item.path)}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      className={`transition-colors ${
                        currentPath === item.path
                          ? 'text-amber-400 font-medium'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-white mb-4">Hizmet Kapsamı</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Kundu, Kundu Oteller Bölgesi, Lara, Güzeloba, Altıntaş, Kemerağzı, Muratpaşa, Aksu,
                Kepez, Konyaaltı, Döşemealtı, Serik, Belek, Manavgat, Alanya, Kemer ve Antalya&apos;nın
                tüm ilçeleri.
              </p>
              <p className="text-xs text-slate-500 mt-4">{BUSINESS_INFO.workingHours}</p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.brandName} · Antalya Yerinde Hurda Alımı</p>
            <p>Şeffaf kantar tartımı ve anında ödeme güvencesi.</p>
          </div>
        </div>
      </footer>

      {/* Alt Köşelerde Sabit Hızlı Erişim Butonları */}
      <div className="fixed bottom-3 left-3 z-50">
        <a
          href={BUSINESS_INFO.telHref}
          aria-label="Hurdacı Hüseyin Hemen Ara"
          className="action-pulse-amber inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition-transform active:scale-95 whitespace-nowrap"
        >
          <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Hemen Ara</span>
        </a>
      </div>

      <div className="fixed bottom-3 right-3 z-50">
        <a
          href={BUSINESS_INFO.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile Hurda Fotoğrafı Gönder"
          className="action-pulse-whatsapp inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg transition-transform active:scale-95 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp Fotoğraf Gönder</span>
          <span className="sm:hidden">WhatsApp Fotoğraf</span>
        </a>
      </div>
    </div>
  );
}
