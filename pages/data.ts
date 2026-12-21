export type Lang = 'en' | 'ms' | 'zh' | 'ko';

export const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ms', label: 'BM' },
  { code: 'zh', label: '中文' },
  { code: 'ko', label: '한국어' },
];

export const NAV_I18N: Record<
  Lang,
  {
    solutions: string;
    features: string;
    compare: string;
    pricing: string;
    samples: string;
    trial: string;
  }
> = {
  en: {
    solutions: 'Solutions (8 Industries)',
    features: 'Features & Website',
    compare: 'Compare',
    pricing: 'Pricing',
    samples: 'Sample Websites',
    trial: '15-Day Free Trial',
  },
  ms: {
    solutions: 'Penyelesaian (8 Industri)',
    features: 'Ciri & Laman Web',
    compare: 'Bandingkan',
    pricing: 'Harga',
    samples: 'Contoh Laman Web',
    trial: 'Percubaan 15 Hari',
  },
  zh: {
    solutions: '8大行业方案',
    features: '核心功能与网站',
    compare: '同类对比',
    pricing: '订阅价格',
    samples: '示例网站',
    trial: '15天免费试用',
  },
  ko: {
    solutions: '8대 업종 솔루션',
    features: '기능 · 웹사이트',
    compare: '타사 비교',
    pricing: '요금제',
    samples: '샘플 웹사이트',
    trial: '15일 무료 체험',
  },
};

export type RoutePath =
  | '/'
  | '/solutions'
  | '/features'
  | '/compare'
  | '/pricing'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/salon-demo';

export const LEGAL_INFO = {
  brandName: "Click 'n GO",
  tagline: '(to bed)',
  companyName: 'Jin Jin Digital Labs LLC',
  entityType: 'New Mexico, USA Limited Liability Company',
  regLabel: 'NM Entity ID',
  regNo: '0008148264',
  address: '1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110, USA',
  email: 'info@clickngoai.com',
  domain: 'https://clickngoai.com',
  whatsappNumber: '601123906456',
};

export interface IndustryItem {
  id: string;
  demoTab: 'salon' | 'spa' | 'clinic';
  emoji: string;
  titleEn: string;
  titleKo: string;
  descEn: string;
  descKo: string;
  killerEn: string;
  killerKo: string;
  avgTicketRM: number;
}

