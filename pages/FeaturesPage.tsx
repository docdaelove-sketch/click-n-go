import React from 'react';
import { Lang, RoutePath, Tx } from './data';
import { t } from './i18n';
import { NavLink, PageIntro, btnPrimary, btnSecondary } from '../components/site/ui';

type Group = { title: Tx; items: { name: Tx; body: Tx; plan: 'Starter' | 'Pro' | 'Scale' }[] };

const C = {
  title: { en: 'What Click \'n GO does', ms: 'Apa yang Click \'n GO lakukan', zh: 'Click \'n GO 能做什么', ko: 'Click \'n GO가 하는 일' },
  lead: {
    en: 'Only the jobs that cost a service shop time or money. Each one notes the plan it starts in.',
    ms: 'Hanya kerja yang memakan masa atau wang kedai servis. Setiap satu dinyatakan pelan permulaannya.',
    zh: '只做会耗费服务型商家时间或金钱的工作。每项都标明从哪个方案开始提供。',
    ko: '서비스 매장의 시간과 돈을 잡아먹는 일만 골랐습니다. 각 기능이 어느 요금제부터 포함되는지 표시했습니다.',
  },
  from: { en: 'From', ms: 'Dari', zh: '起始方案', ko: '포함 요금제' },
  siteTitle: {
    en: 'One Google Sheet for your website and your WhatsApp replies',
    ms: 'Satu Google Sheet untuk laman web dan balasan WhatsApp anda',
    zh: '一张 Google 表格，同时管理网站和 WhatsApp 回复',
    ko: '구글 시트 하나로 홈페이지와 WhatsApp 답변을 함께',
  },
  siteBody: {
    en: 'Add a simple shop website for RM 100 a month (included in Scale). It shows your team, photos and prices. Change a price in your Google Sheet and both the website and the assistant use the new price within minutes.',
    ms: 'Tambah laman web kedai ringkas dengan RM 100 sebulan (termasuk dalam Scale). Ia memaparkan pasukan, gambar dan harga anda. Ubah harga dalam Google Sheet dan laman web serta pembantu akan guna harga baharu dalam beberapa minit.',
    zh: '每月加 RM 100 即可拥有简单的商店网站（Scale 方案已包含），展示团队、照片和价格。在 Google 表格里改价格，几分钟内网站和助理都会用新价格。',
    ko: '월 RM 100을 추가하면 간단한 매장 홈페이지를 드립니다(Scale 요금제는 포함). 팀, 사진, 가격을 보여 주며, 구글 시트에서 가격을 바꾸면 몇 분 안에 홈페이지와 AI 답변에 함께 반영됩니다.',
  },
  siteSample: { en: 'See a sample shop website', ms: 'Lihat contoh laman web kedai', zh: '查看商店网站示例', ko: '매장 홈페이지 샘플 보기' },
  cta: { en: 'Start 15-day free trial', ms: 'Mula percubaan percuma 15 hari', zh: '开始15天免费试用', ko: '15일 무료 체험 시작' },
};

