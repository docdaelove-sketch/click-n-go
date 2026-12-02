import React from 'react';
import { ArrowRight, Globe, CheckCircle2 } from 'lucide-react';
import { EIGHT_INDUSTRIES, Lang, RoutePath } from './data';
import { LiveDemoSection } from '../components/ui/live-demo';

interface SolutionsPageProps {
  lang: Lang;
  navigate: (path: RoutePath) => void;
}

export function SolutionsPage({ lang, navigate }: SolutionsPageProps) {
  const isKo = lang === 'ko';

  return (
    <div>
      {/* Header */}
      <section className="bg-white pt-16 pb-14 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200 mb-4">
            {isKo ? '수요 검증 완료 · 8대 핵심 집중 업종' : 'Focused Expertise · 8 High-ROI Local Industries'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 mb-4 tracking-tight break-keep">
            {isKo
              ? '우리 업종에 딱 맞는 왓츠앱 AI 예약 자동화'
              : 'Purpose-Built WhatsApp AI for 8 Service Industries'}
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto break-keep">
            {isKo
              ? '모든 업종에 두루뭉술하게 만든 봇이 아닙니다. 예약·견적·노쇼 방지가 매출과 직결되는 8개 핵심 업종에 맞춰 사전 학습된 템플릿을 제공합니다.'
              : 'We don\'t sell generic empty bots. Every industry below comes with pre-trained multilingual workflows, calendar logic, and deposit templates.'}
          </p>
        </div>
      </section>

      {/* 8 Industry Cards */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EIGHT_INDUSTRIES.map((ind, idx) => (
              <div
                key={ind.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-emerald-300 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{ind.emoji}</span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      #{idx + 1} · Avg RM {ind.avgTicketRM}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                    {isKo ? ind.titleKo : ind.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {isKo ? ind.descKo : ind.descEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-start gap-1.5 text-xs font-bold text-emerald-700 mb-3">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#16a34a]" />
                    <span>{isKo ? ind.killerKo : ind.killerEn}</span>
                  </div>
                  <a
                    href={`#demo`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-900 hover:text-emerald-600"
                  >
                    {isKo ? '아래 실시간 데모 체험하기' : 'Try in Live Demo below'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Hair Salon Live Shop Website Callout */}
          <div className="mt-12 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-200 mb-1">
                {isKo ? '웹사이트 애드온 (+RM 100/월) 실제 예시' : 'Website Add-on (+RM 100/mo) Live Example'}
              </div>
              <h3 className="text-2xl font-black mb-2">
                {isKo
                  ? '구글 시트로 사장님이 직접 고치는 미용실 공식 홈페이지 샘플'
                  : 'See Our Google-Sheets Synced Hair Salon Website Sample'}
              </h3>
              <p className="text-emerald-100 text-sm max-w-xl">
                {isKo
                  ? '디자이너 소개, 스타일별 사진, 가격표를 구글 엑셀 1개로 수정하면 웹사이트와 왓츠앱 AI가 동시에 바뀌는 실제 구조를 직접 확인해 보세요.'
                  : 'Preview how stylists, style photos, and prices sync live from a single Google Sheet straight to both your shop website and WhatsApp AI.'}
              </p>
            </div>
            <button
              onClick={() => navigate('/salon-demo')}
              className="shrink-0 inline-flex items-center gap-2 bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold px-6 py-3.5 rounded-full shadow transition"
            >
              <Globe className="w-5 h-5" />
              {isKo ? '미용실 샘플 웹 열기' : 'Open Salon Website Sample'}
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Multi-Industry AI Simulator */}
      <LiveDemoSection lang={lang} />
    </div>
  );
}
