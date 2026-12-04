import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Scissors,
  HeartHandshake,
  Stethoscope,
  CreditCard,
  RotateCcw,
  UserCheck,
  TrendingUp,
} from 'lucide-react';

type IndustryKey = 'salon' | 'spa' | 'clinic';

interface ChatMsg {
  id: string;
  sender: 'customer' | 'ai';
  text: string;
  time: string;
  badge?: string;
}

interface BookingItem {
  id: string;
  customer: string;
  service: string;
  staff: string;
  time: string;
  priceRM: number;
  status: 'Confirmed' | 'Deposit Paid' | 'NEW · AI Booked';
  isNew?: boolean;
}

interface IndustryPreset {
  key: IndustryKey;
  labelEn: string;
  labelKo: string;
  shopName: string;
  location: string;
  staffList: string[];
  services: { name: string; duration: string; priceRM: number }[];
  greetingEn: string;
  greetingKo: string;
  quickPromptsEn: { label: string; text: string }[];
  quickPromptsKo: { label: string; text: string }[];
  initialBookings: BookingItem[];
}

const INDUSTRIES: Record<IndustryKey, IndustryPreset> = {
  salon: {
    key: 'salon',
    labelEn: 'Hair Salon',
    labelKo: '미용실',
    shopName: 'Lumi Hair Studio · KL',
    location: 'Mont Kiara, Kuala Lumpur',
    staffList: ['Jenny (Director)', 'Kevin (Colorist)'],
    services: [
      { name: "Women's Haircut & Blowdry", duration: '60m', priceRM: 85 },
      { name: 'Korean C-Curl Perm', duration: '180m', priceRM: 320 },
      { name: 'Full Hair Coloring', duration: '120m', priceRM: 220 },
      { name: 'Scalp Spa Treatment', duration: '60m', priceRM: 150 },
    ],
    greetingEn:
      "Hi! 👋 Welcome to Lumi Hair Studio.\nI'm your 24/7 AI Assistant. Ask me about haircut/perm prices, check Jenny or Kevin's schedule, or book an appointment right here!",
    greetingKo:
      '안녕하세요! 👋 루미 헤어 스튜디오 24시간 AI 매니저입니다.\n커트·펌·염색 가격 문의나 제니/케빈 쌤 예약 가능 시간을 물어보시면 1초 만에 잡아드릴게요!',
    quickPromptsEn: [
      { label: '💰 Perm price?', text: 'How much is Korean Perm and how long does it take?' },
      { label: '📅 Book Jenny 3 PM', text: 'Book Korean Perm with Jenny tomorrow at 3 PM. Name is Sarah.' },
      { label: '💳 Pay Deposit', text: 'Here is my RM 30 DuitNow deposit receipt!' },
      { label: '🚨 Complex Q (Staff Alert)', text: 'I bleached my hair 3 times, is digital perm safe?' },
    ],
    quickPromptsKo: [
      { label: '💰 펌 가격 문의', text: '한국식 펌 가격 얼마고 시간 얼마나 걸려요?' },
      { label: '📅 제니 쌤 3시 예약', text: '내일 오후 3시에 제니 쌤한테 펌 예약해 주세요. 이름은 김지민입니다.' },
      { label: '💳 예약금 입금 확인', text: '예약금 RM 30 DuitNow로 입금 완료했습니다!' },
      { label: '🚨 전문 질문 (사장님 토스)', text: '탈색 3번 했는데 열펌해도 머리 안 녹을까요?' },
    ],
    initialBookings: [
      {
        id: 'b1',
        customer: 'Aina Rahman',
        service: "Women's Haircut & Blowdry",
        staff: 'Jenny',
        time: '11:00 AM',
        priceRM: 85,
        status: 'Confirmed',
      },
      {
        id: 'b2',
        customer: 'Jason Tan',
        service: 'Full Hair Coloring',
        staff: 'Kevin',
        time: '1:00 PM',
        priceRM: 220,
        status: 'Deposit Paid',
      },
    ],
  },
  spa: {
    key: 'spa',
    labelEn: 'Spa & Massage',
    labelKo: '마사지 · 스파',
    shopName: 'Serene Thai Spa · PJ',
    location: 'Damansara Uptown, PJ',
    staffList: ['Nadia (Senior)', 'Ploy (Aroma)'],
    services: [
      { name: 'Aromatherapy Oil Massage', duration: '90m', priceRM: 180 },
      { name: 'Traditional Thai Massage', duration: '60m', priceRM: 120 },
      { name: 'Couple Relaxation Package', duration: '120m', priceRM: 380 },
    ],
    greetingEn:
      "Sawadee! 🌿 Welcome to Serene Thai Spa.\nAsk about our massage packages, couple rooms, or book your relaxing session in seconds!",
    greetingKo:
      '안녕하세요! 🌿 세린 타이 스파 24시간 AI 매니저입니다.\n아로마 마사지, 커플룸 가격 문의나 원하시는 시간 예약을 바로 도와드릴게요!',
    quickPromptsEn: [
      { label: '💰 Couple package?', text: 'How much is the Couple Relaxation Package?' },
      { label: '📅 Book Aroma 4 PM', text: 'Book Aromatherapy Oil Massage with Nadia at 4 PM. Name is Chloe.' },
      { label: '💳 Pay Deposit', text: 'Sent RM 30 DuitNow deposit!' },
      { label: '🚨 Medical Q (Staff Alert)', text: 'I am 5 months pregnant, which massage is safe?' },
    ],
    quickPromptsKo: [
      { label: '💰 커플 패키지 가격', text: '커플 마사지 패키지 가격 얼마예요?' },
      { label: '📅 오후 4시 예약', text: '내일 오후 4시 나디아 쌤 아로마 마사지 예약해 주세요. 이름은 박서연입니다.' },
      { label: '💳 예약금 입금', text: '예약금 RM 30 입금 완료했어요!' },
      { label: '🚨 특수 질문 (사장님 토스)', text: '임신 5개월인데 받아도 안전한 마사지가 있나요?' },
    ],
    initialBookings: [
      {
        id: 's1',
        customer: 'Michelle Lim',
        service: 'Couple Relaxation Package',
        staff: 'Nadia & Ploy',
        time: '12:00 PM',
        priceRM: 380,
        status: 'Deposit Paid',
      },
    ],
  },
  clinic: {
    key: 'clinic',
    labelEn: 'Dental & Clinic',
    labelKo: '치과 · 피부과',
    shopName: 'BrightSmile Dental · KLCC',
    location: 'KLCC, Kuala Lumpur',
    staffList: ['Dr. Amanda', 'Dr. Daniel'],
    services: [
      { name: 'Scaling & Polishing', duration: '45m', priceRM: 160 },
      { name: 'Laser Teeth Whitening', duration: '90m', priceRM: 680 },
      { name: 'Invisalign Consultation', duration: '30m', priceRM: 100 },
    ],
    greetingEn:
      "Hello! 🦷 Welcome to BrightSmile Dental Clinic.\nCheck scaling/whitening fees, verify Dr. Amanda's slots, or book your dental visit right inside WhatsApp!",
    greetingKo:
      '안녕하세요! 🦷 브라이트스마일 치과 24시간 AI 데스크입니다.\n스케일링·미백 비용 안내와 원장님 진료 예약을 1초 만에 도와드립니다!',
    quickPromptsEn: [
      { label: '💰 Whitening fee?', text: 'How much is Laser Teeth Whitening?' },
      { label: '📅 Book Scaling 2 PM', text: 'Book Scaling with Dr. Amanda tomorrow at 2 PM. Name is David.' },
      { label: '💳 Pay Deposit', text: 'Paid RM 50 booking deposit via DuitNow!' },
      { label: '🚨 Pain Emergency', text: 'My wisdom tooth is swollen and bleeding right now!' },
    ],
    quickPromptsKo: [
      { label: '💰 미백 가격 문의', text: '레이저 치아 미백 비용 얼마예요?' },
      { label: '📅 오후 2시 스케일링', text: '내일 오후 2시 아만다 원장님 스케일링 예약해 주세요. 이름은 이민수입니다.' },
      { label: '💳 예약금 결제', text: '예약금 입금 완료했습니다!' },
      { label: '🚨 응급 질문 (원장님 토스)', text: '사랑니가 갑자기 너무 붓고 피가 나는데 지금 가도 되나요?' },
    ],
    initialBookings: [
      {
        id: 'c1',
        customer: 'Farah Aziz',
        service: 'Laser Teeth Whitening',
        staff: 'Dr. Amanda',
        time: '10:30 AM',
        priceRM: 680,
        status: 'Deposit Paid',
      },
    ],
  },
};

function getNowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function LiveDemoSection({ lang }: { lang: string }) {
  const isKo = lang === 'ko';

  const getInitialIndustry = (): IndustryKey => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const demo = params.get('demo');
      if (demo === 'salon' || demo === 'spa' || demo === 'clinic') return demo;
    }
    return 'salon';
  };

  const [industry, setIndustry] = useState<IndustryKey>(getInitialIndustry);
  const preset = INDUSTRIES[industry];

  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: isKo ? preset.greetingKo : preset.greetingEn,
      time: getNowTime(),
    },
  ]);
  const [bookings, setBookings] = useState<BookingItem[]>(preset.initialBookings);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const p = INDUSTRIES[industry];
    setMessages([
      {
        id: `init-${industry}-${lang}`,
        sender: 'ai',
        text: isKo ? p.greetingKo : p.greetingEn,
        time: getNowTime(),
      },
    ]);
    setBookings(p.initialBookings);
    setAlerts([]);
  }, [industry, isKo]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isTyping]);

  const DEMO_AI_ENDPOINT = 'https://clickngo-demo-ai.docdaelove.workers.dev';

  const handleSend = async (customText?: string) => {
    const text = (customText ?? inputText).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      sender: 'customer',
      text,
      time: getNowTime(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!customText) setInputText('');
    setIsTyping(true);

    // 1. Try real Gemini 2.5 Flash AI via Cloudflare Worker first
    try {
      const res = await fetch(DEMO_AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          industry,
          message: text,
          history: messages.slice(-8),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          let badge: string | undefined = isKo ? '🤖 실시간 Gemini AI 응답' : '🤖 Live Gemini AI';
          if (data.booking) {
            const b = data.booking;
            setBookings((prev) => [
              {
                id: `ai-${Date.now()}`,
                customer: b.customer || (isKo ? '신규 고객님' : 'Guest'),
                service: b.service || preset.services[0].name,
                staff: b.staff || preset.staffList[0].split(' ')[0],
                time: b.time || '3:00 PM',
                priceRM: Number(b.priceRM) || preset.services[0].priceRM,
                status: 'NEW · AI Booked',
                isNew: true,
              },
              ...prev,
            ]);
            badge = isKo ? '📅 실시간 캘린더 자동 등록' : '📅 Synced to Live Calendar';
          }
          if (data.depositVerified) {
            setBookings((prev) =>
              prev.map((b, idx) => (idx === 0 ? { ...b, status: 'Deposit Paid' } : b))
            );
            badge = isKo ? '💳 예약금 AI 자동 확인' : '💳 AI Deposit Verified';
          }
          if (data.handoffReason) {
            setAlerts((prev) => [
              `${isKo ? '전문 상담 토스' : 'Human Handoff'}: "${data.handoffReason}"`,
              ...prev,
            ]);
            badge = isKo ? '🚨 사장님 알림 전송됨' : '🚨 Staff Alert Sent';
          }
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              sender: 'ai',
              text: data.reply,
              time: getNowTime(),
              badge,
            },
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch {
      // Fallback safely below if Worker is temporarily unreachable
    }

    // 2. Safe local fallback (NEVER misclassifies unrelated questions as bookings!)
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = '';
      let badge: string | undefined;

      if (
        lower.includes('bleach') ||
        lower.includes('탈색') ||
        lower.includes('pregnant') ||
        lower.includes('임신') ||
        lower.includes('bleed') ||
        lower.includes('피가') ||
        lower.includes('swollen') ||
        lower.includes('refund') ||
        lower.includes('환불')
      ) {
        reply = isKo
          ? '안전한 확인을 위해 담당 전문 매니저님께 방금 내용을 바로 전달해 드렸습니다! 👩‍⚕️\n잠시만 기다려 주시면 담당자가 5분 이내로 직접 답변드릴게요.'
          : 'For your safety, I have immediately alerted our senior specialist to review this! 👩‍⚕️\nA human staff member will reply directly to you within 5 minutes.';
        badge = isKo ? '🚨 사장님 알림 전송됨' : '🚨 Staff Alert Sent';
        setAlerts((prev) => [
          `${isKo ? '전문 상담 토스' : 'Human Handoff'}: "${text.slice(0, 38)}..."`,
          ...prev,
        ]);
      } else if (
        lower.includes('deposit') ||
        lower.includes('duitnow') ||
        lower.includes('paid') ||
        lower.includes('입금') ||
        lower.includes('결제') ||
        lower.includes('예약금')
      ) {
        reply = isKo
          ? '✅ AI 영수증 확인 완료! 예약금 입금이 정상 확인되었습니다.\n예약이 최종 확정되었으며, 방문 하루 전 왓츠앱으로 자동 리마인더를 보내드릴게요! 😊'
          : '✅ Deposit Verified by AI! Your DuitNow payment is confirmed.\nYour slot is officially locked in — we will send you an auto-reminder 24 hours before your visit! 😊';
        badge = isKo ? '💳 예약금 AI 자동 확인' : '💳 AI Deposit Verified';
        setBookings((prev) =>
          prev.map((b, idx) => (idx === 0 ? { ...b, status: 'Deposit Paid' } : b))
        );
      } else if (
        lower.includes('선생') ||
        lower.includes('몇 분') ||
        lower.includes('몇명') ||
        lower.includes('디자이너') ||
        lower.includes('스태프') ||
        lower.includes('원장') ||
        lower.includes('staff') ||
        lower.includes('stylist') ||
        lower.includes('doctor') ||
        lower.includes('therapist')
      ) {
        reply = isKo
          ? `저희 ${preset.shopName}에는 총 ${preset.staffList.length}분의 전문 담당자님이 계십니다! 😊\n• ${preset.staffList.join('\n• ')}\n\n원하시는 담당자님과 시간을 말씀해 주시면 바로 예약해 드릴게요!`
          : `We currently have ${preset.staffList.length} specialists at ${preset.shopName}! 😊\n• ${preset.staffList.join('\n• ')}\n\nLet me know who you'd like to book with!`;
        badge = isKo ? '👥 담당자 안내' : '👥 Staff Info';
      } else if (
        lower.includes('book') ||
        lower.includes('예약') ||
        /\d{1,2}\s?(?:am|pm|시)/i.test(text)
      ) {
        const chosenService =
          preset.services.find(
            (s) =>
              lower.includes(s.name.toLowerCase().split(' ')[0]) ||
              (lower.includes('펌') && s.name.toLowerCase().includes('perm')) ||
              (lower.includes('아로마') && s.name.toLowerCase().includes('aroma')) ||
              (lower.includes('스케일링') && s.name.toLowerCase().includes('scaling'))
          ) || preset.services[1] || preset.services[0];

        const staffName = preset.staffList[0].split(' ')[0];
        const timeMatch = text.match(/(\d{1,2}\s?(?:AM|PM|am|pm|시))/);
        const slotTime = timeMatch ? timeMatch[1].replace('시', ':00 PM') : '3:00 PM';
        const nameMatch = text.match(/(?:name is|이름은)\s*([A-Za-z가-힣]+)/i);
        const customerName = nameMatch ? nameMatch[1] : isKo ? '신규 고객님' : 'Walk-in Guest';

        const newBooking: BookingItem = {
          id: `new-${Date.now()}`,
          customer: customerName,
          service: chosenService.name,
          staff: staffName,
          time: slotTime,
          priceRM: chosenService.priceRM,
          status: 'NEW · AI Booked',
          isNew: true,
        };
        setBookings((prev) => [newBooking, ...prev]);

        reply = isKo
          ? `네, ${customerName}님! 🎉\n내일 ${slotTime} ${staffName} 담당 [${chosenService.name} / ${chosenService.duration}] 예약이 실시간 달력에 자동 등록되었습니다!\n\n예약 확정을 위해 예약금 RM 30(DuitNow QR) 입금 후 영수증을 보내주세요. (오른쪽 실시간 예약판을 확인해 보세요 👉)`
          : `Awesome, ${customerName}! 🎉\nYour ${chosenService.name} (${chosenService.duration}, RM ${chosenService.priceRM}) with ${staffName} at ${slotTime} is now synced to our live calendar!\n\nTo lock in your slot, please send the RM 30 DuitNow deposit receipt here. (Check the Live Dashboard on the right 👉)`;
        badge = isKo ? '📅 실시간 캘린더 자동 등록' : '📅 Synced to Live Calendar';
      } else {
        const menuLines = preset.services
          .map((s) => `• ${s.name} (${s.duration}) — RM ${s.priceRM}`)
          .join('\n');
        reply = isKo
          ? `저희 ${preset.shopName} 주요 서비스와 가격표입니다! ✨\n\n${menuLines}\n\n📍 위치: ${preset.location}\n원하시는 서비스와 시간을 말씀해 주시면 1초 만에 빈 자리를 확인해 드릴게요!`
          : `Here are our popular services at ${preset.shopName}! ✨\n\n${menuLines}\n\n📍 Location: ${preset.location}\nJust tell me your preferred service & time, and I'll book it for you instantly!`;
        badge = isKo ? '⚡ 1초 자동 응대' : '⚡ Instant 1s FAQ';
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'ai',
          text: reply,
          time: getNowTime(),
          badge,
        },
      ]);
      setIsTyping(false);
    }, 550);
  };

  const totalRevenue = bookings.reduce((sum, b) => sum + b.priceRM, 0);

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden" id="demo">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[150%] bg-[#25D366] blur-[150px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold text-xs mb-4 border border-emerald-400/30">
            <Sparkles className="w-3.5 h-3.5 text-[#25D366]" />
            {isKo ? '직접 눌러서 체험해 보세요 · 실시간 AI 시뮬레이터' : 'Try It Live · Interactive Multi-Industry Simulator'}
          </div>
          <h2 className="text-3xl lg:text-5xl font-extrabold mb-4 tracking-tight break-keep">
            {isKo ? '손님이 왓츠앱으로 말 걸면, 1초 만에 예약이 꽂힙니다' : 'Watch AI Turn WhatsApp Chats into Live Bookings'}
          </h2>
          <p className="text-slate-300 text-base lg:text-lg max-w-2xl mx-auto break-keep">
            {isKo
              ? '아래에서 업종을 고르고 왼쪽 왓츠앱 버튼만 눌러보세요. 오른쪽 사장님 예약 현황판과 예상 매출이 실시간으로 바뀌는 걸 직접 보실 수 있습니다.'
              : 'Pick your industry below and click any quick prompt on the left. Watch the owner dashboard and revenue update in real time on the right.'}
          </p>

          {/* Industry Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {(['salon', 'spa', 'clinic'] as IndustryKey[]).map((key) => {
              const item = INDUSTRIES[key];
              const active = industry === key;
              const Icon = key === 'salon' ? Scissors : key === 'spa' ? HeartHandshake : Stethoscope;
              return (
                <button
                  key={key}
                  onClick={() => setIndustry(key)}
                  className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all flex items-center gap-2 border ${
                    active
                      ? 'bg-[#25D366] text-slate-950 border-[#25D366] shadow-lg shadow-[#25D366]/30 scale-105'
                      : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-emerald-400/50 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {isKo ? item.labelKo : item.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Demo Workspace: Left WhatsApp Chat | Right Live Owner Dashboard */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: WhatsApp Simulator (7 cols) */}
          <div className="lg:col-span-7 bg-[#0b141a] rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col min-h-[540px]">
            {/* WhatsApp Top Bar */}
            <div className="bg-[#202c33] px-5 py-3.5 flex items-center justify-between border-b border-slate-700/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366] text-slate-950 font-black flex items-center justify-center text-sm">
                  AI
                </div>
                <div className="text-left">
                  <div className="font-bold text-white text-sm flex items-center gap-1.5">
                    {preset.shopName}
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                  </div>
                  <div className="text-xs text-emerald-400">
                    {isTyping ? (isKo ? 'AI가 답장 입력 중...' : 'AI is typing...') : 'Online 24/7 · Official WhatsApp AI'}
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setMessages([
                    {
                      id: `reset-${Date.now()}`,
                      sender: 'ai',
                      text: isKo ? preset.greetingKo : preset.greetingEn,
                      time: getNowTime(),
                    },
                  ]);
                  setBookings(preset.initialBookings);
                  setAlerts([]);
                }}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700"
                title="Reset Demo"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isKo ? '초기화' : 'Reset'}
              </button>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 p-5 space-y-3.5 overflow-y-auto max-h-[340px] bg-[radial-gradient(#1f2c34_1px,transparent_1px)] [background-size:18px_18px]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'customer' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line shadow ${
                      m.sender === 'customer'
                        ? 'bg-[#005c4b] text-white rounded-tr-sm'
                        : 'bg-[#202c33] text-slate-100 rounded-tl-sm border border-slate-700/60'
                    }`}
                  >
                    {m.badge && (
                      <div className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-1.5">
                        {m.badge}
                      </div>
                    )}
                    <div>{m.text}</div>
                    <div className="text-[10px] text-slate-400 text-right mt-1">{m.time}</div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-[#202c33] text-emerald-300 text-xs px-4 py-2.5 rounded-2xl border border-slate-700/60 animate-pulse">
                    {isKo ? 'AI가 달력을 확인하고 있습니다...' : 'AI is checking live calendar...'}
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-4 py-2.5 bg-[#111b21] border-t border-slate-800 flex flex-wrap gap-2">
              {(isKo ? preset.quickPromptsKo : preset.quickPromptsEn).map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q.text)}
                  disabled={isTyping}
                  className="text-xs px-3 py-1.5 rounded-full bg-slate-800 hover:bg-emerald-600/30 text-emerald-200 border border-emerald-500/30 transition cursor-pointer disabled:opacity-50"
                >
                  {q.label}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-[#202c33] flex items-center gap-2 border-t border-slate-700/60"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  isKo
                    ? '직접 입력해 보세요! (예: 내일 3시 제니 쌤 예약해줘)'
                    : 'Type a message (e.g., Book tomorrow 3 PM)...'
                }
                className="flex-1 bg-[#2a3942] text-white placeholder-slate-400 text-sm rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              />
              <button
                type="submit"
                disabled={isTyping || !inputText.trim()}
                className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-emerald-400 text-slate-950 flex items-center justify-center transition disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* RIGHT: Live Owner Dashboard (5 cols) */}
          <div className="lg:col-span-5 bg-slate-800/70 backdrop-blur-md rounded-3xl border border-slate-700/80 p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#25D366]" />
                  <h3 className="font-bold text-lg text-white">
                    {isKo ? '사장님 실시간 예약 현황판' : 'Live Owner Dashboard'}
                  </h3>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping"></span>
                  LIVE SYNC
                </span>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-700/70">
                  <div className="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                    {isKo ? '오늘 확정 예약' : "Today's Bookings"}
                  </div>
                  <div className="text-2xl font-extrabold text-white">{bookings.length}</div>
                </div>
                <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-700/70">
                  <div className="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    {isKo ? '예상 매출' : 'Est. Revenue'}
                  </div>
                  <div className="text-2xl font-extrabold text-[#25D366]">RM {totalRevenue}</div>
                </div>
              </div>

              {/* Staff Handoff Alerts */}
              {alerts.length > 0 && (
                <div className="mb-4 bg-amber-500/15 border border-amber-400/40 rounded-2xl p-3.5 text-left">
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5 mb-1">
                    <AlertTriangle className="w-4 h-4" />
                    {isKo ? '사장님 직접 확인 알림 (Human Handoff)' : 'Urgent Staff Alert (Human Handoff)'}
                  </div>
                  <p className="text-xs text-amber-100">{alerts[0]}</p>
                </div>
              )}

              {/* Live Bookings List */}
              <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className={`rounded-2xl p-3.5 border text-left transition-all ${
                      b.isNew
                        ? 'bg-emerald-500/15 border-[#25D366] shadow-md shadow-[#25D366]/10'
                        : 'bg-slate-900/60 border-slate-700/70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-white">{b.customer}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          b.status === 'Deposit Paid'
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
                            : b.isNew
                            ? 'bg-[#25D366] text-slate-950'
                            : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-300">{b.service}</div>
                    <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-emerald-400" /> {b.time} · {b.staff}
                      </span>
                      <span className="font-bold text-emerald-300 flex items-center gap-1">
                        <CreditCard className="w-3 h-3" /> RM {b.priceRM}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-700/70 text-xs text-slate-400 flex items-center justify-between">
              <span>{isKo ? '✨ 15일 무료 체험 가능 · 설치비 0원' : '✨ 15-Day Free Trial · Zero Setup Stress'}</span>
              <a href="#pricing" className="text-[#25D366] font-bold hover:underline">
                {isKo ? '요금제 보기 →' : 'See Pricing →'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