const GROUPS: Group[] = [
  {
    title: { en: 'Answering customers', ms: 'Menjawab pelanggan', zh: '回复客人', ko: '손님 응대' },
    items: [
      {
        plan: 'Starter',
        name: { en: 'Replies in four languages', ms: 'Balasan dalam empat bahasa', zh: '四种语言回复', ko: '4개 언어 응답' },
        body: {
          en: 'English, Bahasa Melayu, Chinese and Korean, including the mixed Manglish your customers actually type. Answers come only from your own price list and FAQs.',
          ms: 'BI, BM, Cina dan Korea, termasuk Manglish yang memang ditaip pelanggan. Jawapan hanya daripada senarai harga dan soalan lazim anda.',
          zh: '英文、马来文、中文和韩文，也看得懂客人常打的“Manglish”。答案只来自您的价目表和常见问题。',
          ko: '영어·말레이어·중국어·한국어는 물론 손님들이 실제로 쓰는 맹글리시도 알아듣습니다. 답은 사장님 가격표와 FAQ에서만 나옵니다.',
        },
      },
      {
        plan: 'Starter',
        name: { en: 'Hands over to a person', ms: 'Serahkan kepada manusia', zh: '转交真人', ko: '사람에게 넘기기' },
        body: {
          en: 'Health, refunds, complaints and custom quotes are passed to you with a short note instead of guessed. You can take over any chat.',
          ms: 'Soalan kesihatan, bayaran balik, aduan dan sebut harga khas diserahkan kepada anda dengan nota ringkas, bukan diteka. Anda boleh ambil alih mana-mana perbualan.',
          zh: '健康、退款、投诉和特别报价不会乱答，而是附上说明转给您。任何对话都能随时接手。',
          ko: '건강·환불·불만·맞춤 견적은 추측하지 않고 메모와 함께 사장님께 넘깁니다. 어떤 대화든 직접 이어받을 수 있습니다.',
        },
      },
      {
        plan: 'Pro',
        name: { en: 'Shared inbox', ms: 'Peti masuk bersama', zh: '共用收件箱', ko: '공유 인박스' },
        body: {
          en: 'Up to five staff can see and reply to the same WhatsApp chats.',
          ms: 'Sehingga lima staf boleh melihat dan membalas perbualan WhatsApp yang sama.',
          zh: '最多五位员工可以查看并回复同一组 WhatsApp 对话。',
          ko: '직원 최대 5명이 같은 WhatsApp 대화를 보고 답할 수 있습니다.',
        },
      },
    ],
  },
  {
    title: { en: 'Bookings and deposits', ms: 'Tempahan dan deposit', zh: '预约与订金', ko: '예약과 예약금' },
    items: [
      {
        plan: 'Starter',
        name: { en: 'Calendar booking by staff and service length', ms: 'Tempahan kalendar ikut staf dan tempoh servis', zh: '按员工与服务时长预约', ko: '담당자·시술 시간별 캘린더 예약' },
        body: {
          en: 'Knows a cut takes an hour and a perm takes three, and who is off on Wednesday. Bookings go into your Google Calendar.',
          ms: 'Tahu potong rambut ambil sejam dan perm ambil tiga jam, dan siapa cuti hari Rabu. Tempahan masuk ke Google Calendar anda.',
          zh: '知道剪发一小时、烫发三小时，也知道谁星期三休息。预约会写进您的 Google 日历。',
          ko: '커트는 1시간, 펌은 3시간, 수요일엔 누가 쉬는지 알고 예약합니다. 예약은 구글 캘린더에 들어갑니다.',
        },
      },
      {
        plan: 'Pro',
        name: { en: 'DuitNow deposits', ms: 'Deposit DuitNow', zh: 'DuitNow 订金', ko: 'DuitNow 예약금' },
        body: {
          en: 'Sends your DuitNow QR for long or expensive services, reads the receipt photo, and flags the booking for you to confirm.',
          ms: 'Hantar QR DuitNow anda untuk servis yang lama atau mahal, baca gambar resit, dan tandakan tempahan untuk anda sahkan.',
          zh: '长时间或高价服务会发送您的 DuitNow 二维码，读取收据照片，并标记给您确认。',
          ko: '길거나 비싼 시술은 DuitNow QR을 보내고, 영수증 사진을 읽어 사장님이 확인하도록 표시합니다.',
        },
      },
      {
        plan: 'Pro',
        name: { en: 'Reminder the day before', ms: 'Peringatan sehari sebelum', zh: '前一天提醒', ko: '전날 알림' },
        body: {
          en: 'Customers confirm or reschedule, so you can refill the slot instead of waiting for someone who will not come.',
          ms: 'Pelanggan sahkan atau tukar masa, jadi anda boleh isi semula slot dan tidak menunggu orang yang tidak datang.',
          zh: '客人可以确认或改期，您就能及时补上空档，不用白等。',
          ko: '손님이 확정하거나 일정을 바꾸니, 오지 않을 손님을 기다리는 대신 빈자리를 다시 채울 수 있습니다.',
        },
      },
    ],
  },
  {
    title: { en: 'Keeping customers coming back', ms: 'Memastikan pelanggan kembali', zh: '让客人再回来', ko: '단골 만들기' },
    items: [
      {
        plan: 'Starter',
        name: { en: 'Customer list in your Google Sheet', ms: 'Senarai pelanggan dalam Google Sheet anda', zh: '客户名单存在您的 Google 表格', ko: '고객 명단을 구글 시트에' },
        body: {
          en: 'Name, number and service history are saved to a sheet in your own Google account. It stays yours if you leave.',
          ms: 'Nama, nombor dan sejarah servis disimpan dalam sheet di akaun Google anda sendiri. Ia kekal milik anda jika anda berhenti.',
          zh: '姓名、电话和消费记录保存在您自己的 Google 账户中。就算停止使用，资料仍归您所有。',
          ko: '이름, 번호, 시술 이력이 사장님 구글 계정의 시트에 저장됩니다. 해지해도 그대로 사장님 것입니다.',
        },
      },
      {
        plan: 'Pro',
        name: { en: 'Google review requests', ms: 'Permintaan ulasan Google', zh: '邀请 Google 评价', ko: '구글 리뷰 요청' },
        body: {
          en: 'After a visit, asks the customer how it went and sends your Google review link.',
          ms: 'Selepas lawatan, tanya pelanggan bagaimana pengalaman mereka dan hantar pautan ulasan Google anda.',
          zh: '客人到店后，询问体验如何，并发送您的 Google 评价链接。',
          ko: '방문 후 만족도를 묻고 구글 리뷰 링크를 보냅니다.',
        },
      },
      {
        plan: 'Pro',
        name: { en: 'Nightly summary', ms: 'Ringkasan setiap malam', zh: '每晚摘要', ko: '매일 밤 요약' },
        body: {
          en: "A short WhatsApp message each night with tomorrow's bookings, expected takings and the questions customers asked most.",
          ms: 'Mesej WhatsApp ringkas setiap malam dengan tempahan esok, anggaran hasil dan soalan yang paling kerap ditanya.',
          zh: '每晚一则简短的 WhatsApp 讯息：明天的预约、预计营收和客人最常问的问题。',
          ko: '매일 밤 내일 예약, 예상 매출, 많이 받은 질문을 짧은 WhatsApp 메시지로 보내 드립니다.',
        },
      },
      {
        plan: 'Scale',
        name: { en: 'Promotions to customers who said yes', ms: 'Promosi kepada pelanggan yang bersetuju', zh: '向同意接收的客人发送优惠', ko: '수신 동의 고객 대상 프로모션' },
        body: {
          en: 'Birthday messages and offers go only to customers who opted in, and anyone can reply STOP.',
          ms: 'Ucapan hari jadi dan tawaran hanya dihantar kepada pelanggan yang bersetuju, dan sesiapa boleh balas STOP.',
          zh: '生日祝福和优惠只发给已同意的客人，任何人回复 STOP 即可退订。',
          ko: '생일 메시지와 혜택은 동의한 손님에게만 보내며, 누구든 STOP으로 수신 거부할 수 있습니다.',
        },
      },
    ],
  },
];

