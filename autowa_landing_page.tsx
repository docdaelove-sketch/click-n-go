import React, { useState } from 'react';
import { 
  MessageSquare, Settings, Zap, CheckCircle2, XCircle, 
  Smartphone, QrCode, ArrowRight, Check, CreditCard, 
  Globe, Calendar, Clock, ShieldCheck, ChevronDown,
  CalendarDays, MessageCircleQuestion, Wallet, Users,
  Magnet, ShoppingBag, BellOff, RefreshCw,
  Star, Megaphone, Gift, Ticket,
  Headset, FileText, Languages, MapPin
} from 'lucide-react';
import { Pricing } from '@/components/ui/pricing';

const translations = {
  en: {
    navFeatures: "Features",
    navDemo: "Live Demo",
    navPricing: "Pricing",
    navLogin: "Login",
    navStart: "Get Started",
    heroBadge: "#1 WhatsApp AI for Local Businesses",
    heroTitle1: "Stop Losing Customers",
    heroTitle2: "While You Sleep.",
    heroSub: "Your 24/7 WhatsApp AI Assistant books appointments, answers FAQs, and takes payments automatically.",
    heroBtnDemo: "View Live Demo",
    heroBtnPrice: "See Pricing",
    mockupTitle: "Your Business AI",
    mockupStatus: "Online 24/7",
    mockupMsg1: "Can I book a massage for tomorrow at 2 PM?",
    mockupMsg2: "Yes, 2 PM is available! 💆‍♀️\nI have reserved it for you. Would you like to pay the RM 20 deposit now to confirm?",
    mockupMsg3: "Yes, here is the payment.",
    mockupMsg4: "Payment received! ✅ Your booking is confirmed. See you tomorrow at 2 PM.",
    compTitle: "Why struggle when AI can do it for you?",
    compSub: "The difference between an overwhelmed owner and a scaling business.",
    compNoAI: "Without Click 'n GO",
    compNoAIF1: "99+ Unread Messages",
    compNoAIF1Sub: "Overwhelmed by repetitive customer questions.",
    compNoAIF2: "Late Night Replies",
    compNoAIF2Sub: "Working after hours just to catch up on chats.",
    compNoAIF3: "Lost Bookings & Costly No-Shows",
    compNoAIF3Sub: "Customers leave when replies are delayed, and no-shows hurt your revenue.",
    compWithAI: "With Click 'n GO",
    compWithAIF1: "Instant 24/7 Responses",
    compWithAIF1Sub: "Every inquiry receives an immediate, accurate reply.",
    compWithAIF2: "Automated Bookings",
    compWithAIF2Sub: "Appointments are seamlessly synced directly to your calendar.",
    compWithAIF3: "In-Chat Upfront Deposits",
    compWithAIF3Sub: "Collect deposits right inside WhatsApp to eliminate no-shows.",
    feat1Title: "Zero App Installs Required",
    feat1Sub: "No apps for customers to download. Runs directly inside WhatsApp.",
    feat2Title: "Full-Stack Automation",
    feat2Sub: "Handles FAQs, bookings, and payments so you can focus on running your business.",
    feat3Title: "Live Calendar & Web Sync",
    feat3Sub: "Flawlessly syncs with Google-optimized calendars to prevent double bookings.",
    
    // Showcase Section
    showcaseTitle: "Discover the Possibilities",
    showcaseSub: "Everything you need to run your business on autopilot, right inside WhatsApp.",
    cat1Name: "Booking & Payments",
    cat1Desc: "Automate appointments, eliminate double bookings, and collect instant upfront deposits directly in WhatsApp.",
    cat2Name: "Sales & Marketing",
    cat2Desc: "Turn ad traffic into paying customers and boost average order value with proactive AI recommendations.",
    cat3Name: "Customer Retention",
    cat3Desc: "Build lifelong customer loyalty, collect 5-star Google reviews, and celebrate special moments on autopilot.",
    cat4Name: "Smart Operations",
    cat4Desc: "Streamline daily operations with multilingual support, instant staff handoff, and nightly executive briefings.",
    
    f1Title: "Smart AI Booking", f1Desc: "Checks live calendar & automatically handles bookings and reminders.", f1Badge: "Live Calendar Sync",
    f2Title: "24/7 Instant FAQ", f2Desc: "Answers questions about hours, location, and pricing instantly.", f2Badge: "Instant 1s Reply",
    f3Title: "In-Chat Payments", f3Desc: "Generates DuitNow/Stripe links directly in the chat for deposits.", f3Badge: "In-Chat Payments",
    f4Title: "Virtual Queueing", f4Desc: "Customers join a waitlist via WhatsApp and get notified when it's their turn.", f4Badge: "Smart Waitlist",
    
    f5Title: "Lead Capture & Qualification", f5Desc: "Automatically engages and converts inbound traffic from Facebook and IG ads.", f5Badge: "Meta Ads Conversion",
    f6Title: "Catalog Recommendations", f6Desc: "Suggests menu items or services based on customer preferences.", f6Badge: "Personalized Suggestions",
    f7Title: "No-Show Prevention", f7Desc: "Sends auto-reminders before appointments and handles rescheduling.", f7Badge: "Zero No-Shows",
    f8Title: "Recurring Orders", f8Desc: "Automates subscription renewals and re-orders with 1-click payments.", f8Badge: "1-Click Reorders",
    
    f9Title: "Automated Reviews", f9Desc: "Follows up after visits to collect ratings and drive 5-star Google Maps reviews.", f9Badge: "5-Star Google Reviews",
    f10Title: "Broadcast Marketing", f10Desc: "Sends targeted promotions and coupons to specific customer groups.", f10Badge: "Segmented Broadcast",
    f11Title: "Anniversary & Birthday Rewards", f11Desc: "Automatically sends personalized birthday or anniversary discount vouchers.", f11Badge: "Birthday Gifts",
    f12Title: "Digital Loyalty Stamp", f12Desc: "Tracks loyalty stamps directly in WhatsApp without physical cards.", f12Badge: "Digital Stamp Card",
    
    f13Title: "Human Handoff", f13Desc: "Instantly alerts you to take over for complex inquiries or complaints.", f13Badge: "Seamless Staff Alert",
    f14Title: "Daily AI Briefing", f14Desc: "Sends a nightly report of total bookings, revenue, and top FAQs to you.", f14Badge: "Nightly WhatsApp Report",
    f15Title: "Multi-Language Bot", f15Desc: "Translates and replies seamlessly in English, Malay, Chinese, and Tamil.", f15Badge: "EN · MY · CN · TA",
    f16Title: "Location & Branch Routing", f16Desc: "Sends the nearest branch location and Google Maps navigation based on user location.", f16Badge: "GPS Navigation",

    // Live Demo Section
    demoTitle: "Experience Click 'n GO in Action",
    demoSub: "Scan the QR code below to chat with our live interactive demo bot on WhatsApp right now.",
    demoScan: "Scan QR with WhatsApp or Phone Camera",
    demoScanBadge: "Scan Me!",

    // Pricing Section
    priceTitle: "Transparent Pricing, Maximum ROI",
    priceSub: "Choose the perfect plan to automate and scale your local business.",
    priceBasic: "Basic",
    priceBasicSub: "Ideal for solo entrepreneurs and boutique studios starting out.",
    pricePro: "Pro",
    priceProSub: "Perfect for busy salons, clinics, and popular restaurants.",
    pricePrem: "Premium",
    pricePremSub: "Built for multi-branch franchises and high-volume operations.",
    popularBadge: "Most Popular",
    planSelect: "Select",
    perMonth: "per month",
    annualBilling: "Annual billing",
    save20: "(Save 20%)",
    billedMonthly: "billed monthly",
    billedAnnually: "billed annually",
    
    pBasic1: "24/7 Instant FAQ",
    pBasic2: "Smart AI Booking",
    pBasic3: "Human Handoff",
    pBasic4: "Multi-Language Bot",
    
    pProInc: "Everything in Basic, plus:",
    pPro1: "In-Chat Payments",
    pPro2: "No-Show Prevention",
    pPro3: "Automated Reviews",
    pPro4: "Digital Loyalty Stamp",
    pPro5: "Virtual Queueing",
    
    pPremInc: "Everything in Pro, plus:",
    pPrem1: "Broadcast Marketing",
    pPrem2: "Birthday/Anniversary Rewards",
    pPrem3: "Recurring Orders",
    pPrem4: "Daily AI Briefing",
    pPrem5: "Lead Capture (Ads)",

    webTitle: "Google-Optimized Website Add-on",
    webRec: "Highly Recommended",
    webSub: "Need a professional online presence? Get a high-converting website optimized for local Google searches, seamlessly synced with your WhatsApp AI calendar.",
    webF1: "Live Calendar Sync", webF2: "Local SEO Optimized", webF3: "Visual Portfolio Showcase",
    webAddText: "Add to any plan for only",
    webBtn: "Add Website",
    
    // Footer
    footerTitle: "Ready to Automate Your Business?",
    footerSub: "No setup fees. Start chatting with our team today to customize your AI.",
    footerBtn: "Talk to Us on WhatsApp",
    footerDesc: "Empowering Malaysian local businesses with smart 24/7 WhatsApp automation so you can click 'n go to bed peacefully.",
    footerCol1Title: "Product",
    footerCol2Title: "Company",
    footerCol3Title: "Legal",
    footerAbout: "About Click 'n GO",
    footerContact: "Contact Us (WhatsApp)",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Service",
    footerRights: "© 2026 Click 'n GO (to bed). Operated by Toti Castle (Business Reg. No.: 248-27-01627 | 256 Garak-ro, Songpa-gu, Seoul, 05634, Republic of Korea). All rights reserved."
  },
  ko: {
    navFeatures: "주요 기능",
    navDemo: "라이브 데모",
    navPricing: "요금 안내",
    navLogin: "로그인",
    navStart: "시작하기",
    heroBadge: "#1 로컬 비즈니스를 위한 왓츠앱 AI",
    heroTitle1: "잠든 사이에도 고객을",
    heroTitle2: "놓치지 마세요.",
    heroSub: "24시간 왓츠앱 AI 비서가 알아서 예약을 잡고, 질문에 답하며, 결제까지 자동으로 완벽 처리합니다.",
    heroBtnDemo: "실시간 데모 체험",
    heroBtnPrice: "요금제 보기",
    mockupTitle: "비즈니스 AI 비서",
    mockupStatus: "24시간 온라인",
    mockupMsg1: "내일 오후 2시에 마사지 예약 가능한가요?",
    mockupMsg2: "네, 내일 오후 2시 예약 가능합니다! 💆‍♀️\n우선 임시 등록해 드렸습니다. 예약을 바로 확정하시려면 예약금 RM 20을 지금 결제하시겠습니까?",
    mockupMsg3: "네, 결제 완료했습니다.",
    mockupMsg4: "결제가 정상 확인되었습니다! ✅ 예약이 확정되었습니다. 내일 오후 2시에 뵙겠습니다.",
    compTitle: "AI가 알아서 해주는데 왜 스트레스 받으시나요?",
    compSub: "지친 사장님과 지속 성장하는 비즈니스의 확실한 차이",
    compNoAI: "Click 'n GO 도입 전",
    compNoAIF1: "99+ 쌓여있는 읽지 않은 메시지",
    compNoAIF1Sub: "끝없이 쏟아지는 반복 문의로 인한 업무 과부하.",
    compNoAIF2: "심야 시간 수동 답장",
    compNoAIF2Sub: "퇴근 후에도 스마트폰을 손에서 놓지 못하는 피로한 일상.",
    compNoAIF3: "예약 누락 및 노쇼(No-show)",
    compNoAIF3Sub: "늦은 응대로 고객은 이탈하고, 노쇼로 매출 손실이 발생합니다.",
    compWithAI: "Click 'n GO 도입 후",
    compWithAIF1: "24시간 1초 즉각 응답",
    compWithAIF1Sub: "모든 고객 문의에 지체 없이 실시간으로 정확하게 답변합니다.",
    compWithAIF2: "100% 자동 예약 확정",
    compWithAIF2Sub: "웹 캘린더와 실시간 연동되어 빈 시간을 찾아 자동으로 예약합니다.",
    compWithAIF3: "채팅 내 즉시 선결제",
    compWithAIF3Sub: "채팅창에서 간편하게 예약금을 수납해 노쇼를 원천 차단합니다.",
    feat1Title: "별도 앱 설치 불필요",
    feat1Sub: "고객이 번거롭게 앱을 설치할 필요 없이, 누구나 매일 쓰는 왓츠앱에서 바로 작동합니다.",
    feat2Title: "스마트 올인원 자동화",
    feat2Sub: "단순 문의 응대, 예약, 결제까지 AI가 처리하여 사장님은 본업에만 집중할 수 있습니다.",
    feat3Title: "웹사이트 & 구글 캘린더 완벽 연동",
    feat3Sub: "구글 최적화 웹 캘린더와 실시간 동기화되어 더블 부킹(중복 예약)을 완벽 차단합니다.",
    
    // Showcase Section
    showcaseTitle: "왓츠앱으로 가능한 모든 자동화",
    showcaseSub: "단순한 챗봇을 넘어, 비즈니스를 자동으로 굴러가게 만드는 16가지 강력한 기능을 만나보세요.",
    cat1Name: "예약 및 결제",
    cat1Desc: "더블 부킹(중복 예약)과 노쇼를 완벽히 차단하고, 채팅창 안에서 예약금 결제까지 즉시 완료합니다.",
    cat2Name: "영업 및 마케팅",
    cat2Desc: "SNS 광고로 유입된 잠재 고객을 1초 만에 응대하고, 고객 취향 맞춤 추천으로 재구매를 극대화합니다.",
    cat3Name: "고객 리텐션",
    cat3Desc: "종이 쿠폰 없이 단골 고객을 락인(Lock-in)하고, 구글 5성 리뷰와 기념일 축하 혜택을 자동 발송합니다.",
    cat4Name: "스마트 운영",
    cat4Desc: "다국어 실시간 자동 통역부터 직원 즉시 인계, 매일 밤 매출 정산 리포트까지 빈틈없이 운영합니다.",
    
    f1Title: "스마트 AI 실시간 예약", f1Desc: "실시간 캘린더를 확인하여 빈 시간을 안내하고 자동 예약 및 리마인더를 처리합니다.", f1Badge: "실시간 캘린더 연동",
    f2Title: "24/7 지능형 FAQ", f2Desc: "영업시간, 매장 위치, 주차, 가격 안내 등을 24시간 실시간으로 응대합니다.", f2Badge: "1초 즉각 응답",
    f3Title: "채팅창 내 간편결제", f3Desc: "채팅창에서 DuitNow, Stripe 결제 링크를 즉시 생성하여 예약금을 수납합니다.", f3Badge: "채팅창 원스톱 결제",
    f4Title: "모바일 원격 대기열(웨이팅)", f4Desc: "왓츠앱으로 대기를 등록하고 입장 차례가 다가오면 자동 호출 알림을 보냅니다.", f4Badge: "모바일 원격 줄서기",
    
    f5Title: "광고 잠재 고객 자동 전환", f5Desc: "인스타그램/페이스북 광고로 유입된 고객의 문의를 즉각 응대하여 이탈을 방지합니다.", f5Badge: "광고 고객 이탈 방지",
    f6Title: "맞춤 상품 및 메뉴 추천", f6Desc: "고객 취향과 이전 이용 내역을 바탕으로 인기 메뉴나 시술을 스마트하게 제안합니다.", f6Badge: "맞춤형 메뉴 제안",
    f7Title: "노쇼(No-Show) 방지 시스템", f7Desc: "예약 전 자동 리마인더를 발송하고, 고객 취소 시 즉시 일정 재조정을 제안합니다.", f7Badge: "노쇼 사전 차단",
    f8Title: "정기 구독 및 재주문 자동화", f8Desc: "재구매 주기가 다가오면 원클릭 결제 링크와 재주문 알림을 자동으로 발송합니다.", f8Badge: "원클릭 정기 재구매",
    
    f9Title: "구글 리뷰 자동 수집", f9Desc: "서비스 이용 후 만족도를 확인하고, 긍정적인 평가는 구글 맵스 리뷰 등록으로 유도합니다.", f9Badge: "구글 5성 리뷰 자동화",
    f10Title: "타겟 고객 맞춤 프로모션", f10Desc: "원하는 고객 그룹을 선별하여 특별 할인 쿠폰 및 프로모션을 맞춤 발송합니다.", f10Badge: "타겟 맞춤 메시지",
    f11Title: "생일·기념일 자동 쿠폰", f11Desc: "고객 생일이나 기념일에 맞춰 축하 메시지와 할인 바코드를 자동 선물합니다.", f11Badge: "생일·기념일 감동 쿠폰",
    f12Title: "디지털 스탬프 적립", f12Desc: "종이 카드 없이 왓츠앱으로 스탬프를 적립하여 단골 고객의 재방문을 유도합니다.", f12Badge: "스마트 단골 적립",
    
    f13Title: "상담원 원클릭 인계", f13Desc: "복잡한 문의나 특이사항 발생 시 AI가 관리자에게 즉시 알림을 주어 사람이 개입할 수 있습니다.", f13Badge: "관리자 즉시 인계",
    f14Title: "AI 일일 영업 요약 리포트", f14Desc: "매일 밤 총 예약 건수, 발생 매출, 주요 문의 통계를 요약하여 사장님께 보고합니다.", f14Badge: "매일 밤 매출 요약",
    f15Title: "다국어 실시간 자동 응대", f15Desc: "영어, 말레이어, 중국어, 타밀어 등 고객의 언어를 자동 인식하여 자연스럽게 대화합니다.", f15Badge: "영어·말레이·중국·타밀어",
    f16Title: "위치 기반 최단 지점 안내", f16Desc: "고객이 현재 위치를 전송하면 가장 가까운 매장 정보와 지도 내비게이션 링크를 즉시 안내합니다.", f16Badge: "1초 네비게이션 안내",

    // Live Demo Section
    demoTitle: "Click 'n GO를 직접 체험해보세요",
    demoSub: "아래 QR 코드를 스캔하시면 실제 작동하는 왓츠앱 데모 봇과 지금 바로 대화해보실 수 있습니다.",
    demoScan: "왓츠앱 또는 휴대폰 카메라로 QR 스캔",
    demoScanBadge: "스캔해 보세요!",

    // Pricing Section
    priceTitle: "합리적인 요금, 압도적인 효과",
    priceSub: "매장 규모와 상황에 맞는 최적의 플랜을 선택하세요.",
    priceBasic: "베이직",
    priceBasicSub: "처음 시작하는 1인 창업자와 소형 매장을 위한 플랜.",
    pricePro: "프로 (Pro)",
    priceProSub: "예약과 문의가 많은 미용실, 클리닉 & 인기 식당을 위한 플랜.",
    pricePrem: "프리미엄",
    pricePremSub: "다점포 프랜차이즈 및 대규모 고객을 응대하는 비즈니스.",
    popularBadge: "가장 인기",
    planSelect: "선택하기",
    perMonth: "월",
    annualBilling: "연간 결제",
    save20: "(20% 할인)",
    billedMonthly: "매월 청구",
    billedAnnually: "매년 청구 (20% 절약)",
    
    pBasic1: "24/7 지능형 FAQ",
    pBasic2: "스마트 AI 예약",
    pBasic3: "상담원 즉시 전환",
    pBasic4: "다국어 자동 응대",
    
    pProInc: "베이직 플랜의 모든 기능, 추가로:",
    pPro1: "채팅창 내 간편결제",
    pPro2: "노쇼 방지 시스템",
    pPro3: "구글 리뷰 자동 수집",
    pPro4: "디지털 스탬프 적립",
    pPro5: "원격 대기열(웨이팅)",
    
    pPremInc: "프로 플랜의 모든 기능, 추가로:",
    pPrem1: "타겟 고객 맞춤 프로모션",
    pPrem2: "생일·기념일 자동 쿠폰",
    pPrem3: "정기 구독 및 재주문 자동화",
    pPrem4: "AI 일일 영업 요약 리포트",
    pPrem5: "광고 잠재 고객 자동 전환 (FB/IG)",

    webTitle: "구글 최적화 웹사이트 추가 (옵션)",
    webRec: "강력 추천",
    webSub: "로컬 구글 검색에서 매장을 상위에 노출하고 싶으신가요? 왓츠앱 AI 캘린더와 실시간 동기화되어 예약 중복을 방지하는 고품질 포트폴리오 웹사이트를 함께 제공합니다.",
    webF1: "캘린더 실시간 연동", webF2: "구글 로컬 SEO 최적화", webF3: "고품질 갤러리/포트폴리오",
    webAddText: "모든 플랜에 추가 가능",
    webBtn: "웹사이트 추가하기",
    
    // Footer
    footerTitle: "비즈니스를 자동화할 준비가 되셨나요?",
    footerSub: "복잡한 초기 세팅비가 없습니다. 지금 바로 전문 팀과 상담하고 맞춤형 AI를 구축하세요.",
    footerBtn: "왓츠앱으로 도입 상담하기",
    footerDesc: "스마트한 24/7 왓츠앱 자동화로 사장님의 편안한 퇴근과 숙면을 Click 'n GO가 함께합니다.",
    footerCol1Title: "서비스",
    footerCol2Title: "회사 소개",
    footerCol3Title: "약관 및 정책",
    footerAbout: "Click 'n GO 소개",
    footerContact: "도입 상담 (WhatsApp)",
    footerPrivacy: "개인정보 처리방침",
    footerTerms: "서비스 이용약관",
    footerRights: "© 2026 Click 'n GO (to bed). Operated by Toti Castle (Business Reg. No.: 248-27-01627 | 256 Garak-ro, Songpa-gu, Seoul, 05634, Republic of Korea). All rights reserved."
  },
  ms: {
    navFeatures: "Ciri-ciri",
    navDemo: "Demo Langsung",
    navPricing: "Pakej Harga",
    navLogin: "Log Masuk",
    navStart: "Mula Sekarang",
    heroBadge: "#1 AI WhatsApp untuk Perniagaan Tempatan",
    heroTitle1: "Jangan Lagi Kehilangan Pelanggan",
    heroTitle2: "Semasa Anda Tidur.",
    heroSub: "Pembantu AI WhatsApp 24/7 anda menguruskan tempahan, menjawab soalan lazim (FAQ), dan menerima bayaran secara automatik.",
    heroBtnDemo: "Cuba Demo Langsung",
    heroBtnPrice: "Lihat Pakej Harga",
    mockupTitle: "AI Perniagaan Anda",
    mockupStatus: "Dalam Talian 24/7",
    mockupMsg1: "Boleh saya tempah sesi urutan esok pukul 2 petang?",
    mockupMsg2: "Ya, slot pukul 2 petang masih kosong! 💆‍♀️\nSaya telah simpankan slot untuk anda. Adakah anda ingin bayar deposit RM 20 sekarang untuk pengesahan?",
    mockupMsg3: "Baik, bayaran telah dibuat.",
    mockupMsg4: "Bayaran berjaya diterima! ✅ Tempahan anda telah disahkan. Jumpa anda esok jam 2 petang!",
    compTitle: "Kenapa perlu pening kepala jika AI boleh uruskan segalanya?",
    compSub: "Beza ketara antara pemilik yang tertekan dengan perniagaan yang berkembang pesat.",
    compNoAI: "Sebelum Click 'n GO",
    compNoAIF1: "99+ Mesej Belum Berbalas",
    compNoAIF1Sub: "Terbeban dengan lambakan soalan berulang setiap hari.",
    compNoAIF2: "Balas Mesej Lewat Malam",
    compNoAIF2Sub: "Terpaksa bekerja lebih masa selepas waktu operasi semata-mata untuk membalas chat.",
    compNoAIF3: "Tempahan Terlepas & Pelanggan 'No-Show'",
    compNoAIF3Sub: "Pelanggan lari akibat balasan lambat, pembatalan saat akhir merugikan pendapatan anda.",
    compWithAI: "Dengan Click 'n GO",
    compWithAIF1: "Balasan Pantas 24/7 Tanpa Henti",
    compWithAIF1Sub: "Setiap pelanggan menerima maklum balas segera dan tepat dalam beberapa saat.",
    compWithAIF2: "Tempahan Automatik Sepenuhnya",
    compWithAIF2Sub: "Jadual disegerakkan terus ke kalendar anda tanpa risiko pertembungan waktu.",
    compWithAIF3: "Bayaran Deposit Terus di Chat",
    compWithAIF3Sub: "Kutip deposit serta-merta melalui WhatsApp untuk menghapuskan masalah pelanggan 'no-show'.",
    feat1Title: "Tanpa Perlu Muat Turun Aplikasi",
    feat1Sub: "Pelanggan tidak perlu muat turun aplikasi baharu. Kami terus bersepadu dengan WhatsApp sedia ada.",
    feat2Title: "Automasi Pintar Menyeluruh",
    feat2Sub: "AI mengendalikan FAQ, tempahan, dan bayaran agar anda boleh fokus sepenuhnya pada perniagaan.",
    feat3Title: "Integrasi Laman Web & Kalendar",
    feat3Sub: "Disegerakkan dengan kalendar optimum Google untuk mencegah sebarang tempahan bertindih.",
    
    // Showcase Section
    showcaseTitle: "Terokai Segala Kemungkinan",
    showcaseSub: "16 fungsi berkuasa untuk mengautomasikan perniagaan anda secara autopilot, terus dari WhatsApp.",
    cat1Name: "Tempahan & Pembayaran",
    cat1Desc: "Hapuskan tempahan bertindih dan risiko 'no-show', kutip bayaran deposit terus dalam WhatsApp.",
    cat2Name: "Jualan & Pemasaran",
    cat2Desc: "Tukar prospek iklan menjadi pelanggan sebenar dan tingkatkan jualan dengan cadangan pintar AI.",
    cat3Name: "Pengekalan Pelanggan",
    cat3Desc: "Bina kesetiaan pelanggan berkekalan, kutip ulasan 5-bintang Google dan raikan hari istimewa secara autopilot.",
    cat4Name: "Operasi Pintar",
    cat4Desc: "Operasi harian lebih lancar dengan sokongan pelbagai bahasa, pengambilalihan staf dan laporan jualan harian.",
    
    f1Title: "Tempahan Pintar AI", f1Desc: "Menyemak jadual terkini serta menguruskan tempahan dan peringatan secara automatik.", f1Badge: "Segerak Kalendar Langsung",
    f2Title: "Jawapan FAQ 24/7", f2Desc: "Menjawab soalan berkaitan waktu operasi, lokasi, dan harga serta-merta.", f2Badge: "Balasan 1 Saat",
    f3Title: "Pembayaran Terus di Chat", f3Desc: "Jana pautan DuitNow/Stripe secara langsung dalam perbualan untuk kutipan deposit.", f3Badge: "Bayaran Terus Chat",
    f4Title: "Sistem Giliran Maya", f4Desc: "Pelanggan mendaftar senarai menunggu melalui WhatsApp dan menerima notifikasi apabila giliran tiba.", f4Badge: "Giliran Maya Pintar",
    
    f5Title: "Pengumpulan Prospek Iklan", f5Desc: "Melayan dan menyaring bakal pelanggan daripada iklan Facebook/Instagram secara automatik.", f5Badge: "Tukar Iklan Jadi Jualan",
    f6Title: "Cadangan Katalog Pintar", f6Desc: "Mencadangkan menu atau perkhidmatan yang bersesuaian dengan kecenderungan pelanggan.", f6Badge: "Cadangan Menu Tepat",
    f7Title: "Pencegahan Pelanggan 'No-Show'", f7Desc: "Menghantar peringatan automatik sebelum janji temu dan mengendalikan penjadualan semula.", f7Badge: "Cegah No-Show",
    f8Title: "Pesanan Berkala & Ulangan", f8Desc: "Mengautomasikan pembaharuan langganan dan pesanan semula dengan pembayaran satu klik.", f8Badge: "Pesanan Semula 1-Klik",
    
    f9Title: "Kutipan Ulasan Automatik", f9Desc: "Susulan selepas lawatan untuk mendapatkan rating dan meningkatkan ulasan 5-bintang di Google Maps.", f9Badge: "Ulasan 5-Bintang Google",
    f10Title: "Pemasaran WhatsApp Broadcast", f10Desc: "Menghantar promosi khusus dan kupon diskaun kepada kumpulan sasaran pelanggan.", f10Badge: "Siaran Sasaran Khusus",
    f11Title: "Ganjaran Hari Lahir & Ulang Tahun", f11Desc: "Menghantar ucapan dan kod diskaun secara automatik pada tarikh istimewa pelanggan.", f11Badge: "Hadiah Hari Lahir",
    f12Title: "Kad Kesetiaan Digital", f12Desc: "Kumpul cop kesetiaan digital dalam WhatsApp tanpa memerlukan kad fizikal.", f12Badge: "Kad Kesetiaan Digital",
    
    f13Title: "Pengambilalihan Staf (Human Handoff)", f13Desc: "Memberi amaran segera kepada anda untuk mengambil alih perbualan jika ada pertanyaan rumit atau aduan.", f13Badge: "Alih ke Staf Segera",
    f14Title: "Ringkasan Harian AI", f14Desc: "Menerima laporan harian tentang jumlah tempahan, hasil jualan, dan soalan popular setiap malam.", f14Badge: "Laporan Jualan Malam",
    f15Title: "Bot Pelbagai Bahasa", f15Desc: "Menterjemah dan membalas secara lancar dalam Bahasa Inggeris, Melayu, Cina dan Tamil.", f15Badge: "EN · MY · CN · TA",
    f16Title: "Panduan Lokasi & Navigasi", f16Desc: "Menghantar lokasi cawangan terdekat berserta pautan navigasi Google Maps mengikut lokasi pelanggan.", f16Badge: "Navigasi GPS Pantas",

    // Live Demo Section
    demoTitle: "Lihat Click 'n GO Beraksi Secara Langsung",
    demoSub: "Imbas kod QR di bawah untuk mula bersembang dengan bot demo WhatsApp kami sekarang.",
    demoScan: "Imbas dengan WhatsApp atau Kamera Telefon",
    demoScanBadge: "Imbas Saya!",

    // Pricing Section
    priceTitle: "Harga Telus, Pulangan Pelaburan (ROI) Tinggi",
    priceSub: "Pilih pelan terbaik untuk mengautomasikan dan mengembangkan perniagaan tempatan anda.",
    priceBasic: "Asas (Basic)",
    priceBasicSub: "Sesuai untuk usahawan solo dan studio kecil yang baru bermula.",
    pricePro: "Pro",
    priceProSub: "Pilihan tepat untuk salun, klinik, dan restoran yang sibuk.",
    pricePrem: "Premium",
    pricePremSub: "Dikhaskan untuk francais pelbagai cawangan & jumlah transaksi tinggi.",
    popularBadge: "Paling Popular",
    planSelect: "Pilih",
    perMonth: "sebulan",
    annualBilling: "Bil tahunan",
    save20: "(Jimat 20%)",
    billedMonthly: "dibilkan setiap bulan",
    billedAnnually: "dibilkan setiap tahun",
    
    pBasic1: "Jawapan FAQ 24/7",
    pBasic2: "Tempahan Pintar AI",
    pBasic3: "Pengambilalihan Staf",
    pBasic4: "Bot Pelbagai Bahasa",
    
    pProInc: "Semua ciri Asas, ditambah:",
    pPro1: "Pembayaran Terus di Chat",
    pPro2: "Pencegahan 'No-Show'",
    pPro3: "Kutipan Ulasan Automatik",
    pPro4: "Kad Kesetiaan Digital",
    pPro5: "Sistem Giliran Maya",
    
    pPremInc: "Semua ciri Pro, ditambah:",
    pPrem1: "Pemasaran WhatsApp Broadcast",
    pPrem2: "Ganjaran Hari Lahir/Ulang Tahun",
    pPrem3: "Pesanan Berkala & Ulangan",
    pPrem4: "Ringkasan Harian AI",
    pPrem5: "Pengumpulan Prospek (Iklan FB/IG)",

    webTitle: "Laman Web Optimum Google (Pilihan Tambahan)",
    webRec: "Sangat Disyorkan",
    webSub: "Ingin perniagaan anda mendapat tempat teratas di carian Google tempatan? Miliki laman web berprestasi tinggi yang disegerakkan terus dengan Kalendar AI WhatsApp anda.",
    webF1: "Segerak Kalendar Langsung", webF2: "Dioptimumkan SEO Google", webF3: "Galeri & Portfolio Visual",
    webAddText: "Tambahan untuk mana-mana pelan hanya",
    webBtn: "Tambah Laman Web",
    
    // Footer
    footerTitle: "Bersedia untuk Mengautomasikan Perniagaan Anda?",
    footerSub: "Tiada yuran persediaan tersembunyi. Mulakan perbualan dengan pasukan kami hari ini untuk menyesuaikan AI anda.",
    footerBtn: "Hubungi Kami di WhatsApp",
    footerDesc: "Memperkasakan perniagaan tempatan Malaysia dengan automasi pintar WhatsApp 24/7 agar anda boleh tidur dengan tenang.",
    footerCol1Title: "Produk",
    footerCol2Title: "Syarikat",
    footerCol3Title: "Undang-undang",
    footerAbout: "Tentang Click 'n GO",
    footerContact: "Hubungi Kami (WhatsApp)",
    footerPrivacy: "Dasar Privasi",
    footerTerms: "Terma Perkhidmatan",
    footerRights: "© 2026 Click 'n GO (to bed). Hak cipta terpelihara."
  },
  zh: {
    navFeatures: "功能介绍",
    navDemo: "实时演示",
    navPricing: "价格方案",
    navLogin: "登录",
    navStart: "立即开始",
    heroBadge: "#1 专为实体商家打造的 WhatsApp AI",
    heroTitle1: "别让潜在客户",
    heroTitle2: "在您入睡时流失",
    heroSub: "您的 24/7 全天候 WhatsApp AI 智能助手，自动接收预约、解答常见疑问，并在聊天中直接完成收款。",
    heroBtnDemo: "体验实时演示",
    heroBtnPrice: "查看价格方案",
    mockupTitle: "您的专属商业 AI",
    mockupStatus: "24/7 全天候在线",
    mockupMsg1: "请问明天下午 2 点可以预约按摩吗？",
    mockupMsg2: "可以的，明天下午 2 点尚有空档！💆‍♀️\n已先为您保留名额。请问您现在要支付 RM 20 定金来确认预约吗？",
    mockupMsg3: "好的，已完成转账付款。",
    mockupMsg4: "已成功收到付款！✅ 您的预约已确认。明天下午 2 点不见不散！",
    compTitle: "AI 就能全搞定，何必让自己心力交瘁？",
    compSub: "精疲力竭的传统店主，与高效运转的增长型企业之间的本质区别。",
    compNoAI: "未接入 Click 'n GO 之前",
    compNoAIF1: "99+ 条未读消息",
    compNoAIF1Sub: "整天被大量机械重复的客户咨询轰炸，应接不暇。",
    compNoAIF2: "深夜仍在手工回信",
    compNoAIF2Sub: "下班后依然捧着手机加班回复，无法真正休息。",
    compNoAIF3: "漏单 & 客户爽约 (No-Show)",
    compNoAIF3Sub: "回复不及时导致顾客跑单，预约未到场造成直接营收损失。",
    compWithAI: "接入 Click 'n GO 之后",
    compWithAIF1: "24/7 秒级即时响应",
    compWithAIF1Sub: "每一位顾客的咨询都能在数秒内得到精准解答。",
    compWithAIF2: "100% 全自动预约排期",
    compWithAIF2Sub: "智能匹配日历空档，无缝完成预订，彻底告别撞单冲突。",
    compWithAIF3: "聊天内即时预收定金",
    compWithAIF3Sub: "在 WhatsApp 聊天中直接生成支付链接收定金，根除爽约损失。",
    feat1Title: "无需额外下载 App",
    feat1Sub: "顾客无需安装任何新软件，直接在人手必备的 WhatsApp 中无感互动。",
    feat2Title: "全场景智能自动化",
    feat2Sub: "自动处理答疑、预约与收款，让老板从繁琐杂事中抽身，专注核心业务发展。",
    feat3Title: "无缝同步独立网站与日历",
    feat3Sub: "与 Google 优化日历实时互通，多渠道预约统一管理，杜绝重叠订位。",
    
    // Showcase Section
    showcaseTitle: "解锁 WhatsApp 的无限可能",
    showcaseSub: "16 项强大功能一站式集成，让您的商业运转全面开启“自动驾驶”模式。",
    cat1Name: "预约与收款",
    cat1Desc: "彻底杜绝重叠订位与客户爽约，直接在 WhatsApp 聊天中完成预约确认与定金在线收取。",
    cat2Name: "销售与拓客",
    cat2Desc: "秒级承接每一笔广告潜在顾客，智能推荐专属项目与菜单，全面拉动复购与营收增长。",
    cat3Name: "客户留存与复购",
    cat3Desc: "告别易丢的纸质集点卡，自动沉淀 Google 五星好评，在生日纪念日送上专属礼遇锁定回头客。",
    cat4Name: "智能运营",
    cat4Desc: "四语实时无障碍互译、复杂咨询一键转交人工、每晚准时推送当日营收与预约数据简报。",
    
    f1Title: "智能 AI 预约排期", f1Desc: "实时检测日历空档，全自动完成时间锁定、预约确认与日程提醒。", f1Badge: "日历实时双向同步",
    f2Title: "24/7 智能 FAQ 问答", f2Desc: "关于营业时间、地址、停车与价目表的疑问，全天候秒级回复。", f2Badge: "1秒智能极速应答",
    f3Title: "聊天内无缝付款", f3Desc: "在对话中直接生成 DuitNow/Stripe 安全支付链接，快捷收取定金。", f3Badge: "聊天内一键付定金",
    f4Title: "线上虚拟排队系统", f4Desc: "顾客通过 WhatsApp 一键取号排队，临近叫号时自动发送入场提醒。", f4Badge: "手机一键远程排队",
    
    f5Title: "广告潜客自动捕获", f5Desc: "自动接待来自 Facebook/IG 广告的意向客户，智能筛选分类并促成转化。", f5Badge: "广告线索秒级转化",
    f6Title: "智能产品目录推荐", f6Desc: "根据顾客需求与过往偏好，精准推荐热销菜单或特色服务项目。", f6Badge: "客制化菜单推荐",
    f7Title: "防爽约 (No-Show) 机制", f7Desc: "预约前自动推送温馨提醒，遇突发情况支持一键改期重排。", f7Badge: "彻底根除爽约漏单",
    f8Title: "周期性复购与续费", f8Desc: "服务周期将至时，自动推送贴心提醒与一键付款链接，锁定长期复购。", f8Badge: "一键定期快捷复购",
    
    f9Title: "自动化好评沉淀", f9Desc: "服务结束后自动跟进满意度，引导优质客户前往 Google Maps 留下五星好评。", f9Badge: "Google 五星好评自动沉淀",
    f10Title: "精准群发营销推广", f10Desc: "支持按标签分组，向特定客群定向批量推送独家促销与优惠券。", f10Badge: "精准标签定向群发",
    f11Title: "生日与周年关怀礼遇", f11Desc: "在顾客生日或纪念日自动送上专属祝福及专属折扣条形码。", f11Badge: "生日专属关怀礼券",
    f12Title: "电子印章会员卡", f12Desc: "告别易丢失的纸质集点卡，在 WhatsApp 内轻松累积印章，提升客户粘性。", f12Badge: "电子会员集点积分",
    
    f13Title: "人工客服无缝切入", f13Desc: "遇到复杂疑难或投诉时，AI 即刻提醒管理者，无缝由真人接管。", f13Badge: "无缝呼叫真人客服",
    f14Title: "AI 每日运营简报", f14Desc: "每晚准时向您汇报当日总预约数、营收统计及热门咨询分析。", f14Badge: "每晚自动推送数据简报",
    f15Title: "多语言实时互译机器人", f15Desc: "精准识别并流畅转换英语、马来语、中文、泰米尔语，无障碍沟通。", f15Badge: "中·英·马·泰米尔实时互译",
    f16Title: "基于位置的就近分店导航", f16Desc: "根据顾客发送的定位，自动推送最近的分店地址与地图一键导航。", f16Badge: "一键导航最近分店",

    // Live Demo Section
    demoTitle: "亲身体验 Click 'n GO 的强大实力",
    demoSub: "扫描下方二维码，即可立即在 WhatsApp 中与我们的实时演示机器人互动体验。",
    demoScan: "使用 WhatsApp 或手机相机扫码",
    demoScanBadge: "扫码体验!",

    // Pricing Section
    priceTitle: "透明价格，看得见的超高投资回报率",
    priceSub: "选择最适合您业务规模的自动化解决方案。",
    priceBasic: "基础版 (Basic)",
    priceBasicSub: "适合刚起步的独立创业者与小型工作室。",
    pricePro: "专业版 (Pro)",
    priceProSub: "专为客流量大的美容美发沙龙、诊所及餐饮店设计。",
    pricePrem: "尊享版 (Premium)",
    pricePremSub: "适合多门店连锁品牌及超大规模客流的企业。",
    popularBadge: "最受欢迎",
    planSelect: "选择",
    perMonth: "每月",
    annualBilling: "按年付费",
    save20: "(立省 20%)",
    billedMonthly: "按月计费",
    billedAnnually: "按年计费",
    
    pBasic1: "24/7 智能 FAQ 问答",
    pBasic2: "智能 AI 预约排期",
    pBasic3: "人工客服无缝切入",
    pBasic4: "多语言自动识别",
    
    pProInc: "包含基础版全部功能，外加：",
    pPro1: "聊天内无缝付款",
    pPro2: "防爽约 (No-Show) 机制",
    pPro3: "自动化好评沉淀",
    pPro4: "电子印章会员卡",
    pPro5: "线上虚拟排队系统",
    
    pPremInc: "包含专业版全部功能，外加：",
    pPrem1: "精准群发营销推广",
    pPrem2: "生日与周年关怀礼遇",
    pPrem3: "周期性复购与续费",
    pPrem4: "AI 每日运营简报",
    pPrem5: "广告潜客自动捕获 (FB/IG)",

    webTitle: "Google 搜索优化独立网站（增值选项）",
    webRec: "强烈推荐",
    webSub: "想在本地 Google 搜索中脱颖而出？为您打造专属高颜值品牌官网，与 WhatsApp AI 日历实时互通，彻底避免预约撞期。",
    webF1: "日历双向实时同步", webF2: "Google 本地 SEO 深度优化", webF3: "高质感视觉作品集",
    webAddText: "加购至任何方案仅需",
    webBtn: "加购品牌网站",
    
    // Footer
    footerTitle: "准备好让您的业务迈入全自动化了吗？",
    footerSub: "无任何隐形初装费。即刻与我们的顾问沟通，量身定制您的专属 AI。",
    footerBtn: "在 WhatsApp 上与我们交谈",
    footerDesc: "通过 24/7 智能 WhatsApp 自动化，助您安心开启“自动驾驶”，放心 Click 'n Go to bed 睡个好觉。",
    footerCol1Title: "产品功能",
    footerCol2Title: "关于我们",
    footerCol3Title: "服务条款",
    footerAbout: "关于 Click 'n GO",
    footerContact: "咨询顾问 (WhatsApp)",
    footerPrivacy: "隐私政策",
    footerTerms: "服务条款",
    footerRights: "© 2026 Click 'n GO (to bed). 保留所有权利。"
  }
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const t = translations[lang];

  const showcaseCategories = [
    {
      name: t.cat1Name,
      desc: t.cat1Desc,
      id: "cat-booking",
      badge: "01",
      features: [
        { icon: CalendarDays, title: t.f1Title, desc: t.f1Desc, badge: t.f1Badge, image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80" },
        { icon: MessageCircleQuestion, title: t.f2Title, desc: t.f2Desc, badge: t.f2Badge, image: "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80" },
        { icon: Wallet, title: t.f3Title, desc: t.f3Desc, badge: t.f3Badge, image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80" },
        { icon: Users, title: t.f4Title, desc: t.f4Desc, badge: t.f4Badge, image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80" },
      ]
    },
    {
      name: t.cat2Name,
      desc: t.cat2Desc,
      id: "cat-marketing",
      badge: "02",
      features: [
        { icon: Magnet, title: t.f5Title, desc: t.f5Desc, badge: t.f5Badge, image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80" },
        { icon: ShoppingBag, title: t.f6Title, desc: t.f6Desc, badge: t.f6Badge, image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80" },
        { icon: BellOff, title: t.f7Title, desc: t.f7Desc, badge: t.f7Badge, image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=800&q=80" },
        { icon: RefreshCw, title: t.f8Title, desc: t.f8Desc, badge: t.f8Badge, image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80" },
      ]
    },
    {
      name: t.cat3Name,
      desc: t.cat3Desc,
      id: "cat-retention",
      badge: "03",
      features: [
        { icon: Star, title: t.f9Title, desc: t.f9Desc, badge: t.f9Badge, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" },
        { icon: Megaphone, title: t.f10Title, desc: t.f10Desc, badge: t.f10Badge, image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80" },
        { icon: Gift, title: t.f11Title, desc: t.f11Desc, badge: t.f11Badge, image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80" },
        { icon: Ticket, title: t.f12Title, desc: t.f12Desc, badge: t.f12Badge, image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80" },
      ]
    },
    {
      name: t.cat4Name,
      desc: t.cat4Desc,
      id: "cat-operations",
      badge: "04",
      features: [
        { icon: Headset, title: t.f13Title, desc: t.f13Desc, badge: t.f13Badge, image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80" },
        { icon: FileText, title: t.f14Title, desc: t.f14Desc, badge: t.f14Badge, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" },
        { icon: Languages, title: t.f15Title, desc: t.f15Desc, badge: t.f15Badge, image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" },
        { icon: MapPin, title: t.f16Title, desc: t.f16Desc, badge: t.f16Badge, image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-200">
      
      {/* 1. Navbar */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img 
                src="./click_n_go_logo.png" 
                alt="Click 'n GO (to bed)" 
                className="h-12 w-auto object-contain rounded-xl shadow-sm hover:scale-105 transition-transform" 
              />
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 leading-none">
                    Click <span className="text-[#fed100] font-black drop-shadow-sm">'nGO</span>
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-600">
                    (to bed)
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 tracking-wider uppercase mt-0.5">
                  AI Assistant
                </span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8 font-medium text-slate-600">
              <a href="#features" className="hover:text-[#25D366] transition">{t.navFeatures}</a>
              <a href="#demo" className="hover:text-[#25D366] transition">{t.navDemo}</a>
              <a href="#pricing" className="hover:text-[#25D366] transition">{t.navPricing}</a>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button 
                  onClick={() => setLangOpen(!langOpen)} 
                  className="flex items-center gap-1 text-slate-600 font-medium hover:text-[#25D366] transition px-2 py-1 rounded-md"
                >
                  <Globe className="w-5 h-5" />
                  <span className="hidden sm:inline uppercase text-sm">{lang}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
                </button>
                {langOpen && (
                  <div className="absolute right-0 mt-2 w-36 bg-white border border-slate-100 shadow-xl rounded-xl overflow-hidden flex flex-col z-50">
                    <button onClick={() => { setLang('en'); setLangOpen(false); }} className={`px-4 py-3 text-left text-sm hover:bg-slate-50 ${lang === 'en' ? 'font-bold text-[#25D366]' : 'text-slate-700'}`}>English</button>
                    <button onClick={() => { setLang('ms'); setLangOpen(false); }} className={`px-4 py-3 text-left text-sm hover:bg-slate-50 ${lang === 'ms' ? 'font-bold text-[#25D366]' : 'text-slate-700'}`}>Bahasa Melayu</button>
                    <button onClick={() => { setLang('ko'); setLangOpen(false); }} className={`px-4 py-3 text-left text-sm hover:bg-slate-50 ${lang === 'ko' ? 'font-bold text-[#25D366]' : 'text-slate-700'}`}>한국어</button>
                    <button onClick={() => { setLang('zh'); setLangOpen(false); }} className={`px-4 py-3 text-left text-sm hover:bg-slate-50 ${lang === 'zh' ? 'font-bold text-[#25D366]' : 'text-slate-700'}`}>中文</button>
                  </div>
                )}
              </div>
              <button className="hidden lg:block text-slate-600 font-medium hover:text-[#25D366] transition">
                {t.navLogin}
              </button>
              <button className="bg-[#25D366] hover:bg-emerald-500 text-white px-4 py-2 sm:px-6 sm:py-2.5 rounded-full font-bold shadow-lg shadow-emerald-200 transition-all transform hover:scale-105 text-sm sm:text-base">
                {t.navStart}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-sm mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366]"></span>
            </span>
            {t.heroBadge}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-slate-900 break-keep">
            {t.heroTitle1} <br className="hidden lg:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25D366] to-teal-400">{t.heroTitle2}</span>
          </h1>
          <p className="text-lg lg:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed break-keep">
            {t.heroSub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-[#25D366] hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-emerald-200 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1">
              {t.heroBtnDemo} <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white hover:bg-slate-50 text-slate-800 px-8 py-4 rounded-full font-bold text-lg border-2 border-slate-200 flex items-center justify-center transition-all">
              {t.heroBtnPrice}
            </button>
          </div>
        </div>
        
        {/* WhatsApp Mockup */}
        <div className="flex-1 w-full max-w-sm lg:max-w-md relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200 to-teal-100 rounded-[3rem] transform rotate-3 scale-105 opacity-50 blur-lg"></div>
          <div className="relative bg-[#E5DDD5] rounded-[2.5rem] border-[12px] border-slate-900 shadow-2xl h-[550px] overflow-hidden flex flex-col">
            <div className="bg-[#075E54] text-white p-5 flex items-center gap-3 shadow-md z-10">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">{t.mockupTitle}</h3>
                <p className="text-xs text-white/80">{t.mockupStatus}</p>
              </div>
            </div>
            <div className="flex-1 p-5 flex flex-col justify-end gap-4 pb-8 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
              <div className="self-end bg-[#DCF8C6] px-4 py-2 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] text-sm text-slate-800 break-words">
                {t.mockupMsg1}
              </div>
              <div className="self-start bg-white px-4 py-2 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-sm text-slate-800 whitespace-pre-wrap break-words">
                {t.mockupMsg2}
              </div>
              <div className="self-end bg-[#DCF8C6] px-4 py-2 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] text-sm text-slate-800 break-words">
                {t.mockupMsg3}
              </div>
              <div className="self-start bg-white px-4 py-2 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-sm text-slate-800 break-words">
                {t.mockupMsg4}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Before & After Section */}
      <section className="py-20 bg-white" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 break-keep">{t.compTitle}</h2>
            <p className="text-slate-600 break-keep">{t.compSub}</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-red-50 rounded-3xl p-8 lg:p-10 border border-red-100">
              <div className="flex items-center gap-3 mb-8">
                <XCircle className="w-10 h-10 text-red-500" />
                <h3 className="text-2xl font-bold text-red-900">{t.compNoAI}</h3>
              </div>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-red-100 p-2 rounded-lg mt-1 shrink-0"><MessageSquare className="w-5 h-5 text-red-600"/></div>
                  <div>
                    <p className="font-bold text-red-900">{t.compNoAIF1}</p>
                    <p className="text-red-700/80 text-sm">{t.compNoAIF1Sub}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-red-100 p-2 rounded-lg mt-1 shrink-0"><Clock className="w-5 h-5 text-red-600"/></div>
                  <div>
                    <p className="font-bold text-red-900">{t.compNoAIF2}</p>
                    <p className="text-red-700/80 text-sm">{t.compNoAIF2Sub}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-red-100 p-2 rounded-lg mt-1 shrink-0"><Calendar className="w-5 h-5 text-red-600"/></div>
                  <div>
                    <p className="font-bold text-red-900">{t.compNoAIF3}</p>
                    <p className="text-red-700/80 text-sm">{t.compNoAIF3Sub}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-emerald-50 rounded-3xl p-8 lg:p-10 border border-emerald-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200 rounded-bl-full opacity-20"></div>
              <div className="flex items-center gap-3 mb-8 relative z-10">
                <CheckCircle2 className="w-10 h-10 text-[#25D366]" />
                <h3 className="text-2xl font-bold text-emerald-900">{t.compWithAI}</h3>
              </div>
              <ul className="space-y-6 relative z-10">
                <li className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-2 rounded-lg mt-1 shrink-0"><MessageSquare className="w-5 h-5 text-[#25D366]"/></div>
                  <div>
                    <p className="font-bold text-emerald-900">{t.compWithAIF1}</p>
                    <p className="text-emerald-700/80 text-sm">{t.compWithAIF1Sub}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-2 rounded-lg mt-1 shrink-0"><Calendar className="w-5 h-5 text-[#25D366]"/></div>
                  <div>
                    <p className="font-bold text-emerald-900">{t.compWithAIF2}</p>
                    <p className="text-emerald-700/80 text-sm">{t.compWithAIF2Sub}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-2 rounded-lg mt-1 shrink-0"><ShieldCheck className="w-5 h-5 text-[#25D366]"/></div>
                  <div>
                    <p className="font-bold text-emerald-900">{t.compWithAIF3}</p>
                    <p className="text-emerald-700/80 text-sm">{t.compWithAIF3Sub}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Benefits */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                <MessageSquare className="w-7 h-7 text-[#25D366]" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.feat1Title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{t.feat1Sub}</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                <Settings className="w-7 h-7 text-[#25D366]" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.feat2Title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{t.feat2Sub}</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-[#25D366]" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.feat3Title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{t.feat3Sub}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Comprehensive Features Showcase */}
      <section className="py-24 bg-white" id="all-features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs mb-4 border border-emerald-200/60 shadow-sm">
              <Zap className="w-3.5 h-3.5 text-[#25D366]" /> 16 Powerful WhatsApp AI Automations
            </div>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight break-keep">{t.showcaseTitle}</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed break-keep">{t.showcaseSub}</p>

            {/* Quick Category Jump Navigation (Smooth Anchor Pills) */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-8">
              {showcaseCategories.map((cat, idx) => (
                <a
                  key={idx}
                  href={`#${cat.id}`}
                  className="px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm bg-slate-100 text-slate-700 hover:bg-emerald-500 hover:text-white border border-slate-200/70 hover:border-emerald-500 transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow-md"
                >
                  <span className="w-5 h-5 rounded-full bg-white text-slate-700 flex items-center justify-center text-[10px] font-extrabold shadow-inner">
                    {idx + 1}
                  </span>
                  {cat.name}
                </a>
              ))}
            </div>
          </div>

          {/* All 4 Categories Fully Displayed */}
          <div className="space-y-24">
            {showcaseCategories.map((cat, catIdx) => (
              <div key={catIdx} id={cat.id} className="scroll-mt-28">
                {/* Category Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-5 border-b border-slate-200/80 gap-4">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xs font-black tracking-widest uppercase text-[#25D366] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 shadow-sm">
                        Category {cat.badge}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight break-keep">
                      {cat.name}
                    </h3>
                  </div>
                  <p className="text-slate-600 text-sm sm:text-base max-w-xl md:text-right leading-relaxed break-keep">
                    {cat.desc}
                  </p>
                </div>

                {/* 4 Feature Cards Grid with Individual Images */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {cat.features.map((feat, featIdx) => {
                    const Icon = feat.icon;
                    return (
                      <div 
                        key={featIdx} 
                        className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
                      >
                        {/* Feature Image with Badges */}
                        <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                          <img 
                            src={feat.image} 
                            alt={feat.title} 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent"></div>
                          
                          {/* Floating Icon */}
                          <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md shadow-md flex items-center justify-center text-[#25D366] border border-white/60 group-hover:bg-[#25D366] group-hover:text-white transition-colors duration-300">
                            <Icon className="w-5 h-5" />
                          </div>

                          {/* Quick Highlight Badge */}
                          <div className="absolute bottom-3 left-3.5 right-3.5">
                            <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-emerald-300 border border-emerald-500/30 shadow-sm">
                              {feat.badge}
                            </span>
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                          <div>
                            <h4 className="font-bold text-slate-900 mb-2 text-base sm:text-lg group-hover:text-emerald-700 transition-colors break-keep">
                              {feat.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed break-keep">
                              {feat.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Live Demo Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden" id="demo">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
           <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[150%] bg-[#25D366] blur-[150px] rounded-full"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 break-keep">{t.demoTitle}</h2>
          <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto break-keep">{t.demoSub}</p>
          <div className="bg-white p-8 rounded-3xl inline-block shadow-2xl">
            <div className="w-48 h-48 bg-slate-100 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 mb-4 mx-auto relative overflow-hidden">
               <QrCode className="w-20 h-20 text-slate-400 opacity-50" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="bg-[#25D366] text-white text-xs font-bold px-3 py-1 rounded-full">{t.demoScanBadge}</span>
               </div>
            </div>
            <p className="text-slate-800 font-bold flex justify-center items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#25D366]" /> {t.demoScan}
            </p>
          </div>
        </div>
      </section>

      {/* 7. Pricing Section (UPDATED WITH 21st.dev SHADCN COMPONENT) */}
      <section className="py-16 bg-slate-50 relative overflow-hidden" id="pricing">
        <Pricing
          title={t.priceTitle}
          description={t.priceSub}
          currencyPrefix="RM "
          currencyCode="MYR"
          annualBillingText={t.annualBilling}
          saveText={t.save20}
          billedMonthlyText={t.billedMonthly}
          billedAnnuallyText={t.billedAnnually}
          popularBadgeText={t.popularBadge}
          plans={[
            {
              name: t.priceBasic,
              price: "99",
              yearlyPrice: "79",
              period: t.perMonth,
              features: [
                t.pBasic1,
                t.pBasic2,
                t.pBasic3,
                t.pBasic4,
              ],
              description: t.priceBasicSub,
              buttonText: lang === 'ko' ? `${t.priceBasic} 플랜 선택` : `${t.planSelect} ${t.priceBasic}`,
              href: "#demo",
              isPopular: false,
            },
            {
              name: t.pricePro,
              price: "249",
              yearlyPrice: "199",
              period: t.perMonth,
              includesHeader: t.pProInc,
              features: [
                t.pPro1,
                t.pPro2,
                t.pPro3,
                t.pPro4,
                t.pPro5,
              ],
              description: t.priceProSub,
              buttonText: lang === 'ko' ? `${t.pricePro} 플랜 선택` : `${t.planSelect} ${t.pricePro}`,
              href: "#demo",
              isPopular: true,
            },
            {
              name: t.pricePrem,
              price: "499",
              yearlyPrice: "399",
              period: t.perMonth,
              includesHeader: t.pPremInc,
              features: [
                t.pPrem1,
                t.pPrem2,
                t.pPrem3,
                t.pPrem4,
                t.pPrem5,
              ],
              description: t.pricePremSub,
              buttonText: lang === 'ko' ? `${t.pricePrem} 플랜 선택` : `${t.planSelect} ${t.pricePrem}`,
              href: "#demo",
              isPopular: false,
            },
          ]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          {/* Website Add-on Box */}
          <div className="mt-4 max-w-4xl mx-auto bg-white rounded-3xl p-1 relative overflow-hidden shadow-sm border border-slate-200">
            <div className="bg-white rounded-[1.4rem] p-8 lg:p-10 flex flex-col md:flex-row items-center gap-8 relative z-10">
              <div className="w-full md:w-60 h-44 rounded-2xl overflow-hidden shadow-md border border-slate-200 shrink-0 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80" 
                  alt="Professional Website Mockup" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-xs font-bold text-slate-800 shadow">
                  <Globe className="w-3.5 h-3.5 text-blue-600" />
                  <span>Google SEO Optimized</span>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-slate-900 mb-2 flex flex-col md:flex-row justify-center md:justify-start items-center gap-3">
                  {t.webTitle}
                  <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-md uppercase tracking-wide shrink-0">{t.webRec}</span>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 break-keep">
                  {t.webSub}
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-medium">
                   <div className="flex items-center gap-2 text-slate-700"><CheckCircle2 className="w-4 h-4 text-blue-500"/> {t.webF1}</div>
                   <div className="flex items-center gap-2 text-slate-700"><CheckCircle2 className="w-4 h-4 text-blue-500"/> {t.webF2}</div>
                   <div className="flex items-center gap-2 text-slate-700"><CheckCircle2 className="w-4 h-4 text-blue-500"/> {t.webF3}</div>
                </div>
              </div>
              <div className="shrink-0 text-center bg-slate-50 p-6 rounded-2xl border border-slate-100 w-full md:w-auto">
                <div className="text-slate-500 text-sm mb-1 font-medium">{t.webAddText}</div>
                <div className="text-3xl font-extrabold text-slate-900 mb-4">+RM 100<span className="text-lg font-normal text-slate-500"> / {t.perMonth}</span></div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-bold transition shadow-md shadow-blue-500/20">
                  {t.webBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6 break-keep">{t.footerTitle}</h2>
          <p className="mb-8 break-keep">{t.footerSub}</p>
          <button className="bg-[#25D366] hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg mb-16 transition-transform transform hover:scale-105 shadow-lg shadow-[#25D366]/20 inline-flex items-center gap-2">
            <MessageSquare className="w-5 h-5"/> {t.footerBtn}
          </button>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-left border-t border-slate-800 pt-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="./click_n_go_logo.png" 
                  alt="Click 'n GO (to bed)" 
                  className="h-10 w-auto object-contain rounded-xl shadow" 
                />
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="text-white font-black text-lg leading-tight">
                      Click <span className="text-[#fed100] font-black">'nGO</span>
                    </span>
                    <span className="text-slate-300 font-bold text-xs">(to bed)</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">AI Assistant</span>
                </div>
              </div>
              <p>{t.footerDesc}</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">{t.footerCol1Title}</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="hover:text-[#25D366]">{t.navFeatures}</a></li>
                <li><a href="#pricing" className="hover:text-[#25D366]">{t.navPricing}</a></li>
                <li><a href="#pricing" className="hover:text-[#25D366]">{t.webTitle}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">{t.footerCol2Title}</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-[#25D366]">{t.footerAbout}</a></li>
                <li><a href="#" className="hover:text-[#25D366]">{t.footerContact}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">{t.footerCol3Title}</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-[#25D366]">{t.footerPrivacy}</a></li>
                <li><a href="#" className="hover:text-[#25D366]">{t.footerTerms}</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
             <p>{t.footerRights}</p>
             <div className="flex gap-4 mt-4 md:mt-0">
               <CreditCard className="w-6 h-6 opacity-50" />
               <span className="opacity-50 text-xs flex items-center font-bold">DuitNow</span>
               <span className="opacity-50 text-xs flex items-center font-bold">FPX</span>
               <span className="opacity-50 text-xs flex items-center font-bold">Stripe</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}