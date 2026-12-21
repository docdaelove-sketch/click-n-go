import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Lang, RoutePath, LEGAL_INFO, LANG_OPTIONS, NAV, waLink } from './data';
import { t } from './i18n';
import { Logo } from '../components/site/Logo';

interface LayoutProps {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  children: React.ReactNode;
}

const FOOTER = {
  blurb: {
    en: 'A WhatsApp assistant that answers customers, takes bookings and collects deposits for Malaysian service shops. Set up for you, in your language.',
    ms: 'Pembantu WhatsApp yang menjawab pelanggan, mengambil tempahan dan mengutip deposit untuk kedai servis di Malaysia. Kami sediakan untuk anda, dalam bahasa anda.',
    zh: '为马来西亚服务型商家打造的 WhatsApp 助理：回复客人、接预约、收订金。由我们帮您设置，用您的语言沟通。',
    ko: '말레이시아 서비스 매장을 위해 손님 응대, 예약, 예약금 수령을 대신하는 WhatsApp 비서입니다. 세팅은 저희가 해 드립니다.',
  },
  product: { en: 'Product', ms: 'Produk', zh: '产品', ko: '서비스' },
  company: { en: 'Company', ms: 'Syarikat', zh: '公司', ko: '회사' },
  sample: { en: 'Sample shop website', ms: 'Contoh laman web kedai', zh: '商店网站示例', ko: '매장 홈페이지 샘플' },
  compare: { en: 'Compare prices', ms: 'Banding harga', zh: '价格比较', ko: '가격 비교' },
  contact: { en: 'Contact', ms: 'Hubungi', zh: '联系我们', ko: '문의' },
  privacy: { en: 'Privacy policy', ms: 'Dasar privasi', zh: '隐私政策', ko: '개인정보처리방침' },
  terms: { en: 'Terms of service', ms: 'Terma perkhidmatan', zh: '服务条款', ko: '이용약관' },
  operated: { en: 'Operated by', ms: 'Dikendalikan oleh', zh: '运营方', ko: '운영' },
  platform: {
    en: 'Built on the WhatsApp Business Platform. WhatsApp is a trademark of Meta Platforms, Inc. Click \'n GO is not affiliated with or endorsed by Meta.',
    ms: 'Dibina di atas WhatsApp Business Platform. WhatsApp ialah tanda dagangan Meta Platforms, Inc. Click \'n GO tidak bergabung dengan atau disokong oleh Meta.',
    zh: '基于 WhatsApp Business Platform 构建。WhatsApp 是 Meta Platforms, Inc. 的商标。Click \'n GO 与 Meta 并无隶属或背书关系。',
    ko: 'WhatsApp Business Platform 기반 서비스입니다. WhatsApp은 Meta Platforms, Inc.의 상표이며, Click \'n GO는 Meta와 제휴하거나 보증받은 회사가 아닙니다.',
  },
};

export function Layout({ currentPath, navigate, lang, setLang, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { path: RoutePath; label: string }[] = [
    { path: '/solutions', label: t(lang, NAV.solutions) },
    { path: '/features', label: t(lang, NAV.features) },
    { path: '/pricing', label: t(lang, NAV.pricing) },
    { path: '/about', label: t(lang, NAV.about) },
  ];

  const go = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  const LangSwitch = () => (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-line bg-white p-0.5 text-[13px]"
    >
      {LANG_OPTIONS.map((opt) => (
        <button
          key={opt.code}
          type="button"
          lang={opt.htmlLang}
          aria-pressed={lang === opt.code}
          onClick={() => setLang(opt.code)}
          className={`whitespace-nowrap rounded-full px-2.5 py-1 font-semibold transition-colors ${
            lang === opt.code ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="/" onClick={(e) => go(e, '/')} aria-label="Click 'n GO home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={`${item.path}/`}
                onClick={(e) => go(e, item.path)}
                aria-current={currentPath === item.path ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors ${
                  currentPath === item.path ? 'text-pandan-dark' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LangSwitch />
            <a
              href="/contact/"
              onClick={(e) => go(e, '/contact')}
              className="rounded-full bg-pandan px-4 py-2 text-[15px] font-bold text-white transition-colors hover:bg-pandan-dark"
            >
              {t(lang, NAV.trial)}
            </a>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              aria-label="Language"
              className="rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold text-ink"
            >
              {LANG_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 text-ink"
              aria-expanded={mobileOpen}
              aria-label={t(lang, NAV.menu)}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-line bg-paper px-5 pb-5 pt-2 lg:hidden">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={`${item.path}/`}
                onClick={(e) => go(e, item.path)}
                className="block border-b border-line py-3 text-base font-semibold text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contact/"
              onClick={(e) => go(e, '/contact')}
              className="mt-4 block rounded-full bg-pandan py-3 text-center font-bold text-white"
            >
              {t(lang, NAV.trial)}
            </a>
          </div>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="bg-ink text-white/75">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div className="max-w-sm space-y-4">
              <Logo dark />
              <p className="text-sm leading-relaxed">{t(lang, FOOTER.blurb)}</p>
              <p className="text-sm">
                WhatsApp{' '}
                <a className="font-semibold text-white underline-offset-4 hover:underline" href={waLink()} target="_blank" rel="noopener">
                  {LEGAL_INFO.whatsappDisplay}
                </a>
                <br />
                Email{' '}
                <a className="font-semibold text-white underline-offset-4 hover:underline" href={`mailto:${LEGAL_INFO.email}`}>
                  {LEGAL_INFO.email}
                </a>
              </p>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-bold text-white">{t(lang, FOOTER.product)}</h2>
              <ul className="space-y-2.5 text-sm">
                {[
                  { path: '/solutions' as RoutePath, label: t(lang, NAV.solutions) },
                  { path: '/features' as RoutePath, label: t(lang, NAV.features) },
                  { path: '/pricing' as RoutePath, label: t(lang, NAV.pricing) },
                  { path: '/compare' as RoutePath, label: t(lang, FOOTER.compare) },
                  { path: '/salon-demo' as RoutePath, label: t(lang, FOOTER.sample) },
                ].map((l) => (
                  <li key={l.path}>
                    <a href={`${l.path}/`} onClick={(e) => go(e, l.path)} className="hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-bold text-white">{t(lang, FOOTER.company)}</h2>
              <ul className="space-y-2.5 text-sm">
                {[
                  { path: '/about' as RoutePath, label: t(lang, NAV.about) },
                  { path: '/contact' as RoutePath, label: t(lang, FOOTER.contact) },
                  { path: '/privacy' as RoutePath, label: t(lang, FOOTER.privacy) },
                  { path: '/terms' as RoutePath, label: t(lang, FOOTER.terms) },
                ].map((l) => (
                  <li key={l.path}>
                    <a href={`${l.path}/`} onClick={(e) => go(e, l.path)} className="hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 space-y-2 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/60">
            <p>
              © 2026 Click 'n GO. {t(lang, FOOTER.operated)} <strong className="text-white/85">{LEGAL_INFO.companyName}</strong>, {LEGAL_INFO.entityType} ({LEGAL_INFO.regLabel}: {LEGAL_INFO.regNo}), {LEGAL_INFO.address}.
            </p>
            <p>{t(lang, FOOTER.platform)}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
