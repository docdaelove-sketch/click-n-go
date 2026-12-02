import React, { useState } from 'react';
import {
  FileSpreadsheet,
  MessageSquare,
  MapPin,
  Clock,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Scissors,
  Star,
} from 'lucide-react';
import { Lang, LEGAL_INFO } from './data';

interface SalonService {
  id: string;
  name: string;
  category: string;
  duration: string;
  priceRM: number;
  tag?: string;
  image: string;
}

const DEFAULT_STYLISTS = [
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
];

const DEFAULT_SERVICES: SalonService[] = [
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
  {
    id: '4',
    name: 'Full Hair Coloring (Short/Med)',
    category: 'Color',
    duration: '120 mins',
    priceRM: 220,
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: '5',
    name: 'Scalp Detox Spa & Keratin',
    category: 'Treatment',
    duration: '60 mins',
    priceRM: 150,
    tag: 'Relaxing',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: '6',
    name: "Men's Precision Cut & Wash",
    category: 'Cut',
    duration: '30 mins',
    priceRM: 55,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=80',
  },
];

export function SalonDemoPage({ lang }: { lang: Lang }) {
  const isKo = lang === 'ko';
  const [services, setServices] = useState<SalonService[]>(DEFAULT_SERVICES);
  const [sheetUrl, setSheetUrl] = useState('');
  const [syncStatus, setSyncStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Quick interactive simulation of owner editing Google Sheet row 1 price
  const togglePromoDemo = () => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === '1'
          ? {
              ...s,
              priceRM: s.priceRM === 320 ? 280 : 320,
              tag: s.priceRM === 320 ? '🔥 Sheet Synced Promo!' : 'Most Popular',
            }
          : s
      )
    );
    setSyncStatus(
      isKo
        ? '✅ 구글 시트 수정 반영 완료! (펌 가격 RM 320 ↔ RM 280 실시간 전환됨)'
        : '✅ Synced from Sheet! (Perm price toggled RM 320 ↔ RM 280 live)'
    );
  };

  // Real Google Sheets Public CSV fetch (Columns: name,category,duration,priceRM,image,tag)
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
      const parsed: SalonService[] = lines.slice(1).map((line, i) => {
        const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
        return {
          id: `csv-${i}`,
          name: cols[0] || `Service ${i + 1}`,
          category: cols[1] || 'Hair',
          duration: cols[2] || '60 mins',
          priceRM: Number(cols[3]) || 100,
          image: cols[4] || DEFAULT_SERVICES[i % DEFAULT_SERVICES.length].image,
          tag: cols[5] || undefined,
        };
      });
      setServices(parsed);
      setSyncStatus(
        isKo
          ? `✅ 실제 구글 시트에서 ${parsed.length}개 시술 메뉴를 실시간으로 불러왔습니다!`
          : `✅ Loaded ${parsed.length} services live from your Google Sheet CSV!`
      );
    } catch {
      setSyncStatus(
        isKo
          ? '⚠️ 공개 CSV URL이 아니거나 접근할 수 없습니다. (구글 시트: 파일 → 공유 → 웹에 게시 → CSV 링크)'
          : '⚠️ Could not fetch CSV. Make sure the Google Sheet is published to web as CSV.'
      );
    } finally {
      setLoading(false);
    }
  };

  const bookViaWhatsApp = (serviceName: string, priceRM: number) => {
    const msg = encodeURIComponent(
      `Hi Lumi Hair Studio! I saw "${serviceName} (RM ${priceRM})" on your website. Can I check available slots and book?`
    );
    window.open(`https://wa.me/${LEGAL_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-slate-50">
      {/* Top Owner Demo Control Bar (Shows how +RM 100 Google Sheet Website works!) */}
      <div className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-[#25D366]">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-emerald-300 uppercase tracking-wider">
                {isKo ? 'Click \'n GO +RM 100/월 웹사이트 애드온 실제 샘플' : 'Click \'n GO +RM 100/mo Website Add-on Live Sample'}
              </div>
              <div className="text-xs text-slate-300">
                {isKo
                  ? '사장님이 구글 엑셀(시트)에서 가격만 고치면 아래 웹사이트와 왓츠앱 AI가 동시에 바뀝니다!'
                  : 'Owners edit prices & photos in Google Sheets — both this website and WhatsApp AI sync automatically.'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <button
              onClick={togglePromoDemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {isKo ? '시트 가격 수정 체험 (RM 320 ↔ 280)' : 'Simulate Sheet Price Edit (RM 320 ↔ 280)'}
            </button>

            <form onSubmit={loadFromGoogleSheet} className="flex items-center gap-1.5 flex-1 sm:flex-initial">
              <input
                type="url"
                value={sheetUrl}
                onChange={(e) => setSheetUrl(e.target.value)}
                placeholder={isKo ? '구글 시트 CSV 주소 붙여넣기 (선택)' : 'Paste public Google Sheet CSV URL...'}
                className="bg-slate-800 border border-slate-700 text-white text-xs rounded-lg px-3 py-2 w-48 sm:w-64 focus:outline-none focus:ring-1 focus:ring-[#25D366]"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs font-bold text-white shrink-0"
              >
                {loading ? '...' : isKo ? '연동' : 'Sync'}
              </button>
            </form>
          </div>
        </div>
        {syncStatus && (
          <div className="bg-emerald-950/80 border-t border-emerald-800/60 px-4 py-2 text-center text-xs font-bold text-emerald-300">
            {syncStatus}
          </div>
        )}
      </div>

      {/* Actual Salon Website Preview */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-4">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> 4.9 Google Rating · Mont Kiara, KL
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            Lumi Hair Studio
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto text-base mb-6">
            {isKo
              ? '마음에 드는 시술 스타일과 디자이너를 골라보세요. 버튼을 누르면 24시간 왓츠앱 AI가 1초 만에 빈 시간을 확인하고 예약해 드립니다.'
              : 'Browse our stylists and signature looks below. Tap any style to check live availability and book instantly inside WhatsApp.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" /> 163 Retail Park, Level 2, Mont Kiara
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-600" /> Tue–Sun 10:00 AM – 8:00 PM (Mon Closed)
            </span>
          </div>
        </div>
      </section>

      {/* Stylists Showcase (Visualizing what WhatsApp text cannot!) */}
      <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-6">
          <Scissors className="w-5 h-5 text-emerald-600" />
          <h2 className="text-2xl font-black text-slate-950">
            {isKo ? '디자이너 소개 (구글 시트 자동 연동)' : 'Meet Our Stylists'}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {DEFAULT_STYLISTS.map((st) => (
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

        {/* Style & Price Gallery */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <h2 className="text-2xl font-black text-slate-950">
              {isKo ? '시술 스타일 & 실시간 가격표' : 'Signature Styles & Live Price Menu'}
            </h2>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Live Synced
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
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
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
                  <h3 className="text-lg font-extrabold text-slate-950 mb-1">{s.name}</h3>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  onClick={() => bookViaWhatsApp(s.name, s.priceRM)}
                  className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  {isKo ? '이 스타일로 왓츠앱 1초 예약하기' : 'Book This Style on WhatsApp'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