export function FeaturesPage({ lang, navigate }: { lang: Lang; navigate: (path: RoutePath) => void }) {
  return (
    <>
      <PageIntro title={t(lang, C.title)} lead={t(lang, C.lead)} />

      <div className="mx-auto max-w-6xl px-5 py-16">
        {GROUPS.map((g) => (
          <section key={g.title.en} className="mb-14 grid gap-6 lg:grid-cols-[1fr_2.2fr] lg:gap-12">
            <h2 className="text-2xl font-extrabold tracking-[-0.02em]">{t(lang, g.title)}</h2>
            <ul className="border-t-2 border-ink">
              {g.items.map((it) => (
                <li key={it.name.en} className="border-b border-line py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-bold">{t(lang, it.name)}</h3>
                    <span className="text-sm text-ink-soft">
                      {t(lang, C.from)} {it.plan}
                    </span>
                  </div>
                  <p className="mt-2 leading-relaxed text-ink-soft">{t(lang, it.body)}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t(lang, C.siteTitle)}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{t(lang, C.siteBody)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <NavLink to="/contact" navigate={navigate} className={btnPrimary}>
              {t(lang, C.cta)}
            </NavLink>
            <NavLink to="/salon-demo" navigate={navigate} className={btnSecondary}>
              {t(lang, C.siteSample)}
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
