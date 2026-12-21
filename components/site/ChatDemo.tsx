import React, { useEffect, useRef, useState } from 'react';
import { Send, RotateCcw, CalendarCheck, Wallet, UserRound } from 'lucide-react';
import type { Lang, Tx } from '../../pages/i18n';
import { t } from '../../pages/i18n';

type DemoKey = 'salon' | 'spa' | 'clinic';

interface Msg {
  id: string;
  from: 'customer' | 'shop';
  text: string;
  time: string;
  note?: string;
}

interface Booking {
  id: string;
  who: string;
  service: string;
  staff: string;
  time: string;
  rm: number;
  status: 'booked' | 'paid' | 'new';
}

interface Shop {
  key: DemoKey;
  tab: Tx;
  name: string;
  area: string;
  staff: string[];
  services: { name: string; mins: number; rm: number }[];
  greeting: Tx;
  prompts: Record<Lang, { label: string; text: string }[]>;
  bookings: Booking[];
}

const SHOPS: Record<DemoKey, Shop> = {
  salon: {
    key: 'salon',
    tab: { en: 'Hair salon', ms: 'Salun rambut', zh: '美发沙龙', ko: '미용실' },
    name: 'Lumi Hair Studio',
    area: 'Mont Kiara, KL',
    staff: ['Jenny', 'Kevin'],
    services: [
      { name: "Women's cut & blow-dry", mins: 60, rm: 85 },
      { name: 'Korean C-curl perm', mins: 180, rm: 320 },
      { name: 'Full colour', mins: 120, rm: 220 },
    ],
    greeting: {
      en: 'Hi, thanks for messaging Lumi Hair Studio. We are closed now, but I can check prices and book you in. What would you like?',
      ms: 'Hai, terima kasih kerana menghubungi Lumi Hair Studio. Kedai sudah tutup, tapi saya boleh semak harga dan buat tempahan. Apa yang anda perlukan?',
      zh: '您好，感谢联系 Lumi Hair Studio。我们现在已经打烊，但我可以帮您查价格和预约。请问需要什么服务？',
      ko: '안녕하세요, 루미 헤어 스튜디오입니다. 지금은 영업이 끝났지만 가격 안내와 예약은 바로 도와드릴 수 있어요. 어떤 시술을 원하세요?',
    },
    prompts: {
      en: [
        { label: 'Perm price?', text: 'How much is a Korean perm and how long does it take?' },
        { label: 'Book Jenny, 3pm', text: 'Can I book a perm with Jenny tomorrow at 3pm? My name is Sarah.' },
        { label: 'Sent deposit', text: 'I have transferred the RM 30 deposit by DuitNow.' },
        { label: 'Bleached hair?', text: 'I bleached my hair 3 times. Is a perm safe?' },
      ],
      ms: [
        { label: 'Harga perm?', text: 'Berapa harga perm Korea dan berapa lama?' },
        { label: 'Tempah Jenny, 3ptg', text: 'Boleh tempah perm dengan Jenny esok pukul 3 petang? Nama saya Aina.' },
        { label: 'Dah bayar deposit', text: 'Saya dah transfer deposit RM 30 guna DuitNow.' },
        { label: 'Rambut bleach?', text: 'Rambut saya dah bleach 3 kali. Selamat ke buat perm?' },
      ],
      zh: [
        { label: '烫发多少钱？', text: '韩式烫发多少钱？要做多久？' },
        { label: '约 Jenny 下午3点', text: '明天下午3点可以约 Jenny 烫发吗？我叫 Mei Ling。' },
        { label: '已付订金', text: '我已经用 DuitNow 转了 RM 30 订金。' },
        { label: '漂过的头发？', text: '我的头发漂过3次，还可以烫吗？' },
      ],
      ko: [
        { label: '펌 가격?', text: '한국식 펌 얼마고 시간은 얼마나 걸려요?' },
        { label: '제니 쌤 3시 예약', text: '내일 오후 3시에 제니 쌤한테 펌 예약할 수 있어요? 이름은 지민이에요.' },
        { label: '예약금 보냄', text: 'DuitNow로 예약금 RM 30 보냈어요.' },
        { label: '탈색 모발?', text: '탈색을 3번 했는데 펌해도 괜찮을까요?' },
      ],
    },
    bookings: [
      { id: 's1', who: 'Aina R.', service: "Women's cut & blow-dry", staff: 'Jenny', time: '11:00', rm: 85, status: 'booked' },
      { id: 's2', who: 'Jason T.', service: 'Full colour', staff: 'Kevin', time: '13:00', rm: 220, status: 'paid' },
    ],
  },
  spa: {
    key: 'spa',
    tab: { en: 'Spa', ms: 'Spa', zh: '水疗', ko: '스파' },
    name: 'Serene Thai Spa',
    area: 'Damansara Uptown, PJ',
    staff: ['Nadia', 'Ploy'],
    services: [
      { name: 'Aromatherapy massage', mins: 90, rm: 180 },
      { name: 'Traditional Thai massage', mins: 60, rm: 120 },
      { name: 'Couple package', mins: 120, rm: 380 },
    ],
    greeting: {
      en: 'Hello from Serene Thai Spa. I can tell you about our massages and couple rooms, or book a session for you.',
      ms: 'Hai dari Serene Thai Spa. Saya boleh terangkan tentang urutan dan bilik couple kami, atau tempah sesi untuk anda.',
      zh: '您好，这里是 Serene Thai Spa。我可以为您介绍按摩项目和双人房，或直接帮您预约。',
      ko: '세린 타이 스파입니다. 마사지와 커플룸 안내, 예약을 도와드릴게요.',
    },
    prompts: {
      en: [
        { label: 'Couple package?', text: 'How much is the couple package?' },
        { label: 'Book 4pm', text: 'Book an aromatherapy massage with Nadia tomorrow at 4pm. Name is Chloe.' },
        { label: 'Pregnant, safe?', text: 'I am 5 months pregnant. Which massage is safe?' },
      ],
      ms: [
        { label: 'Pakej couple?', text: 'Berapa harga pakej couple?' },
        { label: 'Tempah 4ptg', text: 'Tempah urutan aromaterapi dengan Nadia esok pukul 4 petang. Nama Siti.' },
        { label: 'Mengandung, selamat?', text: 'Saya mengandung 5 bulan. Urutan mana yang selamat?' },
      ],
      zh: [
        { label: '双人套餐？', text: '双人套餐多少钱？' },
        { label: '约下午4点', text: '明天下午4点帮我约 Nadia 的精油按摩，我叫 Chloe。' },
        { label: '怀孕可以吗？', text: '我怀孕5个月，哪种按摩比较安全？' },
      ],
      ko: [
        { label: '커플 패키지?', text: '커플 패키지 얼마예요?' },
        { label: '4시 예약', text: '내일 오후 4시에 나디아 쌤 아로마 마사지 예약해 주세요. 이름은 서연이에요.' },
        { label: '임신 중 괜찮나요?', text: '임신 5개월인데 받아도 되는 마사지가 있나요?' },
      ],
    },
    bookings: [{ id: 'p1', who: 'Michelle L.', service: 'Couple package', staff: 'Nadia, Ploy', time: '12:00', rm: 380, status: 'paid' }],
  },
  clinic: {
    key: 'clinic',
    tab: { en: 'Dental clinic', ms: 'Klinik gigi', zh: '牙科诊所', ko: '치과' },
    name: 'BrightSmile Dental',
    area: 'KLCC, KL',
    staff: ['Dr Amanda', 'Dr Daniel'],
    services: [
      { name: 'Scaling & polishing', mins: 45, rm: 160 },
      { name: 'Teeth whitening', mins: 90, rm: 680 },
      { name: 'Braces consultation', mins: 30, rm: 100 },
    ],
    greeting: {
      en: 'Hello, this is BrightSmile Dental. I can share our fees and book an appointment. For anything urgent, our team will reply to you directly.',
      ms: 'Hai, ini BrightSmile Dental. Saya boleh kongsi yuran dan buat temujanji. Untuk hal kecemasan, pasukan kami akan membalas terus.',
      zh: '您好，这里是 BrightSmile Dental。我可以提供收费资料并帮您预约。紧急情况会由我们的团队直接回复您。',
      ko: '브라이트스마일 치과입니다. 진료비 안내와 예약을 도와드려요. 급한 증상은 직원이 직접 답변드립니다.',
    },
    prompts: {
      en: [
        { label: 'Whitening fee?', text: 'How much is teeth whitening?' },
        { label: 'Book scaling 2pm', text: 'Book scaling with Dr Amanda tomorrow at 2pm. Name is David.' },
        { label: 'Tooth bleeding', text: 'My wisdom tooth is swollen and bleeding now.' },
      ],
      ms: [
        { label: 'Yuran whitening?', text: 'Berapa yuran memutihkan gigi?' },
        { label: 'Scaling 2ptg', text: 'Tempah scaling dengan Dr Amanda esok pukul 2 petang. Nama Farid.' },
        { label: 'Gigi berdarah', text: 'Gigi bongsu saya bengkak dan berdarah sekarang.' },
      ],
      zh: [
        { label: '美白多少钱？', text: '牙齿美白多少钱？' },
        { label: '约下午2点洗牙', text: '明天下午2点帮我约 Dr Amanda 洗牙，我叫 David。' },
        { label: '牙龈流血', text: '我的智齿现在又肿又流血。' },
      ],
      ko: [
        { label: '미백 비용?', text: '치아 미백 얼마예요?' },
        { label: '2시 스케일링', text: '내일 오후 2시에 아만다 원장님 스케일링 예약해 주세요. 이름은 민수예요.' },
        { label: '잇몸 출혈', text: '사랑니가 붓고 지금 피가 나요.' },
      ],
    },
    bookings: [{ id: 'c1', who: 'Farah A.', service: 'Teeth whitening', staff: 'Dr Amanda', time: '10:30', rm: 680, status: 'paid' }],
  },
};

