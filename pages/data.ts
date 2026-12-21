import type { Lang, Tx } from './i18n';
export type { Lang, Tx } from './i18n';
export { LANG_OPTIONS } from './i18n';

export type RoutePath =
  | '/'
  | '/solutions'
  | '/features'
  | '/compare'
  | '/pricing'
  | '/about'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/salon-demo';

export const LEGAL_INFO = {
  brandName: "Click 'n GO",
  companyName: 'Jin Jin Digital Labs LLC',
  entityType: 'New Mexico, USA Limited Liability Company',
  regLabel: 'NM Entity ID',
  regNo: '0008148264',
  address: '1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110, USA',
  email: 'info@clickngoai.com',
  domain: 'https://clickngoai.com',
  whatsappNumber: '601123906456',
  whatsappDisplay: '+60 11-2390 6456',
};

export function waLink(text?: string) {
  const base = `https://wa.me/${LEGAL_INFO.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const NAV: Record<'solutions' | 'features' | 'pricing' | 'about' | 'trial' | 'menu', Tx> = {
  solutions: { en: 'Industries', ms: 'Industri', zh: '适用行业', ko: '업종별 활용' },
  features: { en: 'What it does', ms: 'Fungsi', zh: '功能', ko: '기능' },
  pricing: { en: 'Pricing', ms: 'Harga', zh: '价格', ko: '요금' },
  about: { en: 'About us', ms: 'Tentang kami', zh: '关于我们', ko: '회사 소개' },
  trial: { en: 'Try free for 15 days', ms: 'Cuba percuma 15 hari', zh: '免费试用15天', ko: '15일 무료 체험' },
  menu: { en: 'Menu', ms: 'Menu', zh: '菜单', ko: '메뉴' },
};

export interface Industry {
  id: string;
  demo?: 'salon' | 'spa' | 'clinic';
  title: Tx;
  asks: Tx; // what customers typically ask on WhatsApp
  does: Tx; // what the assistant handles
}

export const INDUSTRIES: Industry[] = [
  {
    id: 'salon',
    demo: 'salon',
    title: { en: 'Hair & beauty salons', ms: 'Salun rambut & kecantikan', zh: '美发与美容沙龙', ko: '헤어·뷰티 살롱' },
    asks: {
      en: '"How much for a perm? Is Jenny free Saturday?"',
      ms: '"Berapa harga perm? Jenny free hari Sabtu?"',
      zh: '“烫发多少钱？Jenny 星期六有空吗？”',
      ko: '"펌 얼마예요? 토요일에 제니 쌤 되나요?"',
    },
    does: {
      en: 'Quotes your price list, books the right stylist for the right length of time, and asks for a DuitNow deposit on long services.',
      ms: 'Beri harga ikut senarai anda, tempah stylist yang betul ikut tempoh servis, dan minta deposit DuitNow untuk servis yang lama.',
      zh: '按您的价目表报价，按服务时长预约对应的发型师，长时间服务会先收 DuitNow 订金。',
      ko: '가격표대로 안내하고, 시술 시간에 맞춰 담당 디자이너를 예약하며, 오래 걸리는 시술은 DuitNow 예약금을 먼저 받습니다.',
    },
  },
  {
    id: 'spa',
    demo: 'spa',
    title: { en: 'Spa, massage & aesthetics', ms: 'Spa, urut & estetik', zh: '水疗、按摩与美容院', ko: '스파·마사지·에스테틱' },
    asks: {
      en: '"Got couple room tonight? Which massage is safe when pregnant?"',
      ms: '"Ada bilik couple malam ni? Urut mana selamat untuk ibu mengandung?"',
      zh: '“今晚有双人房吗？怀孕可以做哪种按摩？”',
      ko: '"오늘 밤 커플룸 있어요? 임신 중엔 어떤 마사지가 괜찮아요?"',
    },
    does: {
      en: 'Checks rooms and therapists, takes the booking, and passes health questions straight to your staff instead of guessing.',
      ms: 'Semak bilik dan terapis, ambil tempahan, dan serahkan soalan kesihatan terus kepada staf anda, bukan meneka.',
      zh: '查房间和技师空档并完成预约；涉及健康的问题直接转给您的员工，不乱回答。',
      ko: '룸과 테라피스트 일정을 확인해 예약하고, 건강 관련 질문은 추측하지 않고 바로 직원에게 넘깁니다.',
    },
  },
  {
    id: 'clinic',
    demo: 'clinic',
    title: { en: 'Dental, physio & wellness clinics', ms: 'Klinik pergigian, fisio & kesihatan', zh: '牙科、物理治疗与保健诊所', ko: '치과·물리치료·웰니스 클리닉' },
    asks: {
      en: '"How much is scaling? Can I see Dr Amanda after work?"',
      ms: '"Scaling berapa? Boleh jumpa Dr Amanda lepas kerja?"',
      zh: '“洗牙多少钱？下班后可以看 Dr Amanda 吗？”',
      ko: '"스케일링 얼마예요? 퇴근 후에 아만다 원장님 진료 되나요?"',
    },
    does: {
      en: 'Answers fee questions, books the doctor\'s open slots and sends a reminder the day before. It never gives medical advice.',
      ms: 'Jawab soalan yuran, tempah slot doktor yang kosong dan hantar peringatan sehari sebelum. Ia tidak memberi nasihat perubatan.',
      zh: '回答收费问题，预约医生的空档，并在前一天发送提醒。不提供任何医疗建议。',
      ko: '진료비 문의에 답하고 원장님 빈 시간에 예약한 뒤 전날 알림을 보냅니다. 의학적 조언은 하지 않습니다.',
    },
  },
  {
    id: 'auto',
    title: { en: 'Car detailing, tinting & workshops', ms: 'Detailing kereta, tinted & bengkel', zh: '汽车美容、贴膜与维修厂', ko: '자동차 디테일링·썬팅·정비' },
    asks: {
      en: '"Coating for Honda City how much? Saturday got slot?"',
      ms: '"Coating Honda City berapa? Sabtu ada slot?"',
      zh: '“Honda City 镀膜多少钱？星期六有位吗？”',
      ko: '"혼다 시티 코팅 얼마예요? 토요일 자리 있어요?"',
    },
    does: {
      en: 'Quotes by car size, books a bay, and messages the customer when the car is ready.',
      ms: 'Beri sebut harga ikut saiz kereta, tempah bay, dan maklumkan pelanggan bila kereta siap.',
      zh: '按车型报价，预约工位，车好了自动通知车主。',
      ko: '차종별로 견적을 내고 작업 베이를 예약하며, 차가 준비되면 고객에게 알려 줍니다.',
    },
  },
  {
    id: 'tuition',
    title: { en: 'Tuition & enrichment centres', ms: 'Pusat tuisyen & pengayaan', zh: '补习与才艺中心', ko: '학원·교습소' },
    asks: {
      en: '"Got Year 4 maths class? Can my son try one class first?"',
      ms: '"Ada kelas Matematik Tahun 4? Anak saya boleh cuba satu kelas dulu?"',
      zh: '“有四年级数学班吗？孩子可以先试听一堂吗？”',
      ko: '"4학년 수학반 있어요? 아이가 먼저 한 번 들어볼 수 있나요?"',
    },
    does: {
      en: 'Answers parents in their language, books trial classes and reminds them about fees and timetables.',
      ms: 'Jawab ibu bapa dalam bahasa mereka, tempah kelas percubaan dan ingatkan tentang yuran serta jadual.',
      zh: '用家长的语言回复，安排试听课，并提醒学费和课表。',
      ko: '학부모의 언어로 답하고 체험 수업을 잡아 주며, 수업료와 시간표를 알려 줍니다.',
    },
  },
  {
    id: 'aircond',
    title: { en: 'Aircond & home repair', ms: 'Servis aircond & baik pulih rumah', zh: '冷气与居家维修', ko: '에어컨·집수리' },
    asks: {
      en: '"Aircond leaking water. Can come tomorrow? I am in Cheras."',
      ms: '"Aircond bocor air. Esok boleh datang? Saya di Cheras."',
      zh: '“冷气漏水，明天可以来吗？我在蕉赖。”',
      ko: '"에어컨에서 물이 새요. 내일 와 주실 수 있어요? 체라스예요."',
    },
    does: {
      en: 'Collects the address, number of units and photos, then books a technician visit while your team is on site.',
      ms: 'Kumpul alamat, bilangan unit dan gambar, kemudian tempah lawatan juruteknik semasa pasukan anda di lapangan.',
      zh: '收集地址、机组数量和照片，在您的师傅忙着工作时就把上门时间约好。',
      ko: '주소·대수·사진을 받아 두고, 기사님이 현장에 있는 동안 방문 일정을 잡습니다.',
    },
  },
  {
    id: 'cleaning',
    title: { en: 'Home cleaning services', ms: 'Servis pembersihan rumah', zh: '居家清洁服务', ko: '가정 청소 서비스' },
    asks: {
      en: '"3 room condo, how much? Can do every Friday?"',
      ms: '"Kondo 3 bilik berapa? Boleh buat setiap Jumaat?"',
      zh: '“三房公寓多少钱？可以每个星期五来吗？”',
      ko: '"방 3개 콘도 얼마예요? 매주 금요일 가능해요?"',
    },
    does: {
      en: 'Quotes by home size, sets up weekly or fortnightly visits, and collects a deposit.',
      ms: 'Beri harga ikut saiz rumah, atur lawatan mingguan atau dua minggu sekali, dan kutip deposit.',
      zh: '按房屋大小报价，安排每周或隔周上门，并收取订金。',
      ko: '집 크기별로 견적을 내고 주 1회·격주 방문을 잡으며 예약금을 받습니다.',
    },
  },
  {
    id: 'cakes',
    title: { en: 'Custom cakes & catering', ms: 'Kek tempahan & katering', zh: '定制蛋糕与餐饮外烩', ko: '주문 케이크·케이터링' },
    asks: {
      en: '"Need cake for 30 pax on the 14th. What flavours you have?"',
      ms: '"Nak kek untuk 30 orang pada 14hb. Ada perisa apa?"',
      zh: '“14号要30人份蛋糕，有什么口味？”',
      ko: '"14일에 30명분 케이크 필요해요. 어떤 맛 있어요?"',
    },
    does: {
      en: 'Collects the date, headcount and choices in one tidy order, then asks for the deposit.',
      ms: 'Kumpul tarikh, bilangan orang dan pilihan dalam satu pesanan yang kemas, kemudian minta deposit.',
      zh: '把日期、人数和口味整理成一张清楚的订单，再请客人付订金。',
      ko: '날짜·인원·선택 사항을 주문서 하나로 정리한 뒤 예약금을 요청합니다.',
    },
  },
];

export interface Tier {
  id: 'starter' | 'pro' | 'scale';
  name: string;
  monthlyRM: number;
  yearlyRM: number;
  recommended?: boolean;
  websiteIncluded?: boolean;
  forWho: Tx;
  features: Tx[];
}

export const PRICING_TIERS: Tier[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyRM: 149,
    yearlyRM: 119,
    forWho: {
      en: 'For one-person shops that miss messages while working.',
      ms: 'Untuk kedai seorang yang terlepas mesej semasa bekerja.',
      zh: '适合一个人顾店、忙起来就漏看讯息的小店。',
      ko: '일하느라 메시지를 놓치는 1인 매장용.',
    },
    features: [
      { en: 'Replies around the clock in English, BM, Chinese and Korean', ms: 'Balas 24 jam dalam BI, BM, Cina dan Korea', zh: '24小时以英文、马来文、中文和韩文回复', ko: '영어·말레이어·중국어·한국어로 24시간 응답' },
      { en: 'Bookings into your Google Calendar, by staff and service length', ms: 'Tempahan masuk Google Calendar ikut staf dan tempoh servis', zh: '按员工与服务时长写入 Google 日历', ko: '담당자·시술 시간별로 구글 캘린더에 예약' },
      { en: 'Hands the chat to you when a question needs a person', ms: 'Serahkan perbualan kepada anda bila perlu manusia', zh: '需要真人处理时立即转给您', ko: '사람이 답해야 할 질문은 바로 사장님께 전달' },
      { en: 'Customer list saved to your own Google Sheet', ms: 'Senarai pelanggan disimpan dalam Google Sheet anda sendiri', zh: '客户名单存进您自己的 Google 表格', ko: '고객 명단을 사장님 구글 시트에 저장' },
      { en: 'We set everything up for you', ms: 'Kami sediakan semuanya untuk anda', zh: '全部由我们帮您设置', ko: '세팅은 저희가 전부 해 드립니다' },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyRM: 249,
    yearlyRM: 199,
    recommended: true,
    forWho: {
      en: 'For busy salons, spas and clinics losing money to no-shows.',
      ms: 'Untuk salun, spa dan klinik sibuk yang rugi kerana pelanggan tak datang.',
      zh: '适合常被客人放鸽子的忙碌沙龙、水疗和诊所。',
      ko: '노쇼로 손해 보는 바쁜 미용실·스파·클리닉용.',
    },
    features: [
      { en: 'Everything in Starter', ms: 'Semua dalam Starter', zh: '包含 Starter 全部功能', ko: 'Starter 기능 전부' },
      { en: 'DuitNow deposit request and receipt check', ms: 'Minta deposit DuitNow dan semak resit', zh: 'DuitNow 订金请求与收据核对', ko: 'DuitNow 예약금 요청 및 영수증 확인' },
      { en: 'Reminder the day before each booking', ms: 'Peringatan sehari sebelum setiap tempahan', zh: '每个预约前一天自动提醒', ko: '예약 전날 자동 알림' },
      { en: 'Asks happy customers for a Google review', ms: 'Minta ulasan Google daripada pelanggan yang puas hati', zh: '邀请满意的客人留下 Google 评价', ko: '만족한 고객에게 구글 리뷰 요청' },
      { en: 'Nightly summary of bookings and questions', ms: 'Ringkasan tempahan dan soalan setiap malam', zh: '每晚发送预约与问题摘要', ko: '매일 밤 예약·문의 요약' },
      { en: 'Shared inbox for up to 5 staff', ms: 'Peti masuk bersama untuk sehingga 5 staf', zh: '最多5位员工共用收件箱', ko: '직원 최대 5명 공유 인박스' },
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    monthlyRM: 399,
    yearlyRM: 319,
    websiteIncluded: true,
    forWho: {
      en: 'For shops with more than one outlet, or that want a website too.',
      ms: 'Untuk kedai dengan lebih satu cawangan, atau yang mahu laman web juga.',
      zh: '适合有多家分店，或也想要网站的商家。',
      ko: '지점이 여러 곳이거나 홈페이지도 필요한 매장용.',
    },
    features: [
      { en: 'Everything in Pro', ms: 'Semua dalam Pro', zh: '包含 Pro 全部功能', ko: 'Pro 기능 전부' },
      { en: 'Shop website included, edited from one Google Sheet', ms: 'Laman web kedai termasuk, dikemas kini dari satu Google Sheet', zh: '含商店网站，用同一张 Google 表格更新', ko: '매장 홈페이지 포함, 구글 시트 하나로 수정' },
      { en: 'Promotions and birthday messages to customers who opted in', ms: 'Promosi dan ucapan hari jadi kepada pelanggan yang bersetuju', zh: '向已同意的客户发送优惠与生日讯息', ko: '수신 동의한 고객에게 프로모션·생일 메시지' },
      { en: 'Up to 3 outlets', ms: 'Sehingga 3 cawangan', zh: '最多3家分店', ko: '최대 3개 지점' },
      { en: 'Priority support on WhatsApp', ms: 'Sokongan keutamaan di WhatsApp', zh: 'WhatsApp 优先支持', ko: 'WhatsApp 우선 지원' },
    ],
  },
];

export const WEBSITE_ADDON_RM = 100;

/** Competitor prices checked on each company's public pricing page or launch announcement, December 2026. */
export const COMPARE_CHECKED: Tx = {
  en: 'Prices checked on each company\'s public pricing page or launch announcement in December 2026. They may change; check the source before deciding.',
  ms: 'Harga disemak di halaman harga awam atau pengumuman pelancaran setiap syarikat pada Disember 2026. Harga mungkin berubah; semak sumber sebelum membuat keputusan.',
  zh: '价格于2026年12月取自各公司公开价格页或上市公告，可能会变动，请以官方来源为准。',
  ko: '각 회사의 공개 요금 페이지나 출시 발표를 2026년 12월에 확인한 가격입니다. 바뀔 수 있으니 결정 전에 출처를 확인하세요.',
};

export interface CompareCol {
  name: string;
  price: Tx;
  setup: Tx;
  source: string;
}

export const COMPARE_COLS: CompareCol[] = [
  {
    name: "Click 'n GO",
    price: { en: 'From RM 149/mo, AI included', ms: 'Dari RM 149/bln, AI termasuk', zh: '每月 RM 149 起，含 AI', ko: '월 RM 149부터, AI 포함' },
    setup: { en: 'We set it up for you', ms: 'Kami sediakan untuk anda', zh: '我们帮您设置', ko: '저희가 대신 세팅' },
    source: 'https://clickngoai.com/pricing/',
  },
  {
    name: 'SleekFlow Pro',
    price: { en: 'RM 449/mo (RM 399/mo billed yearly)', ms: 'RM 449/bln (RM 399/bln bayaran tahunan)', zh: '每月 RM 449（年付每月 RM 399）', ko: '월 RM 449 (연간 결제 시 월 RM 399)' },
    setup: { en: 'You build it; group onboarding sessions', ms: 'Anda bina sendiri; sesi onboarding berkumpulan', zh: '自行搭建，提供团体培训', ko: '직접 구축, 그룹 온보딩 제공' },
    source: 'https://sleekflow.io/en-my/pricing',
  },
  {
    name: 'Wati Growth',
    price: { en: 'USD 69/mo; AI agent is a separate paid add-on', ms: 'USD 69/bln; ejen AI ialah tambahan berbayar', zh: '每月 USD 69；AI 助理需另外付费', ko: '월 USD 69, AI 에이전트는 별도 유료' },
    setup: { en: 'You build it yourself', ms: 'Anda bina sendiri', zh: '自行搭建', ko: '직접 구축' },
    source: 'https://www.wati.io/pricing/',
  },
  {
    name: 'Hiiiilo Receptionist',
    price: { en: 'From RM 599/mo', ms: 'Dari RM 599/bln', zh: '每月 RM 599 起', ko: '월 RM 599부터' },
    setup: { en: 'Set up for you', ms: 'Disediakan untuk anda', zh: '代为设置', ko: '대신 세팅' },
    source: 'https://macaubusiness.com/meteor-pulse-launches-hiiiilo-an-ai-whatsapp-receptionist/',
  },
];

export interface FaqItem {
  q: Tx;
  a: Tx;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: {
      en: 'Do I keep my WhatsApp number?',
      ms: 'Adakah saya kekalkan nombor WhatsApp saya?',
      zh: '我可以保留原来的 WhatsApp 号码吗？',
      ko: '지금 쓰는 WhatsApp 번호를 그대로 쓸 수 있나요?',
    },
    a: {
      en: 'Usually yes. We connect your business number to the WhatsApp Business Platform (Meta\'s Cloud API), the official route for businesses. We check your number with you before moving anything.',
      ms: 'Biasanya ya. Kami sambungkan nombor perniagaan anda ke WhatsApp Business Platform (Cloud API Meta), laluan rasmi untuk perniagaan. Kami semak nombor anda bersama sebelum memindahkan apa-apa.',
      zh: '通常可以。我们会把您的商业号码接入 WhatsApp Business Platform（Meta 的 Cloud API），这是企业的正规接入方式。在迁移前会先和您一起确认号码情况。',
      ko: '대부분 가능합니다. 사업용 번호를 Meta의 공식 기업용 경로인 WhatsApp Business Platform(Cloud API)에 연결합니다. 옮기기 전에 번호 상태를 함께 확인합니다.',
    },
  },
  {
    q: {
      en: 'What does Meta charge for messages?',
      ms: 'Berapa caj mesej oleh Meta?',
      zh: 'Meta 的讯息费用怎么算？',
      ko: 'Meta 메시지 요금은 얼마인가요?',
    },
    a: {
      en: 'Replies to customers who message you first are currently free under Meta\'s pricing. Messages you start, such as reminders (about RM 0.06 each in Malaysia) and promotions (about RM 0.35 each), are charged by Meta to your own Meta account. We add nothing on top. Meta sets these rates and can change them.',
      ms: 'Balasan kepada pelanggan yang menghubungi anda dahulu kini percuma mengikut harga Meta. Mesej yang anda mulakan, seperti peringatan (kira-kira RM 0.06 setiap satu di Malaysia) dan promosi (kira-kira RM 0.35 setiap satu), dicaj oleh Meta ke akaun Meta anda sendiri. Kami tidak menambah apa-apa. Kadar ini ditetapkan oleh Meta dan boleh berubah.',
      zh: '客人先发讯息、您回复的对话，按 Meta 目前的收费是免费的。由您主动发送的讯息，例如提醒（马来西亚每则约 RM 0.06）和促销（每则约 RM 0.35），由 Meta 直接向您自己的 Meta 账户收费，我们不加价。费率由 Meta 制定，可能调整。',
      ko: '고객이 먼저 보낸 메시지에 답하는 것은 현재 Meta 요금 기준으로 무료입니다. 예약 알림(말레이시아 기준 건당 약 RM 0.06)이나 프로모션(건당 약 RM 0.35)처럼 매장이 먼저 보내는 메시지는 Meta가 사장님의 Meta 계정으로 직접 청구합니다. 저희는 수수료를 붙이지 않습니다. 요금은 Meta가 정하며 바뀔 수 있습니다.',
    },
  },
  {
    q: {
      en: 'Do I have to build the chatbot myself?',
      ms: 'Perlukah saya bina chatbot sendiri?',
      zh: '需要我自己搭建聊天机器人吗？',
      ko: '챗봇을 제가 직접 만들어야 하나요?',
    },
    a: {
      en: 'No. Send us your price list, opening hours and staff off-days on WhatsApp. We set up the assistant and your Google Sheet, then test it with you before it talks to customers.',
      ms: 'Tidak. Hantar senarai harga, waktu operasi dan hari cuti staf melalui WhatsApp. Kami sediakan pembantu dan Google Sheet anda, kemudian uji bersama anda sebelum ia bercakap dengan pelanggan.',
      zh: '不需要。用 WhatsApp 发给我们价目表、营业时间和员工休假日，我们会设置好助理和您的 Google 表格，并先和您一起测试，再正式回复客人。',
      ko: '아니요. 가격표, 영업시간, 직원 휴무일을 WhatsApp으로 보내 주시면 저희가 AI와 구글 시트를 세팅하고, 손님 응대 전에 사장님과 함께 테스트합니다.',
    },
  },
  {
    q: {
      en: 'What if the AI gets something wrong?',
      ms: 'Bagaimana jika AI tersilap?',
      zh: '如果 AI 回答错了怎么办？',
      ko: 'AI가 잘못 답하면 어떡하나요?',
    },
    a: {
      en: 'It only answers from the information you gave us. Anything it is unsure about, plus health, refund and complaint questions, goes to you or your staff. You can take over any chat at any time.',
      ms: 'Ia hanya menjawab berdasarkan maklumat yang anda berikan. Apa-apa yang ia tidak pasti, termasuk soalan kesihatan, bayaran balik dan aduan, akan diserahkan kepada anda atau staf. Anda boleh ambil alih mana-mana perbualan pada bila-bila masa.',
      zh: '它只根据您提供的资料回答。不确定的问题，以及健康、退款和投诉类问题，都会转给您或员工处理。您随时可以接手任何对话。',
      ko: '사장님이 주신 정보 안에서만 답합니다. 확실하지 않은 내용과 건강·환불·불만 관련 질문은 사장님이나 직원에게 넘깁니다. 어떤 대화든 언제든 직접 이어받을 수 있습니다.',
    },
  },
  {
    q: {
      en: 'Can I cancel after the free trial?',
      ms: 'Bolehkah saya batal selepas percubaan percuma?',
      zh: '试用结束后可以取消吗？',
      ko: '무료 체험 후 해지할 수 있나요?',
    },
    a: {
      en: 'Yes. There is no lock-in contract and no cancellation fee. Send us a WhatsApp message to cancel. Your customer list stays in your own Google Sheet.',
      ms: 'Ya. Tiada kontrak terikat dan tiada caj pembatalan. Hantar mesej WhatsApp kepada kami untuk membatalkan. Senarai pelanggan kekal dalam Google Sheet anda sendiri.',
      zh: '可以。没有绑约，也没有取消费用。发一条 WhatsApp 讯息给我们即可取消。客户名单一直保存在您自己的 Google 表格里。',
      ko: '네. 약정도 해지 수수료도 없습니다. WhatsApp 메시지 한 통이면 해지됩니다. 고객 명단은 사장님 구글 시트에 그대로 남습니다.',
    },
  },
  {
    q: {
      en: 'How does the RM 100 website work?',
      ms: 'Bagaimana laman web RM 100 berfungsi?',
      zh: 'RM 100 的网站是怎么运作的？',
      ko: 'RM 100 홈페이지는 어떻게 운영되나요?',
    },
    a: {
      en: 'We build a mobile-friendly page for your shop with your team, photos and prices. Prices come from the same Google Sheet the assistant reads, so when you change a price, the website and WhatsApp replies change together.',
      ms: 'Kami bina laman mesra telefon untuk kedai anda dengan pasukan, gambar dan harga. Harga diambil daripada Google Sheet yang sama dibaca oleh pembantu, jadi bila anda ubah harga, laman web dan balasan WhatsApp berubah serentak.',
      zh: '我们为您的店做一个适合手机浏览的网页，展示团队、照片和价格。价格与助理读取的是同一张 Google 表格，所以您改一次价格，网站和 WhatsApp 回复会一起更新。',
      ko: '팀 소개·사진·가격이 담긴 모바일용 매장 페이지를 만들어 드립니다. 가격은 AI가 읽는 구글 시트와 같은 곳에서 가져오므로, 가격을 한 번 바꾸면 홈페이지와 WhatsApp 답변이 함께 바뀝니다.',
    },
  },
];
