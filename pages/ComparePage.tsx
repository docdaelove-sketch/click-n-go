import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPARE_ROWS, Lang, RoutePath } from './data';

interface ComparePageProps {
  lang: Lang;
  navigate: (path: RoutePath) => void;
}

export function ComparePage({ lang, navigate }: ComparePageProps) {
  const isKo = lang === 'ko';

  return (
    <div>
      {/* Header */}
      <section className="bg-white pt-16 pb-14 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200 mb-4">
            {isKo ? '투명한 정면 비교 · 2026년 말레이시아 기준' : 'Transparent Head-to-Head Comparison · 2026'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 mb-4 tracking-tight break-keep">
            {isKo
              ? "Click 'n GO vs Wati · SleekFlow · Respond.io"
              : "Click 'n GO vs Top 3 WhatsApp Platforms"}
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto break-keep">
            {isKo
              ? '대기업용 비싼 DIY 툴과 로컬 매장 전용 올인원 서비스의 차이를 숫자로 직접 비교해 보세요.'
              : 'See why Malaysian salons, clinics, and service shops save 50%+ and launch 10x faster with Click \'n GO.'}
          </p>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-5 px-6 text-xs font-black uppercase tracking-wider text-slate-500">
                    {isKo ? '비교 항목' : 'Feature / Metric'}
                  </th>
                  <th className="py-5 px-6 text-sm font-black text-emerald-800 bg-emerald-50/70 border-x border-emerald-200/60">
                    Click 'n GO ⭐
                  </th>
                  <th className="py-5 px-6 text-sm font-bold text-slate-700">Wati.io</th>
                  <th className="py-5 px-6 text-sm font-bold text-slate-700">SleekFlow</th>
                  <th className="py-5 px-6 text-sm font-bold text-slate-700">Respond.io</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {COMPARE_ROWS.map((row, idx) => (
                  <tr key={idx} className={row.highlight ? 'bg-emerald-50/20' : ''}>
                    <td className="py-4 px-6 font-bold text-slate-800">
                      {isKo ? row.featureKo : row.featureEn}
                    </td>
                    <td className="py-4 px-6 font-extrabold text-emerald-800 bg-emerald-50/50 border-x border-emerald-200/60">
                      {row.clickngo}
                    </td>
                    <td className="py-4 px-6 text-slate-600">{row.wati}</td>
                    <td className="py-4 px-6 text-slate-600">{row.sleekflow}</td>
                    <td className="py-4 px-6 text-slate-600">{row.respond}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Honest Disclaimer & Positioning */}
          <div className="mt-10 bg-slate-900 text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-black mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#25D366]" />
                {isKo ? '솔직하게 말씀드립니다: 언제 Top 3가 더 나을까요?' : 'Honest Advice: When Should You Choose Top 3 Instead?'}
              </h3>
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                {isKo
                  ? '상담원 50명이 동시에 일하는 대기업이거나 Salesforce/HubSpot CRM과 8개 SNS를 복잡하게 엮어야 한다면 Respond.io나 SleekFlow가 맞습니다. 하지만 1~10명 규모의 로컬 매장이 최소 비용으로 24시간 예약·예약금·공식 홈페이지까지 한 번에 끝내고 싶다면 Click \'n GO가 압도적으로 유리합니다.'
                  : 'If you run a 50-agent enterprise call center needing Salesforce CRM and 8 social channels, choose Respond.io or SleekFlow. If you are a Malaysian local business wanting effortless 24/7 WhatsApp bookings, DuitNow deposits, and a synced website at half the price, Click \'n GO is built for you.'}
              </p>
            </div>
            <button
              onClick={() => navigate('/contact')}
              className="shrink-0 inline-flex items-center gap-2 bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-full transition"
            >
              {isKo ? '15일 무료 체험 신청' : 'Start 15-Day Free Trial'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
