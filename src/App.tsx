import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { FAQ_ITEMS, PAGE_SEO, RoutePath } from './data/businessData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { RegionsPage } from './pages/RegionsPage';
import { ScrapTypesPage } from './pages/ScrapTypesPage';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/hakkimizda',
  '/hurda-cesitleri',
  '/hizmet-bolgeleri',
  '/sss',
  '/iletisim',
];

function normalizeRouteCandidate(raw: string): RoutePath | null {
  const cleaned = raw.replace(/^#/, '').replace(/\/+$/, '') || '/';
  if (cleaned === '/index.html' || cleaned === '/index') return '/';
  if (VALID_PATHS.includes(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return null;
}

function getInitialRoute(): RoutePath {
  if (window.location.hash) {
    const fromHash = normalizeRouteCandidate(window.location.hash);
    if (fromHash) return fromHash;
  }
  const fromPath = normalizeRouteCandidate(window.location.pathname);
  return fromPath || '/';
}

function updateMetaTag(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() => getInitialRoute());
  const [preselectedScrap, setPreselectedScrap] = useState<string | undefined>(undefined);

  const navigate = useCallback((path: RoutePath, scrapName?: string) => {
    setPreselectedScrap(scrapName);
    const targetHash = path === '/' ? '#/' : `#${path}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({}, '', targetHash);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getInitialRoute());
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[currentPath] || PAGE_SEO['/'];
    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'content', seo.description);
    updateMetaTag('meta[property="og:title"]', 'content', seo.title);
    updateMetaTag('meta[property="og:description"]', 'content', seo.description);
    updateMetaTag('meta[name="twitter:title"]', 'content', seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'content', seo.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.origin + window.location.pathname + (currentPath === '/' ? '' : `#${currentPath}`));

    // SSS sayfasında FAQPage yapısal verisi ekle
    const existingFaqLd = document.getElementById('faq-jsonld');
    if (currentPath === '/sss') {
      if (!existingFaqLd) {
        const script = document.createElement('script');
        script.id = 'faq-jsonld';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        });
        document.head.appendChild(script);
      }
    } else if (existingFaqLd) {
      existingFaqLd.remove();
    }
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case '/hakkimizda':
        return <AboutPage onNavigate={navigate} />;
      case '/hurda-cesitleri':
        return <ScrapTypesPage initialScrap={preselectedScrap} />;
      case '/hizmet-bolgeleri':
        return <RegionsPage />;
      case '/sss':
        return <FaqPage onNavigate={navigate} />;
      case '/iletisim':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}
