import React, { useState } from 'react';
import {
  FileSpreadsheet,
  MessageSquare,
  MapPin,
  Clock,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Star,
  Calendar,
  Car,
  Scissors,
  BookOpen,
  Home,
  Lock,
} from 'lucide-react';
import { Lang, LEGAL_INFO } from './data';

type TemplateType = 'salon' | 'academy' | 'cleaning' | 'auto';

interface ServiceItem {
  id: string;
  name: string;
  category: string;
  duration: string;
  priceRM: number;
  tag?: string;
  image: string;
}

interface StaffItem {
  name: string;
  role: string;
  specialty: string;
  offDay: string;
  image: string;
}

interface ShopTemplate {
  key: TemplateType;
  tabEn: string;
  tabKo: string;
  shopName: string;
  rating: string;
  subtitleEn: string;
  subtitleKo: string;
  location: string;
  hours: string;
  showStaff: boolean;
  showSchedule: boolean;
  showStudyPortal: boolean;
  showServiceAreaQuote: boolean;
  staff: StaffItem[];
  services: ServiceItem[];
  slots?: { day: string; times: string[] }[];
  serviceAreas?: string[];
}

const TEMPLATES: Record<TemplateType, ShopTemplate> = {
  salon: {
    key: 'salon',
    tabEn: '💇‍♀️ Hair Salon (Visit)',
    tabKo: '💇‍♀️ 미용실 (매장형)',
    shopName: 'Lumi Hair Studio',
    rating: '4.9 Google Rating · Mont Kiara, KL',
    subtitleEn: 'Browse our stylists and signature looks. Tap any style or open slot to book instantly on WhatsApp.',
    subtitleKo: '디자이너와 시술 스타일을 한눈에 보고, 버튼 한 번으로 24시간 왓츠앱 예약을 끝내세요.',
    location: '163 Retail Park, Level 2, Mont Kiara (Free 2h Parking)',
    hours: 'Tue–Sun 10:00 AM – 8:00 PM (Mon Closed)',
    showStaff: true,
    showSchedule: true,
    showStudyPortal: false,
    showServiceAreaQuote: false,
    staff: [
      {
        name: 'Jenny Park',
        role: 'Senior Creative Director · 12 yrs exp',
        specialty: 'Korean C-Curl / S-Curl Perm, Layered Cut',
        offDay: 'Off: Mon & Wed',
        image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Kevin Tan',
        role: 'Master Colorist · 9 yrs exp',
        specialty: 'Ash Balayage, Airtouch Highlights, Men\'s Cut',
        offDay: 'Off: Mon & Thu',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      },
    ],
    slots: [
      { day: 'Tomorrow (Tue)', times: ['11:00 AM', '2:00 PM', '4:30 PM'] },
      { day: 'Wed', times: ['10:30 AM', '1:30 PM', '5:00 PM'] },
      { day: 'Thu', times: ['11:00 AM', '3:00 PM', '6:00 PM'] },
    ],
    services: [
      {
        id: '1',
        name: 'Korean C-Curl / S-Curl Perm',
        category: 'Perm',
        duration: '180 mins',
        priceRM: 320,
        tag: 'Most Popular',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80',
      },
      {
        id: '2',
        name: 'Ash Balayage & Gloss Tone',
        category: 'Color',
        duration: '180 mins',
        priceRM: 380,
        tag: 'Signature',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=700&q=80',
      },
      {
        id: '3',
        name: "Women's Signature Cut & Blowdry",
        category: 'Cut',
        duration: '60 mins',
        priceRM: 85,
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
  academy: {
    key: 'academy',
    tabEn: '📚 Academy (Visit + Portal)',
    tabKo: '📚 학원·튜션 (자료실 포함)',
    shopName: 'BrightPath International Academy',
    rating: '5.0 Parent Reviews · Sunway South Quay',
    subtitleEn: 'Dedicated 1:1 IGCSE & Checkpoint Math & English coaching. Book a RM 60 placement test via WhatsApp.',
    subtitleKo: '말레이시아 국제학교 1:1 수학·영어 전문. 시간표를 확인하고 왓츠앱으로 바로 진단 테스트를 신청하세요.',
    location: 'Sunway South Quay, Subang Jaya (Visitor Parking Available)',
    hours: 'Mon–Sun 9:00 AM – 8:00 PM (By Appointment)',
    showStaff: true,
    showSchedule: true,
    showStudyPortal: true,
    showServiceAreaQuote: false,
    staff: [
      {
        name: 'Sarah Lim',
        role: 'Lead Math & IGCSE Tutor · 10 yrs exp',
        specialty: 'IGCSE 0580 / 0606, Cambridge Checkpoint',
        offDay: '1:1 & Small Group',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Daniel Wong',
        role: 'Senior English Coach · 8 yrs exp',
        specialty: 'IGCSE First Language English, Essay & Phonics',
        offDay: 'Online & In-Person',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      },
    ],
    slots: [
      { day: 'Thu', times: ['4:00 PM', '5:30 PM', '7:00 PM'] },
      { day: 'Sat', times: ['10:00 AM', '1:00 PM', '3:30 PM'] },
      { day: 'Sun', times: ['10:30 AM', '2:00 PM'] },
    ],
    services: [
      {
        id: '1',
        name: '1:1 Placement & Diagnostic Test',
        category: 'Assessment',
        duration: '60 mins',
        priceRM: 60,
        tag: 'Start Here',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=80',
      },
      {
        id: '2',
        name: 'IGCSE Math Intensive Workshop',
        category: 'Year 10–11',
        duration: '4 Weeks',
        priceRM: 540,
        tag: '2 Seats Left',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80',
      },
      {
        id: '3',
        name: 'Dedicated 1:1 Master Coaching',
        category: '1:1 Class',
        duration: '90 mins',
        priceRM: 250,
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
  cleaning: {
    key: 'cleaning',
    tabEn: '🧹 Home Cleaning (On-Site)',
    tabKo: '🧹 방문 청소 (출장 견적형)',
    shopName: 'SparkleCrew Home Care · KL/PJ',
    rating: '4.9 Verified Reviews · 1,200+ Homes Cleaned',
    subtitleEn: 'Trained, insured cleaning teams dispatched to your condo or landed home. Get an instant quote below.',
    subtitleKo: '전문 교육된 청소팀이 직접 방문합니다. 아래에서 방 개수만 고르면 즉시 견적과 왓츠앱 예약이 가능합니다.',
    location: 'On-Site Dispatch: KL, Mont Kiara, PJ, Subang, Damansara',
    hours: 'Daily 8:30 AM – 6:30 PM',
    showStaff: false,
    showSchedule: false,
    showStudyPortal: false,
    showServiceAreaQuote: true,
    serviceAreas: ['Mont Kiara', 'Bangsar', 'KLCC', 'Damansara', 'Subang Jaya', 'Sunway', 'PJ'],
    staff: [],
    services: [
      {
        id: '1',
        name: 'Basic Condo Cleaning (2 Crew · 3 hrs)',
        category: 'Weekly / One-Off',
        duration: '180 mins',
        priceRM: 150,
        tag: 'Best Value',
        image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80',
      },
      {
        id: '2',
        name: 'Move-In / Deep Cleaning Package',
        category: 'Deep Clean',
        duration: '4–5 hrs',
        priceRM: 380,
        tag: 'Popular',
        image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=700&q=80',
      },
      {
        id: '3',
        name: 'Sofa & Mattress Steam Sanitizing',
        category: 'Add-on',
        duration: '90 mins',
        priceRM: 180,
        image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
  auto: {
    key: 'auto',
    tabEn: '🚗 Auto Detailing (Bay Booking)',
    tabKo: '🚗 자동차 디테일링 (시공 베이)',
    shopName: 'Apex Auto Detailing & Tint · PJ',
    rating: '4.9 Google Rating · Petaling Jaya',
    subtitleEn: 'Ceramic coating, JPJ-compliant tinting & interior detailing. Pick your package and reserve a bay on WhatsApp.',
    subtitleKo: '세라믹 코팅·썬팅·실내 디테일링 전문. 패키지를 고르시면 왓츠앱으로 차종별 견적과 시공 베이를 바로 예약해 드립니다.',
    location: 'Section 13, Petaling Jaya (Indoor Aircond Bay)',
    hours: 'Tue–Sun 9:30 AM – 7:00 PM',
    showStaff: false,
    showSchedule: true,
    showStudyPortal: false,
    showServiceAreaQuote: false,
    staff: [],
    slots: [
      { day: 'Tomorrow (Bay 1)', times: ['10:00 AM', '2:00 PM'] },
      { day: 'Tomorrow (Bay 2)', times: ['11:00 AM', '3:30 PM'] },
      { day: 'Sat (Bay 1)', times: ['9:30 AM', '1:30 PM'] },
    ],
    services: [
      {
        id: '1',
        name: 'Premium Wash + Interior Steam Detail',
        category: 'Detailing',
        duration: '120 mins',
        priceRM: 180,
        tag: 'Fast Slot',
        image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=700&q=80',
      },
      {
        id: '2',
        name: 'Nano Ceramic 9H Coating (3-Yr Warranty)',
        category: 'Coating',
        duration: 'Full Day',
        priceRM: 1280,
        tag: 'Most Popular',
        image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=700&q=80',
      },
      {
        id: '3',
        name: 'JPJ-Compliant UV Heat Rejection Tint',
        category: 'Tinting',
        duration: '180 mins',
        priceRM: 650,
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
};

export function SalonDemoPage({ lang }: { lang: Lang }) {
  const isKo = lang === 'ko';
  const [activeKey, setActiveKey] = useState<TemplateType>('salon');
  const template = TEMPLATES[activeKey];

  const [servicesByKey, setServicesByKey] = useState<Record<TemplateType, ServiceItem[]>>({
    salon: TEMPLATES.salon.services,
    academy: TEMPLATES.academy.services,
    cleaning: TEMPLATES.cleaning.services,
    auto: TEMPLATES.auto.services,
  });

  const [sheetUrl, setSheetUrl] = useState('');
  const [syncStatus, setSyncStatus] = useState('');
  const [loading, setLoading] = useState(false);

  // On-site Cleaning quick quote calculator state
  const [rooms, setRooms] = useState(3);
  const [isWeekly, setIsWeekly] = useState(true);
  const estCleaningRM = Math.round((90 + rooms * 30) * (isWeekly ? 0.85 : 1));

  const services = servicesByKey[activeKey];

  const togglePromoDemo = () => {
    setServicesByKey((prev) => ({
      ...prev,
      [activeKey]: prev[activeKey].map((s, idx) =>
        idx === 0
          ? {
              ...s,
              priceRM: s.tag?.includes('Sheet Synced')
                ? TEMPLATES[activeKey].services[0].priceRM
                : Math.round(TEMPLATES[activeKey].services[0].priceRM * 0.85),
              tag: s.tag?.includes('Sheet Synced')
                ? TEMPLATES[activeKey].services[0].tag
                : '🔥 Sheet Synced Promo!',
            }
          : s
      ),
    }));
    setSyncStatus(
      isKo
        ? '✅ 구글 시트 가격 수정 반영 완료! (첫 번째 서비스 가격이 1초 만에 바뀌었습니다)'
        : '✅ Synced from Google Sheet! (First service price updated live)'
    );
  };

  const loadFromGoogleSheet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sheetUrl.trim()) return;
    setLoading(true);
    setSyncStatus('');
    try {
      const res = await fetch(sheetUrl.trim());
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const csv = await res.text();
      const lines = csv.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) throw new Error('Empty CSV');
      const parsed: ServiceItem[] = lines.slice(1).map((line, i) => {
        const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
        return {
          id: `csv-${i}`,
          name: cols[0] || `Service ${i + 1}`,
          category: cols[1] || 'Service',
          duration: cols[2] || '60 mins',
          priceRM: Number(cols[3]) || 100,
          image: cols[4] || TEMPLATES[activeKey].services[i % TEMPLATES[activeKey].services.length].image,
          tag: cols[5] || undefined,
        };
      });
      setServicesByKey((prev) => ({ ...prev, [activeKey]: parsed }));
      setSyncStatus(
        isKo
          ? `✅ 실제 구글 시트에서 ${parsed.length}개 항목을 실시간으로 불러왔습니다!`
          : `✅ Loaded ${parsed.length} items live from your Google Sheet CSV!`
      );
    } catch {
      setSyncStatus(
        isKo
          ? '⚠️ 공개 CSV URL이 아닙니다. (구글 시트: 파일 → 공유 → 웹에 게시 → CSV)'
          : '⚠️ Could not fetch CSV. Ensure your Google Sheet is published to web as CSV.'
      );
    } finally {
      setLoading(false);
    }
  };

  const openWhatsApp = (message: string) => {
    window.open(`https://wa.me/${LEGAL_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-slate-50">
      <div role="note" className="bg-kaya px-5 py-3 text-center text-sm font-semibold text-ink">
        {{
          en: 'Sample website. Lumi Hair Studio is a made-up shop that shows what your website could look like.',
          ms: 'Laman web contoh. Lumi Hair Studio ialah kedai rekaan untuk menunjukkan rupa laman web anda.',
          zh: '示例网站。Lumi Hair Studio 是虚构的店，用来展示您的网站可以是什么样子。',
          ko: '샘플 홈페이지입니다. 루미 헤어 스튜디오는 홈페이지 예시를 보여 드리기 위한 가상 매장입니다.',
        }[lang]}
      </div>
      {/* Top Modular Template Switcher & Google Sheets Control Bar */}
      <div className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-[#25D366]">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-emerald-300 uppercase tracking-wider">
                  {isKo
                    ? '만능 붕어빵 템플릿 · 업종별 스위치 ON/OFF 미리보기 (+RM 100/월)'
                    : 'Modular Shop Website Template · Switch Industries Live (+RM 100/mo)'}
                </div>
                <div className="text-xs text-slate-300">
                  {isKo
                    ? '같은 틀에서 업종 스위치만 켜고 끄면 매장 방문형·학원 자료실형·출장 견적형까지 10분 만에 완성됩니다!'
                    : 'One master template adapts cleanly across Visit, Academy, and On-Site Quote businesses — synced live to Google Sheets.'}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={togglePromoDemo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {isKo ? '시트 가격 수정 체험' : 'Simulate Sheet Price Edit'}
              </button>
              <form onSubmit={loadFromGoogleSheet} className="flex items-center gap-1.5">
                <input
                  type="url"
                  value={sheetUrl}
                  onChange={(e) => setSheetUrl(e.target.value)}
                  placeholder={isKo ? '구글 시트 CSV 주소 (선택)' : 'Google Sheet CSV URL...'}
                  className="bg-slate-800 border border-slate-700 text-white text-xs rounded-lg px-2.5 py-1.5 w-44 sm:w-52 focus:outline-none focus:ring-1 focus:ring-[#25D366]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs font-bold text-white"
                >
                  {loading ? '...' : isKo ? '연동' : 'Sync'}
                </button>
              </form>
            </div>
          </div>

          {/* 4 Industry Template Switcher Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            {(['salon', 'academy', 'cleaning', 'auto'] as TemplateType[]).map((k) => {
              const t = TEMPLATES[k];
              const active = activeKey === k;
              return (
                <button
                  key={k}
                  onClick={() => {
                    setActiveKey(k);
                    setSyncStatus('');
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold transition border ${
                    active
                      ? 'bg-white text-slate-950 border-white shadow'
                      : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-emerald-400/50'
                  }`}
                >
                  {isKo ? t.tabKo : t.tabEn}
                </button>
              );
            })}
          </div>
        </div>
        {syncStatus && (
          <div className="bg-emerald-950/90 border-t border-emerald-800/60 px-4 py-2 text-center text-xs font-bold text-emerald-300">
            {syncStatus}
          </div>
        )}
      </div>

      {/* Luxury Full-Bleed Boutique Hero Banner */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src={services[0]?.image || template.services[0].image}
          alt={template.shopName}
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/40" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full mb-5">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {template.rating}
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4 drop-shadow">
            {template.shopName}
          </h1>
          <p className="text-slate-200 max-w-2xl mx-auto text-base sm:text-lg mb-8 leading-relaxed">
            {isKo ? template.subtitleKo : template.subtitleEn}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <button
              onClick={() =>
                openWhatsApp(`Hi ${template.shopName}! I visited your official website and would like to book an appointment.`)
              }
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-extrabold px-7 py-3.5 rounded-full shadow-lg shadow-[#25D366]/30 transition"
            >
              <MessageSquare className="w-5 h-5" />
              {isKo ? '왓츠앱으로 1초 즉시 예약하기' : 'Book Instantly on WhatsApp'}
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
              <MapPin className="w-3.5 h-3.5 text-[#25D366]" /> {template.location}
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#25D366]" /> {template.hours}
            </span>
          </div>
        </div>
      </section>

      <div className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* MODULE A: Staff / Specialists (ON for Salon, Academy) */}
        {template.showStaff && template.staff.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-5">
              {activeKey === 'academy' ? (
                <BookOpen className="w-5 h-5 text-emerald-600" />
              ) : (
                <Scissors className="w-5 h-5 text-emerald-600" />
              )}
              <h2 className="text-2xl font-black text-slate-950">
                {isKo ? '담당 전문가 소개 (모듈 ON)' : 'Meet Our Specialists'}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {template.staff.map((st) => (
                <div
                  key={st.name}
                  className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex items-center gap-5"
                >
                  <img
                    src={st.image}
                    alt={st.name}
                    className="w-24 h-24 rounded-2xl object-cover shrink-0 shadow"
                  />
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-950">{st.name}</h3>
                    <div className="text-xs font-bold text-emerald-700 mb-1">{st.role}</div>
                    <p className="text-xs text-slate-600 mb-2">{st.specialty}</p>
                    <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {st.offDay}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* MODULE B: On-Site Instant Quote Calculator (ON for Home Cleaning / Aircond) */}
        {template.showServiceAreaQuote && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Home className="w-5 h-5 text-emerald-600" />
              <h2 className="text-2xl font-black text-slate-950">
                {isKo ? '출장 방문 즉시 견적 계산기 (출장 업종 전용 모듈 ON)' : 'Instant On-Site Quote Estimator'}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span>{isKo ? '방 개수 선택 (침실 기준)' : 'Number of Bedrooms'}</span>
                    <span className="text-emerald-700">{rooms} {isKo ? '개' : 'Rooms'}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    value={rooms}
                    onChange={(e) => setRooms(Number(e.target.value))}
                    className="w-full accent-[#25D366] cursor-pointer"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsWeekly(true)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border ${
                      isWeekly ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {isKo ? '매주 정기 청소 (-15% 할인)' : 'Weekly Recurring (-15%)'}
                  </button>
                  <button
                    onClick={() => setIsWeekly(false)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border ${
                      !isWeekly ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {isKo ? '1회성 방문 청소' : 'One-Off Cleaning'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {template.serviceAreas?.map((area) => (
                    <span key={area} className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      📍 {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950 text-white rounded-2xl p-6 text-center">
                <div className="text-xs text-slate-400 font-bold mb-1">
                  {isKo ? '예상 방문 청소 견적' : 'Estimated Visit Quote'}
                </div>
                <div className="text-4xl font-black text-[#25D366] mb-3">RM {estCleaningRM}</div>
                <button
                  onClick={() =>
                    openWhatsApp(
                      `Hi ${template.shopName}! I'd like to book ${isWeekly ? 'Weekly' : 'One-Off'} cleaning for a ${rooms}-bedroom home (Est. RM ${estCleaningRM}).`
                    )
                  }
                  className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  {isKo ? '이 견적으로 왓츠앱 출장 예약하기' : 'Book This Quote on WhatsApp'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* MODULE C: Weekly Open Slots (ON for Salon, Academy, Auto) */}
        {template.showSchedule && template.slots && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                {activeKey === 'auto' ? (
                  <Car className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Calendar className="w-5 h-5 text-emerald-600" />
                )}
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  {isKo ? '실시간 빈 예약 시간표 (클릭 시 왓츠앱 즉시 연결)' : 'Live Open Slots (Tap Any Time to Book)'}
                </h2>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {template.slots.map((dayObj) => (
                <div key={dayObj.day} className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
                  <div className="font-extrabold text-sm text-slate-900 mb-3">{dayObj.day}</div>
                  <div className="flex flex-wrap gap-2">
                    {dayObj.times.map((t) => (
                      <button
                        key={t}
                        onClick={() =>
                          openWhatsApp(
                            `Hi ${template.shopName}! I saw the open slot on ${dayObj.day} at ${t} on your website. Can I reserve it?`
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-[#25D366] text-emerald-900 hover:text-slate-950 text-xs font-extrabold transition"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* MODULE D: Visual Services & Live Google-Sheet Price Menu (Always ON) */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <h2 className="text-2xl font-black text-slate-950">
                {isKo ? '서비스 갤러리 & 실시간 가격표' : 'Services & Live Price Menu'}
              </h2>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Google Sheets Synced
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-slate-100">
                    <img src={s.image} alt={s.name} className="w-full h-full object-cover" loading="lazy" />
                    {s.tag && (
                      <span className="absolute top-3 left-3 bg-slate-950/85 text-[#25D366] text-[11px] font-extrabold px-3 py-1 rounded-full">
                        {s.tag}
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 bg-white/95 text-slate-950 font-black text-sm px-3 py-1 rounded-full shadow">
                      RM {s.priceRM}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 mb-1">
                      {s.category} · {s.duration}
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-950">{s.name}</h3>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    onClick={() =>
                      openWhatsApp(
                        `Hi ${template.shopName}! I saw "${s.name} (RM ${s.priceRM})" on your website. Can I check availability and book?`
                      )
                    }
                    className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    {isKo ? '왓츠앱으로 바로 예약·문의하기' : 'Book / Inquire on WhatsApp'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MODULE E: Student Study Portal (ON only for Academy — securely locked without exposing passwords!) */}
        {template.showStudyPortal && (
          <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-300 shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black mb-1">
                  {isKo ? '재원생 전용 학습 자료실 (학원 전용 모듈 ON)' : 'Enrolled Student Study Portal (Academy Module)'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                  {isKo
                    ? '등록된 학생·학부모에게만 왓츠앱으로 개별 발급되는 전용 비밀번호로 학년별 워크시트와 복습 자료를 안전하게 제공합니다.'
                    : 'Secure grade-separated worksheets & past papers accessible only with private passcodes sent to enrolled parents via WhatsApp.'}
                </p>
              </div>
            </div>
            <button
              onClick={() =>
                openWhatsApp(`Hi ${template.shopName}! I am an enrolled parent requesting access to the student study portal.`)
              }
              className="shrink-0 px-5 py-3 rounded-xl bg-white text-slate-950 font-extrabold text-xs hover:bg-slate-100 transition"
            >
              {isKo ? '왓츠앱으로 자료실 비밀번호 요청' : 'Request Portal Access via WhatsApp'}
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
