import React from 'react';
import {
  MessageSquare,
  Calendar,
  CreditCard,
  Bell,
  Star,
  BarChart3,
  Users,
  FileSpreadsheet,
  ShieldAlert,
  ArrowRight,
  Database,
  Globe,
} from 'lucide-react';
import { Lang, RoutePath } from './data';

interface FeaturesPageProps {
  lang: Lang;
  navigate: (path: RoutePath) => void;
}

export function FeaturesPage({ lang, navigate }: FeaturesPageProps) {
  const isKo = lang === 'ko';

  const coreFeatures = [
    {
      icon: MessageSquare,
      titleEn: '24/7 Multilingual + Manglish AI',
      titleKo: '24시간 다국어 + 맹글리쉬 AI 상담',
      descEn: 'Replies in 1 second in English, Bahasa Melayu, Chinese, Korean, and natural Malaysian Manglish using your exact price list.',
      descKo: '영어·말레이어·중국어·한국어는 물론 자연스러운 말레이시아 현지 표현까지 1초 만에 정확히 응대합니다.',
    },
    {
      icon: Calendar,
      titleEn: 'Staff & Duration-Aware Calendar',
      titleKo: '담당자·서비스 소요시간별 구글 캘린더 예약',
      descEn: 'Automatically checks staff off-days and calculates 30m vs 3-hour service durations so double bookings never happen.',
      descKo: '담당자 휴무일과 서비스별 소요 시간(30분~3시간)을 자동 계산해 겹치는 예약을 원천 차단합니다.',
    },
    {
      icon: CreditCard,
      titleEn: 'DuitNow QR + AI Receipt Verification',
      titleKo: 'DuitNow 예약금 + AI 영수증 사진 자동 판독',
      descEn: 'Sends your DuitNow QR for deposits. When customers upload their bank transfer screenshot, AI reads and confirms it automatically.',
      descKo: '예약금 DuitNow QR을 보내고, 손님이 이체 영수증 캡처를 올리면 AI가 금액과 날짜를 읽어 자동 확정합니다.',
    },
    {
      icon: ShieldAlert,
      titleEn: 'Smart Human Handoff Alerts',
      titleKo: '복잡한 전문 질문 사장님 즉시 토스',
      descEn: 'For sensitive questions (safety/medical concerns, custom quotes, refunds), AI never guesses — it immediately alerts your staff.',
      descKo: '안전·의료 문의, 특수 견적, 환불·컴플레인 같은 민감 질문은 AI가 헛소리하지 않고 즉시 사장님께 알림을 보냅니다.',
    },
    {
      icon: Bell,
      titleEn: '24-Hour No-Show Auto Reminders',
      titleKo: '예약 하루 전 노쇼 방지 자동 알림',
      descEn: 'Automatically pings customers 24 hours before their slot to confirm attendance or reschedule cleanly.',
      descKo: '방문 24시간 전에 자동 알림을 보내 예약 부도(노쇼)를 80% 이상 줄입니다.',
    },
    {
      icon: Star,
      titleEn: 'Post-Visit 5-Star Google Review Booster',
      titleKo: '방문 후 구글 지도 5점 리뷰 자동 유도',
      descEn: 'Follows up automatically after completed appointments to turn happy customers into 5-star Google Maps reviews.',
      descKo: '서비스가 끝난 만족 고객에게 자동으로 구글 리뷰 링크를 보내 지역 검색 순위를 끌어올립니다.',
    },
    {
      icon: Database,
      titleEn: 'Automatic Customer Lead Sheet (PDPA-Safe)',
      titleKo: '자동 단골 리드 장부 (구글 시트 · PDPA 준수)',
      descEn: 'Every chat & booking logs name, phone, service history, and opt-in birthday to your private Google Sheet for future promos.',
      descKo: '대화·예약 고객의 번호·이름·이용 이력·수신 동의(생일 포함)가 사장님 전용 비공개 시트에 자동 축적됩니다.',
    },
    {
      icon: BarChart3,
      titleEn: 'Nightly 9 PM Executive Briefing',
      titleKo: '매일 밤 9시 사장님 일일 매출 브리핑',
      descEn: 'Receive a concise nightly WhatsApp report of total bookings, estimated revenue, and top customer questions.',
      descKo: '퇴근할 때 오늘 예약 건수, 예상 매출, 손님이 가장 많이 물어본 질문 Top 3를 요약 보고받습니다.',
    },
    {
      icon: Users,
      titleEn: 'Lightweight Shared Inbox & Broadcasts',
      titleKo: '경량 팀 공유 인박스 & 단골 단체 홍보',
      descEn: 'Up to 5 staff can view chats together, and Scale plans send targeted opt-in promotions & birthday vouchers.',
      descKo: '직원 최대 5명이 대화를 함께 확인하고, 동의한 단골에게 태그별 이벤트·생일 쿠폰을 보냅니다.',
    },
  ];

  return (
    <div>
      {/* Header */}
      <section className="bg-white pt-16 pb-14 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200 mb-4">
            {isKo ? '100% 실제 구현 · 허황된 기능 0개' : '100% Production-Ready Capabilities'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 mb-4 tracking-tight break-keep">
            {isKo
              ? '매장에 진짜 돈 벌어다 주는 핵심 9대 기능'
              : '9 Core Automations That Actually Make You Money'}
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto break-keep">
            {isKo
              ? '쓰지도 않는 복잡한 대기업 기능은 과감히 버렸습니다. 로컬 매장 매출을 올리는 핵심 기능만 완벽하게 제공합니다.'
              : 'We cut bloated enterprise clutter and perfected the 9 tools that fill calendars, prevent no-shows, and keep regulars coming back.'}
          </p>
        </div>
      </section>

      {/* Google Sheets Dual-Sync Website Architecture Showcase */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-400/30 mb-4">
                <FileSpreadsheet className="w-4 h-4" />
                {isKo ? 'Click \'n GO 독점 강점 · +RM 100/월 (Scale 무료 포함)' : 'Exclusive Advantage · +RM 100/mo (FREE in Scale)'}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black mb-4 leading-tight break-keep">
                {isKo
                  ? '구글 엑셀 1개만 고치면, 홈페이지와 왓츠앱 AI가 동시에 바뀝니다'
                  : 'Edit One Google Sheet — Update Both Your Website & WhatsApp AI'}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 break-keep">
                {isKo
                  ? '왓츠앱은 대화가 강하지만 서비스 사진·포트폴리오와 팀 소개를 한눈에 보여주기 어렵습니다. 웹사이트가 시각화를 담당하고, 왓츠앱 AI는 가격 답변 + 웹사이트 링크를 함께 보내며 채팅 안에서 바로 예약을 끝냅니다.'
                  : 'WhatsApp excels at instant booking, while your website showcases your team profiles, service gallery, and Google SEO. Both pull live from the exact same Google Sheet so prices never go out of sync.'}
              </p>
              <button
                onClick={() => navigate('/salon-demo')}
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-full transition"
              >
                <Globe className="w-5 h-5" />
                {isKo ? '구글 시트 연동 샘플 홈페이지 보기' : 'Preview Live Google-Sheets Website Sample'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-6 bg-slate-800/80 border border-slate-700 rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="bg-emerald-500/15 border border-emerald-400/40 rounded-2xl p-4">
                <div className="text-xs font-bold text-emerald-300 mb-1">
                  STEP 1 · {isKo ? '사장님 구글 스프레드시트 (1곳만 수정!)' : 'Owner\'s Single Google Sheet'}
                </div>
                <div className="text-sm font-mono text-white">
                  Signature Service Package | RM 320 → <span className="text-[#25D366] font-bold">RM 290 (Promo!)</span>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4">
                  <div className="text-xs font-bold text-blue-300 mb-1">
                    SYNC A · {isKo ? '공식 매장 웹사이트' : 'Google-SEO Website'}
                  </div>
                  <p className="text-xs text-slate-300">
                    {isKo
                      ? '팀 소개·서비스 사진·프로모션 가격표가 1분 만에 자동 업데이트!'
                      : 'Team gallery, service photos & RM 290 promo badge update automatically.'}
                  </p>
                </div>
                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4">
                  <div className="text-xs font-bold text-[#25D366] mb-1">
                    SYNC B · {isKo ? '24시간 왓츠앱 AI 봇' : '24/7 WhatsApp AI Bot'}
                  </div>
                  <p className="text-xs text-slate-300">
                    {isKo
                      ? '"지금 RM 290 프로모션 중이에요! 사진 보기 👉 [링크] 예약해 드릴까요?"'
                      : '"It is RM 290 on promo right now! View photos 👉 [link]. Ready to book?"'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Features Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-emerald-300 transition"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#16a34a] flex items-center justify-center mb-5 border border-emerald-100">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                    {isKo ? f.titleKo : f.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isKo ? f.descKo : f.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
