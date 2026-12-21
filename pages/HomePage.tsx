import React from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { INDUSTRIES, LEGAL_INFO, Lang, RoutePath, waLink } from './data';
import { t } from './i18n';
import { ChatDemo } from '../components/site/ChatDemo';
import { NavLink, btnPrimary, btnSecondary } from '../components/site/ui';

const C = {
  h1: {
    en: 'Your shop closes at 9. Your WhatsApp keeps taking bookings.',
    ms: 'Kedai tutup pukul 9. WhatsApp anda terus terima tempahan.',
    zh: '店九点打烊，WhatsApp 照样接预约。',
    ko: '가게는 9시에 닫아도 WhatsApp 예약은 계속 받습니다.',
  },
  lead: {
    en: "Click 'n GO answers your customers on WhatsApp in their own language, books them into your calendar and asks for a DuitNow deposit. Send us your price list and we set it all up for you.",
    ms: "Click 'n GO menjawab pelanggan anda di WhatsApp dalam bahasa mereka, memasukkan tempahan ke kalendar anda dan meminta deposit DuitNow. Hantar senarai harga anda, kami sediakan semuanya.",
    zh: "Click 'n GO 用客人自己的语言在 WhatsApp 上回复，把预约写进您的日历，并请客人付 DuitNow 订金。把价目表发给我们，其余由我们设置。",
    ko: "Click 'n GO가 손님의 언어로 WhatsApp에 답하고, 캘린더에 예약을 넣고, DuitNow 예약금까지 요청합니다. 가격표만 보내 주시면 세팅은 저희가 다 합니다.",
  },
  ctaTrial: { en: 'Start 15-day free trial', ms: 'Mula percubaan percuma 15 hari', zh: '开始15天免费试用', ko: '15일 무료 체험 시작' },
  ctaChat: { en: 'Message us on WhatsApp', ms: 'Mesej kami di WhatsApp', zh: '在 WhatsApp 联系我们', ko: 'WhatsApp으로 문의' },
  facts: [
    { en: 'Free for 15 days', ms: 'Percuma 15 hari', zh: '免费试用15天', ko: '15일 무료' },
    { en: 'No contract, cancel by WhatsApp', ms: 'Tiada kontrak, batal melalui WhatsApp', zh: '不绑约，WhatsApp 一句话即可取消', ko: '약정 없음, WhatsApp으로 해지' },
    { en: 'From RM 149 a month', ms: 'Dari RM 149 sebulan', zh: '每月 RM 149 起', ko: '월 RM 149부터' },
  ],
  demoHint: {
    en: 'This is a real AI demo. Ask it something the way your customers would.',
    ms: 'Ini demo AI sebenar. Tanya seperti pelanggan anda bertanya.',
    zh: '这是真实的 AI 演示，像您的客人那样问问看。',
    ko: '실제 AI 데모입니다. 손님처럼 질문해 보세요.',
  },

  handlesTitle: {
    en: 'What it handles while you are busy',
    ms: 'Apa yang diuruskan semasa anda sibuk',
    zh: '您忙的时候，它帮您处理这些',
    ko: '사장님이 바쁠 때 대신 처리하는 일',
  },
  handles: [
    {
      ask: { en: 'Price, location, parking, opening hours', ms: 'Harga, lokasi, parkir, waktu buka', zh: '价格、地址、停车、营业时间', ko: '가격, 위치, 주차, 영업시간' },
      does: {
        en: 'Answered straight away from your own price list, in English, BM, Chinese or Korean.',
        ms: 'Dijawab serta-merta daripada senarai harga anda, dalam BI, BM, Cina atau Korea.',
        zh: '根据您的价目表立即回复，可用英文、马来文、中文或韩文。',
        ko: '사장님 가격표를 바탕으로 영어·말레이어·중국어·한국어로 바로 답합니다.',
      },
    },
    {
      ask: { en: '"Can I book Saturday 3pm?"', ms: '"Boleh tempah Sabtu 3 petang?"', zh: '“星期六下午3点可以预约吗？”', ko: '"토요일 3시 예약 돼요?"' },
      does: {
        en: 'Checks which staff are working and how long the service takes, then puts the booking in your Google Calendar.',
        ms: 'Semak staf yang bertugas dan tempoh servis, kemudian masukkan tempahan ke Google Calendar anda.',
        zh: '确认当天上班的员工和服务时长，再把预约写进您的 Google 日历。',
        ko: '근무 중인 직원과 시술 시간을 확인한 뒤 구글 캘린더에 예약을 넣습니다.',
      },
    },
    {
      ask: { en: 'Deposits for long services', ms: 'Deposit untuk servis yang lama', zh: '长时间服务的订金', ko: '긴 시술의 예약금' },
      does: {
        en: 'Sends your DuitNow QR, reads the receipt the customer sends back, and flags it for you to confirm.',
        ms: 'Hantar QR DuitNow anda, baca resit yang dihantar pelanggan, dan tandakan untuk anda sahkan.',
        zh: '发送您的 DuitNow 二维码，读取客人回传的收据，并标记给您确认。',
        ko: 'DuitNow QR을 보내고, 손님이 보낸 영수증을 읽어 사장님이 확인하도록 표시합니다.',
      },
    },
    {
      ask: { en: 'The day before the booking', ms: 'Sehari sebelum tempahan', zh: '预约前一天', ko: '예약 전날' },
      does: {
        en: 'Reminds the customer and lets them reschedule, so the slot is not wasted.',
        ms: 'Ingatkan pelanggan dan beri pilihan tukar masa, supaya slot tidak terbuang.',
        zh: '提醒客人，并让他们改期，避免空档浪费。',
        ko: '손님에게 알림을 보내고 일정 변경도 받아서 빈 시간이 생기지 않게 합니다.',
      },
    },
    {
      ask: { en: 'Questions it should not answer', ms: 'Soalan yang tidak patut dijawabnya', zh: '不该由它回答的问题', ko: 'AI가 답하면 안 되는 질문' },
      does: {
        en: 'Health, refunds, complaints or anything unclear goes to you with a short note. You can take over any chat.',
        ms: 'Soalan kesihatan, bayaran balik, aduan atau yang tidak jelas diserahkan kepada anda dengan nota ringkas. Anda boleh ambil alih mana-mana perbualan.',
        zh: '健康、退款、投诉或不明确的问题，会附上简短说明转给您。任何对话您都可以随时接手。',
        ko: '건강·환불·불만이나 애매한 질문은 짧은 메모와 함께 사장님께 넘깁니다. 어떤 대화든 직접 이어받을 수 있습니다.',
      },
    },
  ],
  handlesMore: { en: 'See everything it does', ms: 'Lihat semua fungsinya', zh: '查看全部功能', ko: '전체 기능 보기' },

  stepsTitle: { en: 'How you get started', ms: 'Cara bermula', zh: '如何开始', ko: '시작하는 방법' },
  steps: [
    {
      title: { en: 'Send us your details', ms: 'Hantar maklumat anda', zh: '把资料发给我们', ko: '매장 정보 보내기' },
      body: {
        en: 'Your price list, opening hours, staff off-days and DuitNow QR, by WhatsApp. A photo is fine.',
        ms: 'Senarai harga, waktu buka, hari cuti staf dan QR DuitNow melalui WhatsApp. Gambar pun boleh.',
        zh: '用 WhatsApp 发来价目表、营业时间、员工休假日和 DuitNow 二维码，拍照也可以。',
        ko: '가격표, 영업시간, 직원 휴무일, DuitNow QR을 WhatsApp으로 보내 주세요. 사진도 괜찮습니다.',
      },
    },
    {
      title: { en: 'We set it up and test it with you', ms: 'Kami sediakan dan uji bersama anda', zh: '我们设置并和您一起测试', ko: '세팅 후 함께 테스트' },
      body: {
        en: 'Usually within a day. You chat with your assistant first and tell us what to change before customers see it.',
        ms: 'Biasanya dalam sehari. Anda berbual dengan pembantu dahulu dan beritahu kami apa yang perlu diubah sebelum pelanggan melihatnya.',
        zh: '通常一天内完成。您先和助理聊聊，告诉我们哪里要改，再让客人使用。',
        ko: '보통 하루 안에 끝납니다. 손님이 보기 전에 사장님이 먼저 대화해 보고 고칠 점을 알려 주세요.',
      },
    },
    {
      title: { en: 'Use it free for 15 days', ms: 'Guna percuma 15 hari', zh: '免费使用15天', ko: '15일 무료 사용' },
      body: {
        en: 'See the bookings it brings in. Keep it only if it is worth it to you.',
        ms: 'Lihat tempahan yang dibawanya. Teruskan hanya jika berbaloi untuk anda.',
        zh: '看看它带来多少预约，觉得值得再继续。',
        ko: '실제로 들어오는 예약을 보고, 가치가 있을 때만 계속 쓰세요.',
      },
    },
  ],

  trustTitle: { en: 'A small team you can message directly', ms: 'Pasukan kecil yang boleh anda mesej terus', zh: '一个可以直接联系的小团队', ko: '직접 연락할 수 있는 작은 팀' },
  trustLead: {
    en: "Click 'n GO is new, and we would rather tell you that than show you made-up reviews. We set up every shop ourselves, and you reach a real person on the same WhatsApp number your setup starts on.",
    ms: "Click 'n GO masih baharu, dan kami lebih suka berterus terang daripada menunjukkan ulasan rekaan. Kami sediakan setiap kedai sendiri, dan anda boleh hubungi orang sebenar di nombor WhatsApp yang sama.",
    zh: "Click 'n GO 刚刚起步，我们宁愿坦白告诉您，也不会编造评价。每家店都由我们亲自设置，您随时可以在同一个 WhatsApp 号码联系到真人。",
    ko: "Click 'n GO는 이제 막 시작한 서비스입니다. 지어낸 후기를 보여 드리기보다 솔직하게 말씀드리고 싶습니다. 모든 매장은 저희가 직접 세팅하며, 같은 WhatsApp 번호로 언제든 사람과 연락할 수 있습니다.",
  },
  promises: [
    {
      en: 'Your customer list lives in a Google Sheet in your own account.',
      ms: 'Senarai pelanggan disimpan dalam Google Sheet di akaun anda sendiri.',
      zh: '客户名单存在您自己账户里的 Google 表格。',
      ko: '고객 명단은 사장님 계정의 구글 시트에 저장됩니다.',
    },
    {
      en: "Meta's message fees go to your own Meta account. We add nothing on top.",
      ms: 'Caj mesej Meta dibilkan ke akaun Meta anda sendiri. Kami tidak menambah apa-apa.',
      zh: 'Meta 的讯息费用直接计入您自己的 Meta 账户，我们不加价。',
      ko: 'Meta 메시지 요금은 사장님 Meta 계정으로 직접 청구되며, 저희는 수수료를 붙이지 않습니다.',
    },
    {
      en: 'Cancel any time with one WhatsApp message. No contract.',
      ms: 'Batal bila-bila masa dengan satu mesej WhatsApp. Tiada kontrak.',
      zh: '一条 WhatsApp 讯息即可随时取消，不绑约。',
      ko: 'WhatsApp 메시지 한 통으로 언제든 해지. 약정 없음.',
    },
    {
      en: 'Customer data handled under Malaysia\'s PDPA. Read our privacy policy.',
      ms: 'Data pelanggan diurus mengikut PDPA Malaysia. Baca dasar privasi kami.',
      zh: '客户资料按照马来西亚个人资料保护法（PDPA）处理，详见隐私政策。',
      ko: '고객 정보는 말레이시아 개인정보보호법(PDPA)에 따라 처리합니다. 개인정보처리방침을 확인하세요.',
    },
  ],
  operatedBy: { en: 'Operated by', ms: 'Dikendalikan oleh', zh: '运营方', ko: '운영사' },
  aboutLink: { en: 'More about us', ms: 'Lagi tentang kami', zh: '更多关于我们', ko: '회사 소개 더 보기' },

  foundingTitle: { en: 'Looking for our first 10 shops', ms: 'Mencari 10 kedai pertama kami', zh: '招募首批10家合作商家', ko: '첫 10개 매장을 찾습니다' },
  foundingBody: {
    en: 'Founding shops are set up personally by us and help decide what we build next. With your permission, your results become the first story on this page.',
    ms: 'Kedai pengasas disediakan sendiri oleh kami dan membantu menentukan apa yang kami bina seterusnya. Dengan izin anda, hasil anda menjadi kisah pertama di halaman ini.',
    zh: '首批合作商家由我们亲自设置，并参与决定接下来的功能。经您同意后，您的成果将成为本页的第一个案例。',
    ko: '첫 매장들은 저희가 직접 세팅해 드리고, 다음에 만들 기능도 함께 정합니다. 동의해 주시면 그 결과가 이 페이지의 첫 번째 사례가 됩니다.',
  },
  foundingSlot: { en: 'Your shop could be here', ms: 'Kedai anda boleh berada di sini', zh: '这里可以是您的店', ko: '이 자리에 사장님 매장이' },
  foundingCta: { en: 'Apply as a founding shop', ms: 'Mohon sebagai kedai pengasas', zh: '申请成为首批商家', ko: '첫 매장 신청하기' },

  industriesTitle: { en: 'Made for shops that run on appointments', ms: 'Dibina untuk kedai yang bergantung pada temujanji', zh: '为靠预约经营的商家而设计', ko: '예약으로 운영되는 매장을 위해' },
  industriesMore: { en: 'See examples for each industry', ms: 'Lihat contoh untuk setiap industri', zh: '查看各行业示例', ko: '업종별 예시 보기' },

  priceTitle: { en: 'From RM 149 a month, AI included', ms: 'Dari RM 149 sebulan, AI termasuk', zh: '每月 RM 149 起，含 AI', ko: '월 RM 149부터, AI 포함' },
  priceBody: {
    en: 'Similar WhatsApp tools in Malaysia list from about RM 449 to RM 599 a month, and most leave the setup to you.',
    ms: 'Alat WhatsApp serupa di Malaysia bermula sekitar RM 449 hingga RM 599 sebulan, dan kebanyakannya biarkan anda menyediakan sendiri.',
    zh: '马来西亚同类 WhatsApp 工具标价约每月 RM 449 至 RM 599，而且大多要您自己设置。',
    ko: '말레이시아의 비슷한 WhatsApp 서비스는 월 RM 449~599 수준이고, 대부분 세팅을 직접 해야 합니다.',
  },
  pricingLink: { en: 'See plans', ms: 'Lihat pelan', zh: '查看方案', ko: '요금제 보기' },
  compareLink: { en: 'How we compared', ms: 'Cara kami membandingkan', zh: '我们如何比较', ko: '비교 기준 보기' },
};