const UI = {
  sample: {
    en: 'Sample shop. Replies come from a live AI demo, so please don\'t type personal details.',
    ms: 'Kedai contoh. Balasan datang daripada demo AI sebenar, jadi jangan taip maklumat peribadi.',
    zh: '示例商店。回复来自真实的 AI 演示，请不要输入个人资料。',
    ko: '샘플 매장입니다. 실제 AI 데모가 답하니 개인정보는 입력하지 마세요.',
  },
  opener: { en: 'Hi, are you still open?', ms: 'Hai, masih buka ke?', zh: '你好，还有营业吗？', ko: '안녕하세요, 아직 영업하세요?' },
  online: { en: 'AI assistant, replies anytime', ms: 'Pembantu AI, balas bila-bila masa', zh: 'AI 助理，随时回复', ko: 'AI 비서 · 언제든 답장' },
  typing: { en: 'typing…', ms: 'sedang menaip…', zh: '正在输入…', ko: '입력 중…' },
  placeholder: { en: 'Type a message in any language', ms: 'Taip mesej dalam apa-apa bahasa', zh: '用任何语言输入讯息', ko: '아무 언어로나 메시지를 입력하세요' },
  send: { en: 'Send', ms: 'Hantar', zh: '发送', ko: '보내기' },
  reset: { en: 'Start over', ms: 'Mula semula', zh: '重新开始', ko: '처음부터' },
  tryThese: { en: 'Try asking', ms: 'Cuba tanya', zh: '试着问', ko: '이렇게 물어보세요' },
  pickShop: { en: 'Pick a sample shop', ms: 'Pilih kedai contoh', zh: '选择示例商店', ko: '샘플 매장 선택' },
  booked: { en: 'Added to calendar', ms: 'Dimasukkan ke kalendar', zh: '已加入日历', ko: '캘린더에 등록됨' },
  paid: { en: 'Deposit noted for the owner to confirm', ms: 'Deposit direkod untuk disahkan pemilik', zh: '订金已记录，待店主确认', ko: '예약금 기록됨 · 사장님 확인 대기' },
  handoff: { en: 'Sent to a staff member', ms: 'Dihantar kepada staf', zh: '已转给员工', ko: '직원에게 전달됨' },
  owner: { en: "Owner's view", ms: 'Paparan pemilik', zh: '店主视图', ko: '사장님 화면' },
  ownerHint: {
    en: 'What you see on your phone while the assistant works.',
    ms: 'Apa yang anda lihat di telefon semasa pembantu bekerja.',
    zh: '助理工作时，您在手机上看到的画面。',
    ko: 'AI가 일하는 동안 사장님 휴대폰에 보이는 화면입니다.',
  },
  today: { en: "Tomorrow's bookings", ms: 'Tempahan esok', zh: '明天的预约', ko: '내일 예약' },
  alerts: { en: 'Needs you', ms: 'Perlukan anda', zh: '需要您处理', ko: '확인 필요' },
  statusBooked: { en: 'Booked', ms: 'Ditempah', zh: '已预约', ko: '예약됨' },
  statusPaid: { en: 'Deposit paid', ms: 'Deposit dibayar', zh: '已付订金', ko: '예약금 완료' },
  statusNew: { en: 'New', ms: 'Baharu', zh: '新', ko: '신규' },
  fallback: {
    en: 'The live demo is busy right now. Here is the price list it would use:',
    ms: 'Demo langsung sedang sibuk. Ini senarai harga yang akan digunakan:',
    zh: '实时演示目前繁忙。以下是它会使用的价目表：',
    ko: '지금 데모 접속이 많습니다. AI가 참고하는 가격표는 다음과 같아요:',
  },
} satisfies Record<string, Tx>;

