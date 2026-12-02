import React, { useState, useEffect } from 'react';
import { Lang, RoutePath } from './pages/data';
import { Layout } from './pages/Layout';
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { ComparePage } from './pages/ComparePage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage, PrivacyPolicyPage, TermsOfServicePage } from './pages/ContactLegalPages';
import { SalonDemoPage } from './pages/SalonDemoPage';

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  const valid: RoutePath[] = [
    '/',
    '/solutions',
    '/features',
    '/compare',
    '/pricing',
    '/contact',
    '/privacy',
    '/terms',
    '/salon-demo',
  ];
  return (valid.includes(clean as RoutePath) ? clean : '/') as RoutePath;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: RoutePath) => {
    if (path !== currentPath) {
      const targetUrl = path === '/' ? '/' : `${path}/`;
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout currentPath={currentPath} navigate={navigate} lang={lang} setLang={setLang}>
      {currentPath === '/' && <HomePage lang={lang} navigate={navigate} />}
      {currentPath === '/solutions' && <SolutionsPage lang={lang} navigate={navigate} />}
      {currentPath === '/features' && <FeaturesPage lang={lang} navigate={navigate} />}
      {currentPath === '/compare' && <ComparePage lang={lang} navigate={navigate} />}
      {currentPath === '/pricing' && <PricingPage lang={lang} navigate={navigate} />}
      {currentPath === '/contact' && <ContactPage lang={lang} />}
      {currentPath === '/privacy' && <PrivacyPolicyPage lang={lang} />}
      {currentPath === '/terms' && <TermsOfServicePage lang={lang} />}
      {currentPath === '/salon-demo' && <SalonDemoPage lang={lang} />}
    </Layout>
  );
}