export function HomePage({ lang, navigate }: { lang: Lang; navigate: (path: RoutePath) => void }) {
  return (
    <>
      {/* Hero: the promise on the left, a working demo on the right */}
      <section className="overflow-hidden bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1fr_380px] lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <h1 className="text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-6xl lg:text-[4.1rem]">
              {t(lang, C.h1)}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{t(lang, C.lead)}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <NavLink to="/contact" navigate={navigate} className={btnPrimary}>
                {t(lang, C.ctaTrial)}
              </NavLink>
              <a href={waLink()} target="_blank" rel="noopener" className={btnSecondary}>
                <MessageCircle className="h-5 w-5" />
                {t(lang, C.ctaChat)}
              </a>
            </div>
            <ul className="mt-8 flex flex-col gap-2 text-[15px] font-medium sm:flex-row sm:flex-wrap sm:gap-x-6">
              {C.facts.map((f) => (
                <li key={f.en} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-pandan" strokeWidth={3} />
                  {t(lang, f)}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center lg:items-start">
            <p className="mb-4 max-w-[380px] text-sm font-semibold text-ink-soft">{t(lang, C.demoHint)}</p>
            <ChatDemo lang={lang} />
          </div>
        </div>
      </section>

      {/* What it handles: customer situation on the left, what happens on the right */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t(lang, C.handlesTitle)}</h2>
        <dl className="mt-10 border-t-2 border-ink">
          {C.handles.map((h) => (
            <div key={h.ask.en} className="grid gap-2 border-b border-line py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
              <dt className="text-lg font-bold">{t(lang, h.ask)}</dt>
              <dd className="text-[17px] leading-relaxed text-ink-soft">{t(lang, h.does)}</dd>
            </div>
          ))}
        </dl>
        <NavLink to="/features" navigate={navigate} className="mt-8 inline-block font-bold text-pandan-dark underline decoration-2 underline-offset-4 hover:text-ink">
          {t(lang, C.handlesMore)}
        </NavLink>
      </section>

      {/* Getting started: a real sequence, so it is numbered */}
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t(lang, C.stepsTitle)}</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {C.steps.map((s, i) => (
              <li key={s.title.en}>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-lg font-extrabold text-kaya">{i + 1}</div>
                <h3 className="mt-4 text-xl font-bold">{t(lang, s.title)}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{t(lang, s.body)}</p>
              </li>
            ))}
          </ol>
          <NavLink to="/contact" navigate={navigate} className={`${btnPrimary} mt-10`}>
            {t(lang, C.ctaTrial)}
          </NavLink>
        </div>
      </section>

      {/* Who is behind it */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t(lang, C.trustTitle)}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{t(lang, C.trustLead)}</p>
            <ul className="mt-8 space-y-4">
              {C.promises.map((p, i) => (
                <li key={p.en} className="flex gap-3 text-[17px]">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-pandan" strokeWidth={3} />
                  {i === 3 ? (
                    <NavLink to="/privacy" navigate={navigate} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink">
                      {t(lang, p)}
                    </NavLink>
                  ) : (
                    <span>{t(lang, p)}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start rounded-2xl bg-ink p-7 text-white">
            <div className="text-sm text-white/70">{t(lang, C.operatedBy)}</div>
            <div className="mt-1 text-xl font-bold">{LEGAL_INFO.companyName}</div>
            <div className="mt-1 text-sm text-white/70">
              {LEGAL_INFO.entityType}, {LEGAL_INFO.regLabel} {LEGAL_INFO.regNo}
            </div>
            <div className="mt-6 space-y-1 text-[15px]">
              <div>
                WhatsApp{' '}
                <a href={waLink()} target="_blank" rel="noopener" className="font-semibold text-kaya underline-offset-4 hover:underline">
                  {LEGAL_INFO.whatsappDisplay}
                </a>
              </div>
              <div>
                Email{' '}
                <a href={`mailto:${LEGAL_INFO.email}`} className="font-semibold text-kaya underline-offset-4 hover:underline">
                  {LEGAL_INFO.email}
                </a>
              </div>
            </div>
            <NavLink to="/about" navigate={navigate} className="mt-6 inline-block font-bold underline decoration-kaya decoration-2 underline-offset-4">
              {t(lang, C.aboutLink)}
            </NavLink>
          </aside>
        </div>
      </section>

      {/* Founding shops: the honest slot where reviews will go */}
      <section className="bg-kaya-soft">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t(lang, C.foundingTitle)}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{t(lang, C.foundingBody)}</p>
            <NavLink to="/contact" navigate={navigate} className={`${btnPrimary} mt-8`}>
              {t(lang, C.foundingCta)}
            </NavLink>
          </div>
          <div className="grid grid-cols-2 gap-3" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex aspect-[4/3] items-center justify-center rounded-xl border-2 border-dashed border-ink/25 p-4 text-center text-sm font-semibold text-ink/55">
                {i === 0 ? t(lang, C.foundingSlot) : ''}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t(lang, C.industriesTitle)}</h2>
        <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
          {INDUSTRIES.map((ind) => (
            <li key={ind.id} className="border-b border-line py-4">
              <div className="font-bold">{t(lang, ind.title)}</div>
              <div className="mt-1 text-ink-soft">{t(lang, ind.asks)}</div>
            </li>
          ))}
        </ul>
        <NavLink to="/solutions" navigate={navigate} className="mt-8 inline-block font-bold text-pandan-dark underline decoration-2 underline-offset-4 hover:text-ink">
          {t(lang, C.industriesMore)}
        </NavLink>
      </section>

      {/* Price */}
      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t(lang, C.priceTitle)}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">{t(lang, C.priceBody)}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <NavLink to="/pricing" navigate={navigate} className="inline-flex items-center justify-center rounded-full bg-kaya px-6 py-3.5 font-bold text-ink hover:bg-white">
              {t(lang, C.pricingLink)}
            </NavLink>
            <NavLink to="/compare" navigate={navigate} className="inline-flex items-center justify-center rounded-full border-2 border-white/60 px-6 py-3 font-bold text-white hover:border-white">
              {t(lang, C.compareLink)}
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