export const EIGHT_INDUSTRIES: IndustryItem[] = [
  {
    id: 'salon',
    demoTab: 'salon',
    emoji: '💇‍♀️',
    titleEn: 'Hair & Beauty Salons',
    titleKo: '헤어 · 뷰티 살롱',
    descEn: 'Stylist-specific calendar booking, perm/color duration math, and RM 30 DuitNow deposit checks.',
    descKo: '디자이너별·시술시간별 자동 예약 계산과 노쇼 방지 DuitNow 예약금 자동 확인.',
    killerEn: 'Stop losing RM 300+ perm slots to no-shows',
    killerKo: 'RM 300+ 펌 예약 노쇼 완벽 차단',
    avgTicketRM: 280,
  },
  {
    id: 'spa',
    demoTab: 'spa',
    emoji: '💆‍♀️',
    titleEn: 'Spa, Massage & Aesthetics',
    titleKo: '마사지 · 스파 · 에스테틱',
    descEn: 'Couple room availability, therapist matching, upfront deposits, and automated 5-star Google review follow-ups.',
    descKo: '커플룸·테라피스트 지정 예약, 선결제 예약금, 시술 후 구글 별점 리뷰 자동 유도.',
    killerEn: 'Fill empty weekday slots with repeat-visit reminders',
    killerKo: '재방문 알림으로 평일 빈 시간 자동 채우기',
    avgTicketRM: 220,
  },
  {
    id: 'clinic',
    demoTab: 'clinic',
    emoji: '🦷',
    titleEn: 'Dental, Physio & Wellness Clinics',
    titleKo: '치과 · 한의원 · 물리치료',
    descEn: '24/7 treatment fee FAQs, doctor schedule booking, and 24-hour appointment reminders (PDPA-safe, no medical records stored).',
    descKo: '스케일링·치료 비용 안내, 원장님 진료 예약, 24시간 전 알림 (PDPA 준수, 민감 진료기록 미저장).',
    killerEn: 'Cut front-desk phone load by 70%',
    killerKo: '데스크 반복 전화·카톡 응대 70% 절감',
    avgTicketRM: 250,
  },
  {
    id: 'auto',
    demoTab: 'salon',
    emoji: '🚗',
    titleEn: 'Auto Detailing, Tinting & Workshops',
    titleKo: '자동차 디테일링 · 썬팅 · 정비',
    descEn: 'Instant quote replies by car model (Sedan/SUV/MPV), bay booking, and automatic "Your car is ready!" alerts.',
    descKo: '차종별(세단/SUV) 즉시 견적 안내, 시공 베이 예약, "차량 출고 준비 완료" 자동 알림.',
    killerEn: 'Reply to car quotes in 1 second while hands are busy',
    killerKo: '시공 중 못 받던 고단가 견적 1초 자동 응대',
    avgTicketRM: 450,
  },
  {
    id: 'tuition',
    demoTab: 'clinic',
    emoji: '📚',
    titleEn: 'Tuition & Enrichment Centers',
    titleKo: '학원 · 튜션 · 어린이 교육',
    descEn: 'Parent inquiries in EN/CN/BM, trial class scheduling, and monthly fee & timetable reminders.',
    descKo: '영어·중국어·말레이어 학부모 상담, 체험수업 예약, 월 수업료 및 시간표 자동 알림.',
    killerEn: 'Never miss an anxious parent inquiry at 10 PM',
    killerKo: '밤 10시 학부모 상담 문의도 놓치지 않고 등록 연결',
    avgTicketRM: 200,
  },
  {
    id: 'aircond',
    demoTab: 'spa',
    emoji: '❄️',
    titleEn: 'Aircond & Home Repair',
    titleKo: '에어컨 정비 · 홈수리',
    descEn: 'Collect unit count, location, and issue photos via WhatsApp, then auto-book technician visit slots.',
    descKo: '에어컨 대수·위치·증상 사진 자동 수집 후 기사님 방문 시간표에 즉시 예약 등록.',
    killerEn: 'Capture urgent breakdown leads while on a ladder',
    killerKo: '현장 작업 중 놓치던 긴급 수리 의뢰 100% 접수',
    avgTicketRM: 180,
  },
  {
    id: 'cleaning',
    demoTab: 'spa',
    emoji: '🧹',
    titleEn: 'Home Cleaning & Maid Agencies',
    titleKo: '방문 청소 · 메이드 에이전시',
    descEn: 'Auto-quote by bedrooms/sqft, schedule recurring weekly or bi-weekly teams, and collect booking deposits.',
    descKo: '방 개수·평수별 자동 견적, 매주/격주 정기 청소 팀 배정 예약 및 예약금 확인.',
    killerEn: 'Turn one-off cleanings into recurring monthly subscribers',
    killerKo: '1회성 청소를 매달 반복되는 정기 구독 고객으로 전환',
    avgTicketRM: 190,
  },
  {
    id: 'customfnb',
    demoTab: 'salon',
    emoji: '🎂',
    titleEn: 'Custom Cakes & Catering',
    titleKo: '주문제작 케이크 · 케이터링',
    descEn: 'Collect event date, pax count, flavor choices, and RM 50+ deposits automatically inside WhatsApp.',
    descKo: '행사 날짜·인원·맛·디자인 사진 자동 접수 및 예약금 확인으로 주문 실수 방지.',
    killerEn: 'Stop chasing order details across 30 messy messages',
    killerKo: '복잡한 맞춤 주문서 30통 주고받을 필요 없이 1분 정리',
    avgTicketRM: 320,
  },
];

