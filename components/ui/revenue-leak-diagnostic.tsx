import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { EIGHT_INDUSTRIES, Lang, RoutePath } from '../../pages/data';

interface Props {
  lang: Lang;
  navigate: (path: RoutePath) => void;
}

export function RevenueLeakDiagnostic({ lang, navigate }: Props) {
  const isKo = lang === 'ko';
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>('salon');
  const [dailyChats, setDailyChats] = useState<number>(15);
  const [replySpeed, setReplySpeed] = useState<'under5' | '30to60' | '2to4h' | 'nextday'>('2to4h');

  const activeIndustry =
    EIGHT_INDUSTRIES.find((i) => i.id === selectedIndustryId) || EIGHT_INDUSTRIES[0];

  const dropOffMap = {
    under5: 0.12,
    '30to60': 0.26,
    '2to4h': 0.42,
    nextday: 0.58,
  };
  const noShowRateMap: Record<string, number> = {
    salon: 0.12,
    spa: 0.12,
    clinic: 0.1,
    auto: 0.08,
    tuition: 0.08,
    aircond: 0.1,
    cleaning: 0.12,
    customfnb: 0.1,
  };

  const monthlyQualified = dailyChats * 26 * 0.25;
  const dropRate = dropOffMap[replySpeed];
  const noShowRate = noShowRateMap[activeIndustry.id] ?? 0.1;

  const missedCustomers = Math.max(1, Math.round(monthlyQualified * dropRate * 0.35));
  const slowReplyLossRM = missedCustomers * activeIndustry.avgTicketRM;

  const estBooked = Math.max(10, Math.round(monthlyQualified * (1 - dropRate) * 0.5));
  const noShowCount = Math.max(1, Math.round(estBooked * noShowRate));
  const noShowLossRM = noShowCount * activeIndustry.avgTicketRM;

  const wastedHoursMonth = Math.max(4, Math.round((dailyChats * 3 * 26) / 60));
  const totalMonthlyLeakRM = slowReplyLossRM + noShowLossRM;
  const totalYearlyLeakRM = totalMonthlyLeakRM * 12;
  const conservativeRecoveryRM = Math.round(totalMonthlyLeakRM * 0.5);
  const savedHoursMonth = Math.round(wastedHoursMonth * 0.85);

  const go = (e: React.MouseEvent, p: RoutePath) => {
    e.preventDefault();
    navigate(p);
  };

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: 3 Habit Inputs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-rose-300 bg-rose-500/15 border border-rose-400/30 px-3 py-1 rounded-full mb-4">
              <Calculator className="w-3.5 h-3.5" />
              {isKo ? '숨은 매출 누수 3대 진단기' : 'Hidden Revenue Leak Diagnostic'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black leading-[1.32] mb-3 break-keep">
              {isKo
                ? '사장님도 모르게 매달 새고 있는 매출, 지금 진단해 보세요'
                : 'How Much Revenue Is Quietly Leaking From Your WhatsApp?'}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-7 break-keep">
              {isKo
                ? '단순 곱셈이 아닙니다. 업종 평균 노쇼율과 야간·지연 답장 이탈률을 바탕으로 지금 놓치고 있는 손님과 낭비 시간을 보여드립니다.'
                : 'Select your industry, daily inquiry volume, and current reply speed to uncover hidden losses from slow replies, after-hours chats, and unpaid no-shows.'}
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  1. {isKo ? '내 업종 선택 (평균 객단가·노쇼율 자동 적용)' : 'Your Industry (Auto-applies avg ticket & no-show rate)'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {EIGHT_INDUSTRIES.map((ind) => {
                    const active = ind.id === selectedIndustryId;
                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => setSelectedIndustryId(ind.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold text-left border transition flex items-center gap-1.5 ${
                          active
                            ? 'bg-[#25D366] text-slate-950 border-[#25D366]'
                            : 'bg-slate-900/70 text-slate-300 border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <span>{ind.emoji}</span>
                        <span className="truncate">{isKo ? ind.titleKo : ind.titleEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-200">
                    2. {isKo ? '하루 평균 왓츠앱 문의 수' : 'Average Daily WhatsApp Inquiries'}
                  </span>
                  <span className="text-[#25D366]">
                    {dailyChats} {isKo ? '건 / 일' : 'chats / day'}
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={5}
                  value={dailyChats}
                  onChange={(e) => setDailyChats(Number(e.target.value))}
                  className="w-full accent-[#25D366] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  3. {isKo ? '현재 평균 답장 속도 (업무·야간 포함)' : 'Current Average Reply Speed (incl. busy/night hours)'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'under5', en: 'Under 5 mins (excl. night)', ko: '5분 이내 (야간 제외)' },
                      { id: '30to60', en: '30–60 mins', ko: '30분 ~ 1시간' },
                      { id: '2to4h', en: '2–4 hours (After work)', ko: '2 ~ 4시간 (업무 후)' },
                      { id: 'nextday', en: 'Next morning', ko: '다음 날 아침' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setReplySpeed(opt.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition ${
                        replySpeed === opt.id
                          ? 'bg-white text-slate-950 border-white'
                          : 'bg-slate-900/70 text-slate-300 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      {isKo ? opt.ko : opt.en}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: 3-Part Shocking Leak Breakdown */}
          <div className="lg:col-span-6 bg-slate-950/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="text-center pb-5 border-b border-slate-800">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-1.5">
                {isKo ? '지금 방식 그대로 두면 1년에 새는 예상 매출' : 'Estimated Annual Revenue Quietly Leaking'}
              </div>
              <div className="text-4xl sm:text-5xl font-black text-rose-400">
                RM {totalYearlyLeakRM.toLocaleString()}
                <span className="text-base font-bold text-slate-400"> / {isKo ? '년' : 'yr'}</span>
              </div>
              <div className="text-xs text-slate-400 mt-1.5">
                {isKo
                  ? `(매달 약 RM ${totalMonthlyLeakRM.toLocaleString()} 손실 · 업종 평균 객단가 RM ${activeIndustry.avgTicketRM} 기준)`
                  : `(~RM ${totalMonthlyLeakRM.toLocaleString()}/mo based on avg RM ${activeIndustry.avgTicketRM} ticket)`}
              </div>
            </div>

            <div className="space-y-3 text-left">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold text-rose-300 mb-0.5">
                    🌙 {isKo ? '누수 ① 야간·답장 지연으로 말없이 이탈' : 'Leak 1 · After-Hours & Slow-Reply Drop-Off'}
                  </div>
                  <div className="text-xs text-slate-400">
                    {isKo
                      ? `매달 약 ${missedCustomers}명의 손님이 답장을 기다리다 타 업체로 이동`
                      : `~${missedCustomers} leads/mo leave silently while waiting for replies`}
                  </div>
                </div>
                <div className="text-right font-black text-sm text-rose-400 shrink-0">
                  -RM {slowReplyLossRM.toLocaleString()}/mo
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold text-amber-300 mb-0.5">
                    👻 {isKo ? '누수 ② 예약금·알림 없는 노쇼(예약 부도)' : 'Leak 2 · Unpaid No-Shows & Empty Slots'}
                  </div>
                  <div className="text-xs text-slate-400">
                    {isKo
                      ? `업종 평균 노쇼율 ${Math.round(noShowRate * 100)}% 기준 매달 약 ${noShowCount}건 빈 시간 발생`
                      : `~${noShowCount} no-shows/mo at ${Math.round(noShowRate * 100)}% industry average`}
                  </div>
                </div>
                <div className="text-right font-black text-sm text-amber-300 shrink-0">
                  -RM {noShowLossRM.toLocaleString()}/mo
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold text-sky-300 mb-0.5">
                    ⏰ {isKo ? '누수 ③ 반복 질문 복붙하느라 버리는 시간' : 'Leak 3 · Wasted Staff Typing Hours'}
                  </div>
                  <div className="text-xs text-slate-400">
                    {isKo
                      ? `단순 가격·예약 응대(건당 3분)로 매달 약 ${(wastedHoursMonth / 8).toFixed(1)}일 근무시간 소모`
                      : `Repetitive FAQ replies (~3 mins/chat) eating your team's time`}
                  </div>
                </div>
                <div className="text-right font-black text-sm text-sky-300 shrink-0">
                  {wastedHoursMonth} {isKo ? '시간/월' : 'hrs/mo'}
                </div>
              </div>
            </div>

            <div className="bg-emerald-500/15 border border-[#25D366]/50 rounded-2xl p-4 text-center">
              <div className="text-xs font-bold text-emerald-300 mb-1">
                {isKo
                  ? "✨ Click 'n GO로 이 중 절반(50%)만 막아도"
                  : "✨ Recover Just 50% With Click 'n GO"}
              </div>
              <div className="text-lg font-black text-white">
                +RM {conservativeRecoveryRM.toLocaleString()}{' '}
                <span className="text-xs font-semibold text-emerald-300">
                  / {isKo ? '월 추가 매출' : 'mo'} · +{savedHoursMonth} {isKo ? '시간 자유 확보' : 'hrs saved'}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="flex-1 py-3.5 rounded-xl bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-extrabold text-sm text-center transition"
              >
                {isKo ? '15일 무료로 누수 막아보기 →' : 'Stop the Leak (15-Day Free Trial) →'}
              </a>
              <a
                href="/pricing"
                onClick={(e) => go(e, '/pricing')}
                className="sm:w-36 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm text-center transition"
              >
                {isKo ? '요금제 보기' : 'Pricing'}
              </a>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              {isKo
                ? '※ 동남아 로컬 서비스업 평균 야간 문의 비중·응답 지연 이탈률·노쇼율 벤치마크 기반 추정치입니다.'
                : '* Estimates based on Southeast Asian local service benchmarks for after-hours inquiries, slow-reply drop-offs, and no-show rates.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
