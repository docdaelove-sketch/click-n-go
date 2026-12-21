import React, { useEffect, useState } from 'react';
import { RoutePath } from './pages/data';
import { Lang, initialLang, persistLang } from './pages/i18n';
import { Layout } from './pages/Layout';
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { ComparePage } from './pages/ComparePage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage, PrivacyPolicyPage, TermsOfServicePage } from './pages/ContactLegalPages';
import { SalonDemoPage } from './pages/SalonDemoPage';

const ROUTES: RoutePath[] = ['/', '/solutions', '/features', '/compare', '/pricing', '/about', '/contact', '/privacy', '/terms', '/salon-demo'];

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  return (ROUTES.includes(clean as RoutePath) ? clean : '/') as RoutePath;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = (l: Lang) => {
    setLangState(l);
    persistLang(l);
  };

  useEffect(() => persistLang(lang), []);

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: RoutePath) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path === '/' ? '/' : `${path}/`);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0 });
  };

  const page = (() => {
    switch (currentPath) {
      case '/solutions':
        return <SolutionsPage lang={lang} navigate={navigate} />;
      case '/features':
        return <FeaturesPage lang={lang} navigate={navigate} />;
      case '/compare':
        return <ComparePage lang={lang} navigate={navigate} />;
      case '/pricing':
        return <PricingPage lang={lang} navigate={navigate} />;
      case '/about':
        return <AboutPage lang={lang} navigate={navigate} />;
      case '/contact':
        return <ContactPage lang={lang} />;
      case '/privacy':
        return <PrivacyPolicyPage lang={lang} />;
      case '/terms':
        return <TermsOfServicePage lang={lang} />;
      case '/salon-demo':
        return <SalonDemoPage lang={lang} />;
      default:
        return <HomePage lang={lang} navigate={navigate} />;
    }
  })();

  return (
    <Layout currentPath={currentPath} navigate={navigate} lang={lang} setLang={setLang}>
      {page}
    </Layout>
  );
}