export const COMPARE_ROWS = [
  {
    featureEn: 'Monthly Starting Price (AI Included)',
    featureKo: '월 시작 가격 (AI 기능 포함 기준)',
    clickngo: 'RM 149 / mo',
    wati: 'RM 399+ / mo',
    sleekflow: 'RM 499+ / mo',
    respond: 'RM 655+ / mo',
    highlight: true,
  },
  {
    featureEn: 'Done-For-You 24h Setup (No DIY Flow Builder)',
    featureKo: '24시간 세팅 대행 (복잡한 직접 조립 불필요)',
    clickngo: '✅ Included Free',
    wati: '❌ DIY Only',
    sleekflow: '❌ DIY / Paid Onboarding',
    respond: '❌ DIY / Enterprise Fee',
    highlight: true,
  },
  {
    featureEn: 'Google Sheets Synced Shop Website',
    featureKo: '구글 시트 연동 매장 공식 홈페이지 제공',
    clickngo: '✅ +RM 100 (Free in Scale)',
    wati: '❌ Not Offered',
    sleekflow: '❌ Not Offered',
    respond: '❌ Not Offered',
    highlight: true,
  },
  {
    featureEn: 'Malaysian Manglish / EN / BM / CN AI',
    featureKo: '말레이시아 다국어(영·말·중·맹글리쉬) AI',
    clickngo: '✅ Native Built-in',
    wati: '⚠️ Extra AI Credits',
    sleekflow: '⚠️ Pro Tier+',
    respond: '⚠️ Growth Tier ($159+)',
    highlight: false,
  },
  {
    featureEn: 'DuitNow QR Deposit + AI Receipt Verification',
    featureKo: 'DuitNow 예약금 + AI 영수증 사진 자동 확인',
    clickngo: '✅ Built-in (Pro+)',
    wati: '❌ Not Native',
    sleekflow: '⚠️ Stripe Only',
    respond: '❌ Not Native',
    highlight: true,
  },
  {
    featureEn: 'Official Meta WhatsApp Cloud API (Zero Ban Risk)',
    featureKo: '메타 공식 클라우드 API (계정 정지 걱정 0%)',
    clickngo: '✅ Official API',
    wati: '✅ Official API',
    sleekflow: '✅ Official API',
    respond: '✅ Official API',
    highlight: false,
  },
  {
    featureEn: 'Meta Message Markup Fee',
    featureKo: '메타 문자 요금 추가 마진(수수료)',
    clickngo: '✅ 0% (Direct Pass-through)',
    wati: '⚠️ Markup Applies',
    sleekflow: '✅ Direct Pass-through',
    respond: '✅ Direct Pass-through',
    highlight: false,
  },
  {
    featureEn: 'Best Suited For',
    featureKo: '가장 적합한 대상',
    clickngo: 'Local SMBs (Salons, Spas, Clinics, Services)',
    wati: 'E-commerce Marketers',
    sleekflow: 'Mid-size Social Commerce',
    respond: 'Large Enterprise Call Centers',
    highlight: false,
  },
];

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyRM: 149,
    yearlyRM: 119,
    popular: false,
    tagEn: '63% cheaper than Wati Growth',
    tagKo: 'Wati Growth(RM 399) 대비 63% 저렴',
    descEn: 'For solo owners & boutique shops who want 24/7 AI replies and zero missed bookings.',
    descKo: '1인 샵과 소규모 매장을 위한 24시간 AI 응대 & 자동 예약 필수 패키지.',
    featuresEn: [
      '24/7 Multi-language AI FAQ (EN · BM · CN · Manglish)',
      'Staff & duration-aware Google Calendar booking',
      'Smart Human Handoff alerts for complex questions',
      'Auto customer lead capture to Google Sheets',
      'Done-For-You setup within 24 hours',
    ],
    featuresKo: [
      '24시간 다국어 AI 상담 (영어·말레이어·중국어·한국어)',
      '담당자·서비스 소요시간별 구글 캘린더 자동 예약',
      '복잡한 전문 질문 사장님 즉시 알림 토스',
      '구글 시트 단골 고객 리드 자동 축적',
      '메뉴판만 주시면 24시간 내 세팅 대행 포함',
    ],
    websiteAddon: '+RM 100 / mo',
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyRM: 249,
    yearlyRM: 199,
    popular: true,
    tagEn: '50% cheaper than SleekFlow Pro',
    tagKo: 'SleekFlow Pro(RM 499) 대비 50% 저렴',
    descEn: 'Our #1 bestseller for busy salons, spas, clinics & detailing shops to eliminate no-shows.',
    descKo: '미용실·스파·치과·디테일링 샵의 노쇼를 완벽 차단하는 가장 인기 있는 주력 플랜.',
    featuresEn: [
      'Everything in Starter, plus:',
      'DuitNow QR / Payment link + AI Receipt Photo Verification',
      'Automated 24-hour No-Show Prevention reminders',
      'Post-visit 5-Star Google Maps Review booster',
      'Nightly 9 PM Owner Revenue & FAQ Briefing',
      'Lightweight Shared Team Inbox (up to 5 staff)',
    ],
    featuresKo: [
      'Starter의 모든 기능 포함 +',
      'DuitNow QR / 결제 링크 + AI 영수증 사진 자동 판독',
      '예약 24시간 전 노쇼 방지 자동 리마인더',
      '방문 후 구글 지도 별점 5점 리뷰 자동 유도',
      '매일 밤 9시 사장님 일일 매출·문의 요약 브리핑',
      '경량 팀 공유 인박스 (직원 최대 5명)',
    ],
    websiteAddon: '+RM 100 / mo',
  },
  {
    id: 'scale',
    name: 'All-in-One Scale',
    monthlyRM: 399,
    yearlyRM: 319,
    popular: false,
    tagEn: 'Website Included FREE (RM 100 value)',
    tagKo: '구글 시트 연동 공식 웹사이트 무료 포함!',
    descEn: 'Complete digital lock-in: WhatsApp AI + Google-SEO Shop Website + Broadcast Marketing.',
    descKo: '왓츠앱 AI + 구글 SEO 공식 웹사이트 + 단골 단체 홍보까지 올인원 성장 패키지.',
    featuresEn: [
      'Everything in Pro, plus:',
      'Google-SEO Shop Website INCLUDED (RM 100/mo value FREE)',
      'Edit prices, photos & staff anytime via Google Sheets',
      'Segmented Broadcast & Birthday Voucher automation',
      'Multi-branch support (up to 3 outlets)',
      'Priority WhatsApp technical support',
    ],
    featuresKo: [
      'Pro의 모든 기능 포함 +',
      '구글 SEO 공식 매장 웹사이트 무료 포함 (RM 100 가치)',
      '구글 엑셀 1개로 홈페이지 + AI 가격표 동시 수정',
      '단골 태그별 단체 홍보 & 생일 쿠폰 자동 발송',
      '다지점 통합 관리 (최대 3개 지점)',
      '우선 기술 지원 및 정기 프롬프트 최적화',
    ],
    websiteAddon: 'INCLUDED FREE',
  },
];

