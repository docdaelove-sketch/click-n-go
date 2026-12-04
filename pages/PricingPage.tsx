import React, { useState } from 'react';
import { Check, Globe, ChevronDown, ShieldCheck, ArrowRight } from 'lucide-react';
import { PRICING_TIERS, FAQ_ITEMS, Lang, RoutePath } from './data';

interface PricingPageProps {
  lang: Lang;
  navigate: (path: RoutePath) => void;
}

export function PricingPage({ lang, navigate }: PricingPageProps) {
  const isKo = lang === 'ko';
  const [annual, setAnnual] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>('pro');
  const [websiteAddons, setWebsiteAddons] = useState<Record<string, boolean>>({
    starter: false,
    pro: false,
    scale: true,
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleWebsiteAddon = (e: React.MouseEvent, tierId: string) => {
    e.stopPropagation();
    if (tierId === 'scale') return;
    setWebsiteAddons((prev) => ({ ...prev, [tierId]: !prev[tierId] }));
    setSelectedTier(tierId);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-white pt-16 pb-12 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200 mb-4">
            {isKo ? '투명한 월 구독 · 15일 무료 체험' : 'Transparent Monthly Plans · 15-Day Free Trial'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            {isKo ? '숨은 비용 0원, 투명한 월 구독 요금제' : 'Simple, Transparent Pricing in MYR'}
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
            {isKo
              ? '모든 플랜에 24시간 세팅 대행이 포함됩니다. 원하시면 +RM 100/월로 구글 시트 연동 공식 홈페이지도 추가하실 수 있습니다.'
              : 'Every plan includes 24-hour Done-For-You setup. Add a Google-Sheets synced shop website for +RM 100/mo (or get it FREE in Scale).'}
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 bg-slate-100 p-1.5 rounded-full border border-slate-200">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition ${
                !annual ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
              }`}
            >
              {isKo ? '월간 결제' : 'Monthly'}
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition flex items-center gap-1.5 ${
                annual ? 'bg-[#25D366] text-slate-950 shadow-sm' : 'text-slate-600'
              }`}
            >
              {isKo ? '연간 결제' : 'Annual'}
              <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-slate-950 text-white">
                -20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 3 Plans */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {PRICING_TIERS.map((tier) => {
              const basePrice = annual ? tier.yearlyRM : tier.monthlyRM;
              const hasWebsite = tier.id === 'scale' ? true : Boolean(websiteAddons[tier.id]);
              const price = basePrice + (tier.id !== 'scale' && hasWebsite ? 100 : 0);
              const isSelected = selectedTier === tier.id;
              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`rounded-3xl p-8 flex flex-col justify-between bg-white cursor-pointer relative transition-all duration-300 ${
                    isSelected
                      ? 'border-2 border-[#25D366] ring-4 ring-[#25D366]/20 shadow-[0_12px_40px_rgba(37,211,102,0.25)] scale-[1.03] z-10'
                      : 'border border-slate-200 shadow-sm hover:-translate-y-1.5 hover:border-emerald-400 hover:shadow-[0_12px_30px_rgba(37,211,102,0.16)]'
                  }`}
                >
                  <div>
                    {tier.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#25D366] text-slate-950 text-xs font-black px-4 py-1 rounded-full shadow">
                        {isKo ? '가장 인기 있는 플랜' : 'MOST POPULAR'}
                      </div>
                    )}
                    <div className="text-xs font-extrabold text-emerald-700 bg-emerald-50 inline-block px-3 py-1 rounded-full mb-3 border border-emerald-100">
                      {isKo ? tier.tagKo : tier.tagEn}
                    </div>
                    <h3 className="text-2xl font-black text-slate-950 mb-1">{tier.name}</h3>
                    <p className="text-sm text-slate-500 mb-6 min-h-[40px]">
                      {isKo ? tier.descKo : tier.descEn}
                    </p>

                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-lg font-bold text-slate-500">RM</span>
                      <span className="text-5xl font-black text-slate-950">{price}</span>
                      <span className="text-sm text-slate-500 font-medium">
                        / {isKo ? '월' : 'month'}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mb-6">
                      {annual
                        ? isKo
                          ? `연간 결제 기준 (월간 RM ${tier.monthlyRM})`
                          : `Billed annually (RM ${tier.monthlyRM}/mo monthly)`
                        : isKo
                        ? '15일 무료 체험 · 언제든 위약금 없이 해지'
                        : '15-day free trial · Cancel anytime'}
                    </div>

                    <ul className="space-y-3 mb-8 text-sm">
                      {(isKo ? tier.featuresKo : tier.featuresEn).map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-slate-700">
                          <Check className="w-4 h-4 text-[#16a34a] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={(e) => toggleWebsiteAddon(e, tier.id)}
                      className={`w-full mb-4 p-3.5 rounded-2xl border flex items-center justify-between text-xs transition ${
                        tier.id === 'scale'
                          ? 'bg-emerald-50 border-emerald-200 cursor-default'
                          : hasWebsite
                          ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-200 shadow-sm'
                          : 'bg-slate-50 border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
                      }`}
                    >
                      <span className="font-bold text-slate-800 flex items-center gap-2">
                        <Globe className={`w-4 h-4 ${hasWebsite ? 'text-blue-600' : 'text-slate-400'}`} />
                        {isKo ? '구글 시트 웹사이트 추가' : 'Add Google-Sheets Website'}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-black ${
                            tier.id === 'scale'
                              ? 'text-emerald-600'
                              : hasWebsite
                              ? 'text-blue-700'
                              : 'text-slate-700'
                          }`}
                        >
                          {tier.id === 'scale'
                            ? isKo
                              ? '무료 포함 ✓'
                              : 'INCLUDED FREE'
                            : hasWebsite
                            ? '+RM 100 ON'
                            : '+RM 100 / mo'}
                        </span>
                        {tier.id !== 'scale' && (
                          <span
                            className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                              hasWebsite ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                            }`}
                          >
                            <span className="w-4 h-4 rounded-full bg-white shadow-sm block" />
                          </span>
                        )}
                      </div>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/contact');
                      }}
                      className={`w-full py-3.5 rounded-xl font-extrabold text-sm transition flex items-center justify-center gap-2 ${
                        isSelected
                          ? 'bg-[#25D366] hover:bg-emerald-500 text-slate-950 shadow-md'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      {isKo ? `${tier.name} 15일 무료 시작` : `Start ${tier.name} Free Trial`}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Transparent Meta Fee Box */}
          <div className="mt-10 bg-blue-50/70 border border-blue-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-4">
            <ShieldCheck className="w-10 h-10 text-blue-600 shrink-0" />
            <div className="text-sm text-slate-700 leading-relaxed">
              <strong className="text-slate-950 block mb-1">
                {isKo
                  ? '투명한 메타(Meta) 공식 문자 요금 안내 (추가 수수료 0%)'
                  : '100% Transparent Meta WhatsApp Messaging Fees (0% Markup)'}
              </strong>
              {isKo
                ? '손님이 먼저 말을 걸어 AI가 24시간 내에 답장하는 대화(전체 업무의 95%)는 메타 요금 RM 0 (완전 무료)입니다. 가게가 먼저 발송하는 예약 전날 알림(~RM 0.06/건) 및 단체 프로모션(~RM 0.38/건)만 메타가 사장님 등록 카드로 실비 그대로 직접 청구합니다.'
                : 'Customer-initiated chats replied within 24 hours cost RM 0 in Meta fees. Only business-initiated outbound templates (24h reminders ~RM 0.06 or promo broadcasts ~RM 0.38) are billed directly by Meta to your linked card at official rates.'}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-950 mb-3">
              {isKo ? '자주 묻는 질문 (FAQ)' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-slate-600 text-sm">
              {isKo ? '사장님들이 도입 전 가장 많이 물어보시는 질문들입니다.' : 'Clear answers before you start your 15-day free trial.'}
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:bg-slate-100/60 transition"
                  >
                    <span>{isKo ? item.qKo : item.qEn}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-4 bg-white">
                      {isKo ? item.aKo : item.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
