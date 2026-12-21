import React, { useState } from 'react';
import { Menu, X, Globe, ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { Lang, RoutePath, LEGAL_INFO, LANG_OPTIONS, NAV_I18N } from './data';

interface LayoutProps {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  children: React.ReactNode;
}

export function Layout({ currentPath, navigate, lang, setLang, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isKo = lang === 'ko';
  const navT = NAV_I18N[lang];

  const navItems: { path: RoutePath; label: string }[] = [
    { path: '/solutions', label: navT.solutions },
    { path: '/features', label: navT.features },
    { path: '/compare', label: navT.compare },
    { path: '/pricing', label: navT.pricing },
    { path: '/salon-demo', label: navT.samples },
  ];

  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <img
              src="/click_n_go_logo.png"
              alt="Click 'n GO"
              className="h-9 w-auto rounded-lg shadow-sm"
            />
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1">
                <span className="inline-flex items-baseline bg-[#11244d] px-2 py-0.5 rounded-md font-black text-base tracking-tight leading-none shadow-sm">
                  <span className="text-white">Click 'n</span>
                  <span className="text-[#fed100]">GO</span>
                </span>
                <span className="text-slate-500 font-bold text-[11px]">(to bed)</span>
              </div>
              <span className="text-[10px] text-emerald-600 font-bold tracking-wider uppercase mt-0.5">
                Official WhatsApp AI
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNav(e, item.path)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <div className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition ${
                    lang === opt.code
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-emerald-500 text-slate-950 font-extrabold text-sm px-4 py-2 rounded-full shadow-sm shadow-[#25D366]/30 transition"
            >
              {navT.trial}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="px-2.5 py-1.5 rounded-full text-xs font-bold border border-slate-200 bg-white text-slate-700"
              aria-label="Language"
            >
              {LANG_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-lg">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-bold ${
                  currentPath === item.path
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="block text-center bg-[#25D366] text-slate-950 font-extrabold py-3 rounded-xl mt-3"
            >
              {navT.trial}
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Official Pro Footer (Zero broken '#' links!) */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
            {/* Brand */}
            <div className="space-y-4">
              <a href="/" onClick={(e) => handleNav(e, '/')} className="flex items-center gap-2.5">
                <img
                  src="/click_n_go_logo.png"
                  alt="Click 'n GO"
                  className="h-9 w-auto rounded-lg"
                />
                <span className="text-white font-black text-lg">
                  Click 'n<span className="text-[#fed100]">GO</span>{' '}
                  <span className="text-xs text-slate-400 font-semibold">(to bed)</span>
                </span>
              </a>
              <p className="text-sm leading-relaxed">
                {isKo
                  ? '말레이시아 로컬 소상공인을 위한 공식 Meta WhatsApp Cloud API 기반 24시간 AI 예약·결제 자동화 및 구글 시트 연동 웹사이트 플랫폼.'
                  : 'Done-For-You 24/7 WhatsApp AI booking, DuitNow deposit verification, and Google-Sheets synced websites for Malaysian local businesses.'}
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-4 h-4" />
                Official Meta WhatsApp Cloud API
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                {isKo ? '서비스 안내' : 'Platform'}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="/solutions" onClick={(e) => handleNav(e, '/solutions')} className="hover:text-[#25D366] transition">
                    {isKo ? '8대 집중 업종 솔루션' : '8 Target Industries'}
                  </a>
                </li>
                <li>
                  <a href="/features" onClick={(e) => handleNav(e, '/features')} className="hover:text-[#25D366] transition">
                    {isKo ? '핵심 기능 & 구글 시트 웹사이트' : 'Features & Sheet Website'}
                  </a>
                </li>
                <li>
                  <a href="/compare" onClick={(e) => handleNav(e, '/compare')} className="hover:text-[#25D366] transition">
                    {isKo ? '타 유사 서비스와 비교' : 'Compare vs Similar Platforms'}
                  </a>
                </li>
                <li>
                  <a href="/salon-demo" onClick={(e) => handleNav(e, '/salon-demo')} className="hover:text-[#25D366] transition">
                    {isKo ? '미용실 샘플 홈페이지 보기' : 'Live Hair Salon Website Demo'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                {isKo ? '요금 및 문의' : 'Company'}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="/pricing" onClick={(e) => handleNav(e, '/pricing')} className="hover:text-[#25D366] transition">
                    {isKo ? '투명한 요금제 & FAQ' : 'Pricing & FAQ'}
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-[#25D366] transition">
                    {isKo ? '15일 무료 체험 신청' : 'Start 15-Day Free Trial'}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${LEGAL_INFO.email}`} className="hover:text-[#25D366] transition inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> {LEGAL_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                {isKo ? '법적 고지' : 'Legal & Compliance'}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="/privacy" onClick={(e) => handleNav(e, '/privacy')} className="hover:text-[#25D366] transition">
                    {isKo ? '개인정보처리방침 (Privacy Policy)' : 'Privacy Policy (PDPA)'}
                  </a>
                </li>
                <li>
                  <a href="/terms" onClick={(e) => handleNav(e, '/terms')} className="hover:text-[#25D366] transition">
                    {isKo ? '서비스 이용약관 (Terms of Service)' : 'Terms of Service'}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Business Bar (Must match Meta Business Verification & Stripe entity records exactly) */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-slate-500">
            <p className="leading-relaxed">
              © 2026 Click 'n GO (to bed). Operated by <strong className="text-slate-300">{LEGAL_INFO.companyName}</strong>{' '}
              ({LEGAL_INFO.entityType} · {LEGAL_INFO.regLabel}: {LEGAL_INFO.regNo} | {LEGAL_INFO.address}). All rights reserved.
            </p>
            <div className="flex items-center gap-3 shrink-0 font-bold text-slate-400">
              <span>DuitNow</span>
              <span>·</span>
              <span>FPX</span>
              <span>·</span>
              <span>Stripe</span>
              <span>·</span>
              <span>Meta Cloud API</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