export const FAQ_ITEMS = [
  {
    qEn: 'Will my existing WhatsApp number get banned?',
    qKo: '제 기존 왓츠앱 번호가 정지되거나 차단되지 않나요?',
    aEn: 'Never. Unlike cheap unofficial WhatsApp Web scripts that trigger bans, Click \'n GO runs 100% on the Official Meta WhatsApp Cloud API.',
    aKo: '절대 정지되지 않습니다. 불법 왓츠앱 웹 자동화 프로그램과 달리, Click \'n GO는 메타(Meta)가 공식 허가한 WhatsApp Cloud API만 100% 사용합니다.',
  },
  {
    qEn: 'Are there any hidden Meta messaging fees?',
    qKo: '구독료 외에 메타(Meta) 문자 요금이 따로 나가나요?',
    aEn: 'When a customer messages you first and our AI replies within 24 hours (95% of salon/clinic chats), Meta charges RM 0 (completely free). Only when YOU initiate outbound messages (24h reminders ~RM 0.06 or promo broadcasts ~RM 0.38) does Meta bill your linked card directly at official cost with 0% markup from us.',
    aKo: '손님이 먼저 말을 걸어 24시간 안에 AI가 답장하는 경우(전체 업무의 95%) 메타 요금은 0원(완전 무료)입니다. 가게가 먼저 보내는 예약 알림(건당 약 RM 0.06)이나 단체 홍보(건당 약 RM 0.38)만 메타가 사장님 등록 카드로 실비 그대로 청구하며, 저희 추가 마진은 0%입니다.',
  },
  {
    qEn: 'Do I have to build complex chatbot flows myself?',
    qKo: 'Wati나 SleekFlow처럼 제가 직접 복잡한 챗봇을 조립해야 하나요?',
    aEn: 'No! Just send us your price list photo, opening hours, and staff names. We configure your entire AI assistant and Google Sheet within 24 hours.',
    aKo: '아니요! 서비스 가격표, 영업시간, 담당자/팀원 이름만 보내주시면 저희가 24시간 안에 AI 봇과 구글 시트를 100% 세팅해 드립니다.',
  },
  {
    qEn: 'How does the +RM 100 Google-Sheets Website work?',
    qKo: '+RM 100 구글 시트 연동 홈페이지는 어떻게 작동하나요?',
    aEn: 'We give you a sleek, mobile-first shop website showcasing your team, service photos, and prices. Whenever you update a price or promo in your simple Google Sheet, BOTH your website and your WhatsApp AI update automatically within minutes.',
    aKo: '팀·전문가 소개, 서비스 사진, 가격표가 담긴 멋진 모바일 홈페이지를 만들어 드립니다. 사장님이 구글 엑셀(시트)에서 가격이나 공지만 고치면, 홈페이지와 왓츠앱 AI 답변이 동시에 자동 업데이트됩니다.',
  },
  {
    qEn: 'Can I cancel anytime after the 15-day free trial?',
    qKo: '15일 무료 체험 후 마음에 안 들면 위약금 없이 해지할 수 있나요?',
    aEn: 'Yes, 100%. No lock-in contracts and zero cancellation fees. Your customer lead sheet always belongs to you.',
    aKo: '네, 100% 가능합니다. 약정이나 해지 위약금이 전혀 없으며, 그동안 쌓인 고객 단골 장부(구글 시트)는 100% 사장님 소유입니다.',
  },
];
