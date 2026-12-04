import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Clock,
  Sparkles,
  Calendar,
  FileSpreadsheet,
  Calculator,
  MessageSquare,
  CreditCard,
  Star,
  Globe,
  Bell,
  Database,
} from 'lucide-react';
import { EIGHT_INDUSTRIES, Lang, RoutePath } from './data';
import { RevenueLeakDiagnostic } from '../components/ui/revenue-leak-diagnostic';

interface HomePageProps {
  lang: Lang;
  navigate: (path: RoutePath) => void;
}

export function HomePage({ lang, navigate }: HomePageProps) {
  const isKo = lang === 'ko';
  const go = (e: React.MouseEvent, p: RoutePath) => {
    e.preventDefault();
    navigate(p);
  };

  return (
    <div>
      {/* 1. SPLIT HERO: Left Premium Copy + Right Visual WhatsApp Product Preview */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/35 to-slate-50 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* LEFT COLUMN: Clear Value & Advantages */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 font-bold text-xs mb-6 border border-emerald-200">
                <Sparkles className="w-3.5 h-3.5 text-[#16a34a]" />
                {isKo
                  ? '공식 Meta WhatsApp Cloud API · 24시간 전담 세팅'
                  : 'Official Meta WhatsApp Cloud API · 24-Hour Done-For-You Setup'}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-black text-slate-950 tracking-tight leading-[1.28] mb-6 break-keep">
                {lang === 'ko' ? (
                  <>
                    <span className="block">모든 왓츠앱 문의를</span>
                    <span className="block text-[#16a34a] mt-1">확정된 예약과 매출로.</span>
                  </>
                ) : lang === 'ms' ? (
                  <>
                    <span className="block">Tukar Setiap Mesej WhatsApp</span>
                    <span className="block text-[#16a34a] mt-1">Menjadi Tempahan Disahkan.</span>
                  </>
                ) : lang === 'zh' ? (
                  <>
                    <span className="block">将每一条 WhatsApp 咨询</span>
                    <span className="block text-[#16a34a] mt-1">转化为确定预约与营收。</span>
                  </>
                ) : (
                  <>
                    <span className="block">Turn Every WhatsApp Chat</span>
                    <span className="block text-[#16a34a] mt-1">Into a Confirmed Booking.</span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-[1.7] mb-8 max-w-xl break-keep">
                {isKo
                  ? '24시간 AI 매니저가 1초 만에 다국어로 응대하고, 스태프 달력 예약과 DuitNow 예약금 확인, 구글 시트 연동 공식 홈페이지까지 한 번에 자동화합니다.'
                  : 'Your 24/7 WhatsApp AI receptionist answers FAQs in 1 second, books staff calendars, verifies DuitNow deposits, and syncs live with your Google-Sheets shop website.'}
              </p>

              {/* 3 Concrete Advantages */}
              <ul className="space-y-3 mb-9 text-sm sm:text-[15px] font-semibold text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#16a34a] shrink-0 mt-0.5" />
                  <span>
                    {isKo
                      ? '사장님이 바쁘거나 잠든 사이에도 AI가 왓츠앱으로 예약과 예약금까지 알아서 받습니다.'
                      : 'AI replies to WhatsApp inquiries, books slots, and collects deposits automatically — even while you sleep.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#16a34a] shrink-0 mt-0.5" />
                  <span>
                    {isKo
                      ? '어려운 IT 설정은 저희가 다 해드립니다 — 가게 가격표와 영업시간만 보내주시면 바로 시작합니다.'
                      : 'Zero technical setup for you — just share your price list and hours, and our team launches everything.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#16a34a] shrink-0 mt-0.5" />
                  <span>
                    {isKo
                      ? '원하시면 가게 공식 홈페이지까지 함께 만들어, 구글 검색부터 왓츠앱 예약까지 하나로 연결해 드립니다.'
                      : 'Add a matching shop website to showcase your work on Google and turn visitors straight into WhatsApp bookings.'}
                  </span>
                </li>
              </ul>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="/solutions"
                  onClick={(e) => go(e, '/solutions')}
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-emerald-500 text-slate-950 font-extrabold px-7 py-4 rounded-full text-sm sm:text-base shadow-lg shadow-[#25D366]/25 transition"
                >
                  <MessageSquare className="w-5 h-5" />
                  {isKo ? '실시간 AI 왓츠앱 체험하기' : 'Try Interactive AI Demo'}
                </a>
                <a
                  href="/contact"
                  onClick={(e) => go(e, '/contact')}
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-7 py-4 rounded-full text-sm sm:text-base shadow-sm transition"
                >
                  {isKo ? '15일 무료 체험 신청' : 'Start 15-Day Free Trial'}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Visual WhatsApp Product Preview Card */}
            <div className="lg:col-span-6 relative">
              <div className="bg-[#0b141a] rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
                {/* Mock WhatsApp Header */}
                <div className="bg-[#202c33] px-5 py-3.5 flex items-center justify-between border-b border-slate-700/60">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#25D366] text-slate-950 font-black flex items-center justify-center text-sm">
                      AI
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm flex items-center gap-1.5">
                        Lumi Hair Studio · KL
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                      </div>
                      <div className="text-xs text-emerald-400">Online 24/7 · Replies in 0.8s</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    LIVE AI
                  </span>
                </div>

                {/* Mock Chat Conversation */}
                <div className="p-5 space-y-3.5 bg-[radial-gradient(#1f2c34_1px,transparent_1px)] [background-size:18px_18px]">
                  <div className="flex justify-end">
                    <div className="bg-[#005c4b] text-white text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[82%] leading-relaxed shadow">
                      {isKo
                        ? '안녕하세요! 내일 오후 3시 제니 쌤 펌 예약 가능할까요? 가격은 얼마예요?'
                        : 'Hi! Can I book Korean Perm with Jenny tomorrow at 3 PM? How much is it?'}
                      <div className="text-[10px] text-emerald-200/70 text-right mt-1">11:42 PM</div>
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="bg-[#202c33] text-slate-100 text-xs sm:text-sm px-4 py-3 rounded-2xl rounded-tl-sm max-w-[88%] leading-relaxed border border-slate-700/60 shadow">
                      <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 mb-1.5">
                        ⚡ 0.8s AI Auto-Reply
                      </span>
                      <div>
                        {isKo
                          ? '네, 내일 오후 3시 제니 쌤(3시간) 예약 가능합니다! 💇‍♀️\n한국식 C컬펌은 RM 320입니다.\n\n예약 확정을 위해 DuitNow 예약금 RM 30 입금 후 영수증을 보내주세요!'
                          : 'Yes! Jenny is available tomorrow at 3:00 PM (3 hrs) 💇‍♀️\nKorean C-Curl Perm is RM 320.\n\nPlease send the RM 30 DuitNow deposit receipt here to lock in your slot!'}
                      </div>
                      <div className="text-[10px] text-slate-400 text-right mt-1">11:42 PM</div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="bg-[#005c4b] text-white text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[80%] shadow">
                      {isKo ? '🧾 [DuitNow_영수증.jpg] 방금 입금했어요!' : '🧾 [DuitNow_Receipt.jpg] Just transferred RM 30!'}
                      <div className="text-[10px] text-emerald-200/70 text-right mt-1">11:43 PM</div>
                    </div>
                  </div>

                  {/* Live Outcome Notification Banner */}
                  <div className="bg-emerald-500/15 border border-[#25D366]/60 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#25D366] text-slate-950 flex items-center justify-center shrink-0">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-white">
                          {isKo ? '구글 캘린더 예약 확정 + 영수증 AI 확인 완료' : 'Calendar Booked + AI Verified RM 30 Deposit'}
                        </div>
                        <div className="text-[11px] text-emerald-300">
                          {isKo
                            ? '내일 3:00 PM · 제니 쌤 · 예상 매출 RM 320 확보'
                            : 'Tomorrow 3:00 PM · Jenny · RM 320 Revenue Locked'}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-black text-[#25D366] shrink-0">✓ DONE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONCRETE METRICS & WHATSAPP OFFICIAL TRUST BAR */}
      <section className="bg-slate-950 text-white py-10 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#25D366] mb-1.5">
                {isKo ? '1초 즉시 답변' : 'Instant 1s Reply'}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">
                {isKo ? '기다림 없이 손님 문의 바로 응대' : 'Customers never wait or leave'}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#25D366] mb-1.5">
                {isKo ? '노쇼 80% ↓' : '80% Fewer No-Shows'}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">
                {isKo ? '예약금·자동 알림으로 빈 시간 방지' : 'Upfront deposits & auto-reminders'}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#25D366] mb-1.5">
                {isKo ? '24시간 · 4개 국어' : '24/7 · 4 Languages'}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">
                {isKo ? '밤·휴일에도 영·말·중·한 자동 상담' : 'Always open in EN, BM, CN & KR'}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#25D366] mb-1.5">
                {isKo ? '왓츠앱 공식 인증' : 'WhatsApp Official'}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">
                {isKo ? '왓츠앱 본사 허가 방식으로 안전 운영' : 'Approved safe business connection'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BEFORE VS AFTER: Clear Advantages of Choosing Click 'n GO */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200 mb-3">
              {isKo ? "Click 'n GO 도입 효과" : "The Click 'n GO Advantage"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 leading-[1.3] mb-4 break-keep">
              {isKo
                ? '클릭앤고를 선택하면 사장님의 하루가 이렇게 바뀝니다'
                : 'What Changes the Day You Switch to Click \'n GO'}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="rounded-3xl p-8 bg-rose-50/60 border border-rose-200/80">
              <div className="flex items-center gap-2.5 mb-6">
                <XCircle className="w-7 h-7 text-rose-500" />
                <h3 className="text-xl font-black text-rose-950">
                  {isKo ? '도입 전 (수동 응대의 고통)' : 'Without Click \'n GO'}
                </h3>
              </div>
              <ul className="space-y-4 text-sm text-rose-900/90 leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="font-black text-rose-500 mt-0.5">✕</span>
                  <span>
                    {isKo
                      ? '업무·상담·운전·수면 중 답장이 10분만 늦어져도 손님은 경쟁 업체로 이탈합니다.'
                      : 'Delayed replies while busy with clients send hot leads straight to competitors.'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-black text-rose-500 mt-0.5">✕</span>
                  <span>
                    {isKo
                      ? '예약금 없이 장시간 예약만 잡아놨다가 노쇼로 큰 매출 손실이 발생합니다.'
                      : 'Unpaid multi-hour bookings turn into costly no-shows and empty slots.'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-black text-rose-500 mt-0.5">✕</span>
                  <span>
                    {isKo
                      ? '밤 11시 퇴근 후에도 "얼마예요? 주차 되나요?" 똑같은 질문에 답하느라 쉬지 못합니다.'
                      : 'Spending every night answering repetitive pricing and location questions.'}
                  </span>
                </li>
              </ul>
            </div>

            {/* After */}
            <div className="rounded-3xl p-8 bg-emerald-50/70 border border-emerald-200">
              <div className="flex items-center gap-2.5 mb-6">
                <CheckCircle2 className="w-7 h-7 text-[#16a34a]" />
                <h3 className="text-xl font-black text-emerald-950">
                  {isKo ? "Click 'n GO 도입 후 (완전 자동화)" : "With Click 'n GO"}
                </h3>
              </div>
              <ul className="space-y-4 text-sm text-emerald-950/90 leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="font-black text-[#16a34a] mt-0.5">✓</span>
                  <span>
                    {isKo
                      ? '새벽 2시 문의도 0.8초 만에 다국어로 답하고 스태프 달력에 빈 시간을 정확히 예약합니다.'
                      : 'Instant 0.8s replies 24/7 that check real staff schedules and lock bookings.'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-black text-[#16a34a] mt-0.5">✓</span>
                  <span>
                    {isKo
                      ? 'DuitNow 예약금 영수증을 AI가 자동 판독하고, 방문 하루 전 알림으로 노쇼를 막습니다.'
                      : 'AI verifies DuitNow deposit screenshots and sends 24h reminders automatically.'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-black text-[#16a34a] mt-0.5">✓</span>
                  <span>
                    {isKo
                      ? '매일 밤 9시 오늘의 확정 예약·예상 매출 보고서만 확인하고 편하게 주무세요.'
                      : 'Review your nightly 9 PM booking & revenue briefing and click \'n go to bed.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DELIVER: 4 Core Service Pillars */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-emerald-700 font-bold text-xs border border-slate-200 mb-3">
              {isKo ? '제공 서비스 한눈에 보기' : 'What We Deliver'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 leading-[1.3] mb-4 break-keep">
              {isKo
                ? '매장 자동화에 필요한 4가지를 하나로 제공합니다'
                : 'Four Pillars of Effortless Local Automation'}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MessageSquare,
                titleEn: '24/7 AI Receptionist',
                titleKo: '24시간 AI 예약·상담원',
                descEn: 'Answers pricing, location, and duration FAQs in EN/BM/CN/KR and books staff calendars without overlap.',
                descKo: '가격·위치·소요시간을 4개 국어로 응대하고 담당자별 휴무일을 계산해 중복 없이 예약합니다.',
              },
              {
                icon: CreditCard,
                titleEn: 'DuitNow & AI Receipt Check',
                titleKo: '예약금 & 영수증 AI 판독',
                descEn: 'Sends your DuitNow QR automatically and reads customer transfer screenshots to confirm deposits.',
                descKo: '예약 시 DuitNow QR을 발송하고, 손님이 올린 이체 영수증 사진을 AI가 읽어 자동 확정합니다.',
              },
              {
                icon: FileSpreadsheet,
                titleEn: 'Google-Sheets Shop Website',
                titleKo: '구글 시트 연동 공식 웹',
                descEn: 'Showcase your team, service photos, and prices visually. Edit one Google Sheet to sync both web and AI.',
                descKo: '팀·전문가 소개와 서비스 사진을 깔끔하게 보여주고, 구글 엑셀 1개로 홈페이지와 AI를 동시 수정합니다.',
              },
              {
                icon: Database,
                titleEn: 'Lead Sheet & Repeat Visits',
                titleKo: '단골 리드 장부 & 리뷰 유도',
                descEn: 'Logs every customer into your private sheet, boosts 5-star Google reviews, and automates birthday promos.',
                descKo: '손님 이력을 사장님 전용 시트에 자동 축적하고, 구글 5점 리뷰 요청과 생일 쿠폰을 자동화합니다.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-300 transition"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#16a34a] flex items-center justify-center mb-5 border border-emerald-100">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-950 mb-2.5 leading-snug">
                    {isKo ? item.titleKo : item.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isKo ? item.descKo : item.descEn}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="/features"
              onClick={(e) => go(e, '/features')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-base font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 px-8 py-4 rounded-full shadow-lg shadow-emerald-600/25 transition"
            >
              {isKo ? '9대 핵심 기능 자세히 보기' : 'Explore All 9 Core Features'}
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/salon-demo"
              onClick={(e) => go(e, '/salon-demo')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-base font-extrabold text-white bg-slate-900 hover:bg-slate-800 px-8 py-4 rounded-full shadow-lg transition"
            >
              <Globe className="w-5 h-5 text-[#25D366]" />
              {isKo ? '구글 시트 연동 샘플 웹사이트 보기' : 'View Google-Sheets Sample Websites'}
            </a>
          </div>
        </div>
      </section>

      {/* 5. 8 TARGET INDUSTRIES + 3-STEP DONE-FOR-YOU ONBOARDING */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 leading-[1.3] mb-3 break-keep">
              {isKo ? '8대 핵심 서비스 업종에 최적화되어 있습니다' : 'Tailored for 8 High-Growth Service Industries'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {isKo
                ? '업종별 사전 학습 템플릿 덕분에 메뉴판만 보내주시면 24시간 내에 바로 오픈됩니다.'
                : 'Pre-trained industry templates let us launch your custom AI receptionist in 24 hours.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
            {EIGHT_INDUSTRIES.map((ind) => (
              <a
                key={ind.id}
                href="/solutions"
                onClick={(e) => go(e, '/solutions')}
                className="bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/80 hover:border-emerald-300 rounded-2xl p-5 text-center transition group"
              >
                <div className="text-3xl mb-2">{ind.emoji}</div>
                <div className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-800">
                  {isKo ? ind.titleKo : ind.titleEn}
                </div>
              </a>
            ))}
          </div>

          {/* 3-Step Done-For-You Header + Bar */}
          <div className="text-center max-w-2xl mx-auto mb-8 pt-6 border-t border-slate-200/80">
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200 mb-3">
              {isKo ? '신청 및 도입 절차' : 'How It Works'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mb-2">
              {isKo ? '어떻게 신청하고 시작하나요? (딱 3단계)' : 'How Do I Get Started? (3 Simple Steps)'}
            </h3>
            <p className="text-sm text-slate-600">
              {isKo
                ? '어려운 설정 없이 왓츠앱으로 가격표만 보내주시면 내일부터 바로 AI가 일합니다.'
                : 'No complicated setup — just send your price list on WhatsApp and go live tomorrow.'}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                titleEn: 'Send Your Price List & Hours',
                titleKo: '메뉴판·영업시간 전달',
                descEn: 'Simply share your service menu photo, staff off-days, and DuitNow QR on WhatsApp.',
                descKo: '가게 가격표 사진, 스태프 휴무일, DuitNow QR만 왓츠앱으로 보내주세요.',
              },
              {
                step: '02',
                titleEn: '24-Hour Done-For-You Setup',
                titleKo: '24시간 내 전담 세팅 완료',
                descEn: 'Our team configures your AI assistant, Google Calendar sync, and optional shop website.',
                descKo: '복잡한 설정 없이 저희가 AI 봇, 구글 달력, (선택 시) 공식 홈페이지까지 완벽 세팅합니다.',
              },
              {
                step: '03',
                titleEn: '15-Day Risk-Free Live Trial',
                titleKo: '15일 무료 체험 후 결정',
                descEn: 'Experience real automated bookings and verified deposits with zero lock-in contracts.',
                descKo: '실제 손님 예약과 예약금이 자동으로 쌓이는 걸 15일간 확인한 뒤 구독을 결정하세요.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-slate-50 rounded-3xl p-7 border border-slate-200/80">
                <div className="text-4xl font-black text-emerald-200 mb-3">{item.step}</div>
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

      {/* 6. HIDDEN REVENUE LEAK DIAGNOSTIC */}
      <RevenueLeakDiagnostic lang={lang} navigate={navigate} />
    </div>
  );
}