const DEMO_AI_ENDPOINT = 'https://clickngo-demo-ai.docdaelove.workers.dev';

function clock() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function ChatDemo({ lang, withOwnerView = false }: { lang: Lang; withOwnerView?: boolean }) {
  const [shopKey, setShopKey] = useState<DemoKey>(() => {
    if (typeof window !== 'undefined') {
      const d = new URLSearchParams(window.location.search).get('demo');
      if (d === 'salon' || d === 'spa' || d === 'clinic') return d;
    }
    return 'salon';
  });
  const shop = SHOPS[shopKey];
  // Opens on a late-night exchange so the empty phone already tells the story.
  const greet = (): Msg[] => [
    { id: `o-${shopKey}-${lang}`, from: 'customer', text: t(lang, UI.opener), time: '23:41' },
    { id: `g-${shopKey}-${lang}`, from: 'shop', text: t(lang, shop.greeting), time: '23:41' },
  ];

  const [msgs, setMsgs] = useState<Msg[]>(greet);
  const [bookings, setBookings] = useState<Booking[]>(shop.bookings);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const reset = () => {
    setMsgs(greet());
    setBookings(shop.bookings);
    setAlerts([]);
  };

  useEffect(reset, [shopKey, lang]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy]);

  const send = async (preset?: string) => {
    const text = (preset ?? input).trim();
    if (!text || busy) return;
    const mine: Msg = { id: `u-${Date.now()}`, from: 'customer', text, time: clock() };
    const history = msgs.map((m) => ({ sender: m.from === 'customer' ? 'customer' : 'ai', text: m.text }));
    setMsgs((prev) => [...prev, mine]);
    if (!preset) setInput('');
    setBusy(true);

    let reply = '';
    let note: string | undefined;
    try {
      const res = await fetch(DEMO_AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry: shopKey, message: text, history: history.slice(-8) }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          reply = data.reply;
          if (data.booking) {
            const b = data.booking;
            const svc = shop.services.find((s) => s.name === b.service) ?? shop.services[1] ?? shop.services[0];
            setBookings((prev) => [
              {
                id: `n-${Date.now()}`,
                who: b.customer || 'Guest',
                service: b.service || svc.name,
                staff: b.staff || shop.staff[0],
                time: b.time || '15:00',
                rm: Number(b.priceRM) || svc.rm,
                status: 'new',
              },
              ...prev,
            ]);
            note = t(lang, UI.booked);
          }
          if (data.depositVerified) {
            setBookings((prev) => prev.map((b, i) => (i === 0 ? { ...b, status: 'paid' } : b)));
            note = t(lang, UI.paid);
          }
          if (data.handoffReason) {
            setAlerts((prev) => [String(data.handoffReason), ...prev]);
            note = t(lang, UI.handoff);
          }
        }
      }
    } catch {
      /* fall through to the offline price list */
    }

    if (!reply) {
      const menu = shop.services.map((s) => `• ${s.name} (${s.mins} min): RM ${s.rm}`).join('\n');
      reply = `${t(lang, UI.fallback)}\n\n${menu}`;
    }

    setMsgs((prev) => [...prev, { id: `a-${Date.now()}`, from: 'shop', text: reply, time: clock(), note }]);
    setBusy(false);
  };

  const statusLabel = (s: Booking['status']) =>
    s === 'paid' ? t(lang, UI.statusPaid) : s === 'new' ? t(lang, UI.statusNew) : t(lang, UI.statusBooked);

  const phone = (
    <div className="w-full max-w-[380px]">
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label={t(lang, UI.pickShop)}>
        {(Object.keys(SHOPS) as DemoKey[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={shopKey === k}
            onClick={() => setShopKey(k)}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              shopKey === k ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink-soft hover:border-ink/40 hover:text-ink'
            }`}
          >
            {t(lang, SHOPS[k].tab)}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-[2rem] border-[10px] border-ink bg-wa-bg shadow-[0_30px_60px_-25px_rgba(21,35,63,0.55)]">
        <div className="flex items-center justify-between bg-wa-head px-4 py-3 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
              {shop.name.charAt(0)}
            </div>
            <div className="leading-tight">
              <div className="text-[15px] font-semibold">{shop.name}</div>
              <div className="text-xs text-white/80">{busy ? t(lang, UI.typing) : t(lang, UI.online)}</div>
            </div>
          </div>
          <button type="button" onClick={reset} className="rounded-full p-2 text-white/85 hover:bg-white/10" aria-label={t(lang, UI.reset)} title={t(lang, UI.reset)}>
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <div ref={scrollRef} className="h-[300px] space-y-2 sm:h-[340px] overflow-y-auto px-3 py-4" aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} className={`flex ${m.from === 'customer' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-[14px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] ${
                  m.from === 'customer' ? 'rounded-tr-none bg-wa-out' : 'rounded-tl-none bg-white'
                }`}
              >
                {m.note && <div className="mb-1 text-xs font-semibold text-pandan-dark">{m.note}</div>}
                {m.text}
                <div className="mt-0.5 text-right text-[11px] text-[#667781]">{m.time}</div>
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex justify-start">
              <div className="flex gap-1 rounded-lg rounded-tl-none bg-white px-3 py-3 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]" aria-label={t(lang, UI.typing)}>
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#667781]" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#667781]" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#667781]" />
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-black/5 bg-[#f0f2f5] px-3 pb-3 pt-2">
          <div className="mb-2 text-[11px] font-semibold text-[#54656f]">{t(lang, UI.tryThese)}</div>
          <div className="-mx-1 mb-2 flex gap-1.5 overflow-x-auto px-1 pb-1">
            {shop.prompts[lang].map((p) => (
              <button
                key={p.label}
                type="button"
                disabled={busy}
                onClick={() => send(p.text)}
                className="shrink-0 rounded-full border border-wa-head/25 bg-white px-3 py-1.5 text-[13px] font-medium text-wa-head transition-colors hover:bg-wa-out disabled:opacity-50"
              >
                {p.label}
              </button>
            ))}
          </div>
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <label className="sr-only" htmlFor={`demo-input-${withOwnerView ? 'full' : 'hero'}`}>
              {t(lang, UI.placeholder)}
            </label>
            <input
              id={`demo-input-${withOwnerView ? 'full' : 'hero'}`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t(lang, UI.placeholder)}
              maxLength={300}
              className="min-w-0 flex-1 rounded-full bg-white px-4 py-2.5 text-[14px] text-[#111b21] placeholder:text-[#8696a0] focus:outline-none focus:ring-2 focus:ring-wa-head/40"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label={t(lang, UI.send)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-wa-head text-white disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink-soft">{t(lang, UI.sample)}</p>
    </div>
  );

  if (!withOwnerView) return phone;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[380px_1fr] lg:gap-14">
      {phone}
      <div className="rounded-2xl border border-line bg-white p-6 lg:mt-12">
        <h3 className="text-lg font-bold">{t(lang, UI.owner)}</h3>
        <p className="mt-1 text-sm text-ink-soft">{t(lang, UI.ownerHint)}</p>

        {alerts.length > 0 && (
          <div className="mt-5 rounded-xl bg-kaya-soft p-4">
            <div className="flex items-center gap-2 text-sm font-bold">
              <UserRound className="h-4 w-4" /> {t(lang, UI.alerts)}
            </div>
            <p className="mt-1 text-sm text-ink-soft">{alerts[0]}</p>
          </div>
        )}

        <h4 className="mt-6 flex items-center gap-2 text-sm font-bold">
          <CalendarCheck className="h-4 w-4 text-pandan" /> {t(lang, UI.today)}
        </h4>
        <ul className="mt-3 divide-y divide-line">
          {bookings.map((b) => (
            <li key={b.id} className="flex items-start justify-between gap-4 py-3">
              <div>
                <div className="font-semibold">
                  {b.time} · {b.who}
                </div>
                <div className="text-sm text-ink-soft">
                  {b.service}, {b.staff}
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold">RM {b.rm}</div>
                <div
                  className={`mt-0.5 inline-flex items-center gap-1 text-xs font-semibold ${
                    b.status === 'paid' ? 'text-pandan-dark' : b.status === 'new' ? 'text-ink' : 'text-ink-soft'
                  }`}
                >
                  {b.status === 'paid' && <Wallet className="h-3 w-3" />}
                  {statusLabel(b.status)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
