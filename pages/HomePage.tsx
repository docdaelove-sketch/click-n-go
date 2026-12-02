import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Sparkles,
  Calendar,
  FileSpreadsheet,
  Calculator,
  MessageSquare,
  Zap,
  Globe,
} from 'lucide-react';
import { Lang, RoutePath } from './data';

interface HomePageProps {
  lang: Lang;
  navigate: (path: RoutePath) => void;
}

export function HomePage({ lang, navigate }: HomePageProps) {
  const isKo = lang === 'ko';
  const [noShowsPerMonth, setNoShowsPerMonth] = useState(4);
  const [avgTicketRM, setAvgTicketRM] = useState(250);
  const savedPerMonth = noShowsPerMonth * avgTicketRM;
  const netGain = savedPerMonth - 249;

  const go = (e: React.MouseEvent, p: RoutePath) => {
    e.preventDefault();
    navigate(p);
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-slate-50 pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 font-bold text-xs mb-6 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-[#16a34a]" />
              {isKo
                ? '말레이시아 로컬 비즈니스 전용 · 공식 Meta WhatsApp Cloud API'
                : 'Built for Malaysian Local Businesses · Official Meta WhatsApp Cloud API'}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.12] mb-6 break-keep">
              {isKo ? (
                <>
                  복잡한 챗봇 조립 없이,
                  <br />
                  <span className="text-[#16a34a]">24시간 예약·결제 AI</span>를
                  <br />
                  Top 3 절반 가격으로.
                </>
              ) : (
                <>
                  Done-For-You 24/7{' '}
                  <span className="text-[#16a34a]">WhatsApp AI Booking</span>
                  <br />
                  at Half the Price of Top 3 Tools.
                </>
              )}
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed break-keep">
              {isKo
                ? '메뉴판 사진만 보내주시면 24시간 안에 다국어 AI 예약 봇 + 구글 시트 연동 공식 웹사이트까지 완성해 드립니다. 손님이 자정에 물어도 1초 만에 예약과 DuitNow 예약금을 확정합니다.'
                : 'No complicated DIY flow builders. Send us your price list and we launch your multilingual WhatsApp AI receptionist + Google-Sheets synced shop website in 24 hours.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/solutions"
                onClick={(e) => go(e, '/solutions')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-emerald-500 text-slate-950 font-extrabold px-8 py-4 rounded-full text-base shadow-lg shadow-[#25D366]/25 transition"
              >
                <MessageSquare className="w-5 h-5" />
                {isKo ? '실시간 AI 왓츠앱 체험해 보기' : 'Try Live Interactive AI Demo'}
              </a>
              <a
                href="/salon-demo"
                onClick={(e) => go(e, '/salon-demo')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-bold px-8 py-4 rounded-full text-base border border-slate-300 shadow-sm transition"
              >
                <Globe className="w-5 h-5 text-emerald-600" />
                {isKo ? '구글 시트 연동 미용실 샘플 보기' : 'View Live Shop Website Sample'}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
                {isKo ? '15일 무료 체험' : '15-Day Free Trial'}
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
                {isKo ? '메타 공식 API (정지 위험 0%)' : 'Official Meta Cloud API (0% Ban Risk)'}
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
                {isKo ? '약정·위약금 0원' : 'Cancel Anytime, Zero Lock-in'}
              </span>
            </div>
          </div>

          {/* Ecosystem Integration Trust Bar */}
          <div className="mt-16 pt-10 border-t border-slate-200/80">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
              {isKo ? '검증된 글로벌 공식 인프라와 완벽 연동' : 'Powered by Official Enterprise Infrastructure'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center text-center">
              {[
                'Meta WhatsApp Cloud API',
                'Google Gemini AI',
                'Google Calendar Sync',
                'Google Sheets CMS',
                'DuitNow QR / FPX',
                'Stripe & Google Maps',
              ].map((item) => (
                <div
                  key={item}
                  className="bg-white border border-slate-200/80 rounded-2xl py-3 px-3 text-xs font-extrabold text-slate-700 shadow-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Done-For-You Beats Top 3 DIY Tools */}
      <section className="py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-950 mb-4 break-keep">
              {isKo
                ? '비싼 툴 사놓고 설정 못 해서 방치하지 마세요'
                : 'Why Local Owners Switch from Complex Enterprise Tools'}
            </h2>
            <p className="text-slate-600 break-keep">
              {isKo
                ? 'Wati, SleekFlow, Respond.io는 훌륭하지만 대기업 마케터용입니다. 바쁜 매장 사장님께는 우리가 딱 맞습니다.'
                : 'Wati, SleekFlow & Respond.io are built for corporate teams with IT staff. Click \'n GO is built for busy local owners.'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                {isKo ? '1. 24시간 세팅 대행 (Done-For-You)' : '1. Done-For-You in 24 Hours'}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {isKo
                  ? '복잡한 노코드 챗봇 블록을 직접 조립할 필요가 없습니다. 메뉴판과 영업시간만 보내주시면 저희가 완벽히 세팅해 드립니다.'
                  : 'Skip confusing drag-and-drop flow builders. Send your menu and hours — we configure your entire AI assistant for you.'}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                {isKo ? '2. 구글 시트 1개로 홈페이지+AI 동시 관리' : '2. One Google Sheet Runs Both Web & AI'}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {isKo
                  ? '어려운 관리자 사이트 대신 구글 엑셀에서 가격·사진·디자이너만 수정하면, 가게 홈페이지와 왓츠앱 AI 답변이 동시에 바뀝니다.'
                  : 'Edit prices, staff, or promos inside a simple Google Sheet — your shop website AND your WhatsApp AI update together automatically.'}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                {isKo ? '3. Top 3 대비 절반 가격, 숨은 마진 0%' : '3. Half the Cost, Zero Hidden Markups'}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {isKo
                  ? '월 RM 149부터 시작하며 손님 문의 응대(24시간 내)는 메타 요금 0원입니다. 추가 발신 문자도 메타 공식 실비 그대로 투명하게 청구됩니다.'
                  : 'Starts at RM 149/mo. All inbound customer replies within 24h cost RM 0 in Meta fees, with 0% markup on outbound reminders.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works (3 Steps) */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-950 mb-3">
              {isKo ? '딱 3단계면 내일부터 AI가 출근합니다' : 'Go Live in 3 Simple Steps'}
            </h2>
            <p className="text-slate-600">
              {isKo ? '개발 지식 0%여도 전혀 문제없습니다.' : 'Zero coding or technical knowledge required.'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                titleEn: 'Share Your Price List & Hours',
                titleKo: '메뉴판·영업시간 전달',
                descEn: 'Send your service menu photo, staff schedule, and DuitNow QR via WhatsApp.',
                descKo: '가게 가격표 사진, 스태프 휴무일, DuitNow QR만 왓츠앱으로 보내주세요.',
              },
              {
                step: '02',
                titleEn: '24-Hour AI & Sheet Setup',
                titleKo: '24시간 내 AI + 시트 세팅 완료',
                descEn: 'We build your custom AI receptionist, link your Google Calendar, and optionally launch your shop website.',
                descKo: '저희가 맞춤 AI 봇, 구글 캘린더, (선택 시) 구글 시트 연동 공식 홈페이지까지 세팅해 드립니다.',
              },
              {
                step: '03',
                titleEn: '15-Day Free Trial & Scale',
                titleKo: '15일 무료 체험 후 결정',
                descEn: 'Test it live with real customers. Keep it only when you see bookings & deposits rolling in automatically.',
                descKo: '실제 손님들과 15일간 써보시고, 예약과 예약금이 자동으로 쌓이는 걸 확인한 뒤 구독하세요.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm relative">
                <div className="text-5xl font-black text-emerald-100 mb-4">{item.step}</div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                  {isKo ? item.titleKo : item.titleEn}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {isKo ? item.descKo : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive ROI Calculator (Inspired by Wati) */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-8 lg:p-12 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-full mb-4">
                <Calculator className="w-3.5 h-3.5" />
                {isKo ? '노쇼 방지 수익 계산기' : 'Interactive ROI Calculator'}
              </div>
              <h2 className="text-3xl font-black mb-3 break-keep">
                {isKo ? '한 달에 손님 몇 명만 더 잡아도 본전일까요?' : 'How Fast Does Click \'n GO Pay for Itself?'}
              </h2>
              <p className="text-slate-300 text-sm mb-8">
                {isKo
                  ? '막대기를 움직여 사장님 매장의 평균 단가와 매달 놓치는 예약/노쇼 건수를 넣어보세요.'
                  : 'Slide to estimate how much lost revenue you recover every month by preventing no-shows and late-night missed chats.'}
              </p>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span>{isKo ? '매달 막는 노쇼 / 놓친 예약 수' : 'Recovered Bookings / No-Shows per Month'}</span>
                    <span className="text-[#25D366]">{noShowsPerMonth} {isKo ? '건' : 'bookings'}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={noShowsPerMonth}
                    onChange={(e) => setNoShowsPerMonth(Number(e.target.value))}
                    className="w-full accent-[#25D366] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span>{isKo ? '손님 1명당 평균 결제 금액' : 'Average Ticket Value (RM)'}</span>
                    <span className="text-[#25D366]">RM {avgTicketRM}</span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={800}
                    step={20}
                    value={avgTicketRM}
                    onChange={(e) => setAvgTicketRM(Number(e.target.value))}
                    className="w-full accent-[#25D366] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-950/90 border border-emerald-500/30 rounded-3xl p-8 text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                {isKo ? '매달 되찾는 예상 매출' : 'Estimated Monthly Recovered Revenue'}
              </div>
              <div className="text-5xl font-black text-[#25D366] mb-3">
                RM {savedPerMonth.toLocaleString()}
              </div>
              <div className="text-sm text-slate-300 mb-6">
                {isKo
                  ? `Pro 플랜(RM 249)을 빼도 매달 순이익 `
                  : `Net monthly gain after Pro Plan (RM 249): `}
                <strong className="text-white">
                  {netGain >= 0 ? `+RM ${netGain.toLocaleString()}` : `-RM ${Math.abs(netGain)}`}
                </strong>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href="/compare"
                  onClick={(e) => go(e, '/compare')}
                  className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition"
                >
                  {isKo ? 'Top 3 경쟁사 가격과 직접 비교하기 →' : 'Compare Prices vs Wati & SleekFlow →'}
                </a>
                <a
                  href="/pricing"
                  onClick={(e) => go(e, '/pricing')}
                  className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm transition"
                >
                  {isKo ? '요금제 자세히 보기' : 'View Full Pricing Plans'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
