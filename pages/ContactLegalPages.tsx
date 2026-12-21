import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { INDUSTRIES, LEGAL_INFO, Lang, PRICING_TIERS, Tx, waLink } from './data';
import { t } from './i18n';
import { PageIntro, btnPrimary } from '../components/site/ui';

const CT = {
  title: { en: 'Start your 15-day free trial', ms: 'Mulakan percubaan percuma 15 hari', zh: '开始15天免费试用', ko: '15일 무료 체험 시작하기' },
  lead: {
    en: 'Tell us a little about your shop. The button opens WhatsApp with your details filled in, and a person from our team replies.',
    ms: 'Beritahu sedikit tentang kedai anda. Butang ini membuka WhatsApp dengan maklumat anda siap diisi, dan seorang daripada pasukan kami akan membalas.',
    zh: '简单介绍一下您的店。按下按钮会打开 WhatsApp 并自动填好资料，我们团队的真人会回复您。',
    ko: '매장에 대해 간단히 알려 주세요. 버튼을 누르면 내용이 채워진 WhatsApp이 열리고, 저희 팀원이 직접 답장합니다.',
  },
  shop: { en: 'Shop name', ms: 'Nama kedai', zh: '店名', ko: '매장 이름' },
  shopPh: { en: 'e.g. Lumi Hair Studio', ms: 'cth. Lumi Hair Studio', zh: '例如：Lumi Hair Studio', ko: '예: 루미 헤어 스튜디오' },
  industry: { en: 'Type of shop', ms: 'Jenis kedai', zh: '行业', ko: '업종' },
  other: { en: 'Other', ms: 'Lain-lain', zh: '其他', ko: '기타' },
  plan: { en: 'Plan you are interested in', ms: 'Pelan yang diminati', zh: '有兴趣的方案', ko: '관심 있는 요금제' },
  notSure: { en: 'Not sure yet', ms: 'Belum pasti', zh: '还不确定', ko: '아직 모르겠어요' },
  website: { en: 'I also want a shop website', ms: 'Saya juga mahu laman web kedai', zh: '我也想要商店网站', ko: '매장 홈페이지도 원해요' },
  submit: { en: 'Continue on WhatsApp', ms: 'Teruskan di WhatsApp', zh: '在 WhatsApp 继续', ko: 'WhatsApp으로 계속하기' },
  opened: {
    en: 'WhatsApp should now be open with your message. Press send there to reach us. If nothing opened, message {wa} or email {email}.',
    ms: 'WhatsApp sepatutnya kini terbuka dengan mesej anda. Tekan hantar di sana untuk menghubungi kami. Jika tiada apa-apa dibuka, mesej {wa} atau e-mel {email}.',
    zh: 'WhatsApp 应已打开并填好讯息，请在那里按发送。如果没有打开，请发讯息到 {wa} 或发邮件到 {email}。',
    ko: '메시지가 채워진 WhatsApp이 열렸을 거예요. 거기서 보내기를 눌러 주세요. 열리지 않았다면 {wa}로 메시지하거나 {email}로 메일 주세요.',
  },
  sideTitle: { en: 'What happens next', ms: 'Apa seterusnya', zh: '接下来会怎样', ko: '다음 단계' },
  side: [
    { en: 'We reply on WhatsApp and ask for your price list, hours and staff off-days.', ms: 'Kami balas di WhatsApp dan minta senarai harga, waktu operasi dan hari cuti staf.', zh: '我们会在 WhatsApp 回复，并请您提供价目表、营业时间和员工休假日。', ko: 'WhatsApp으로 답장드리고 가격표, 영업시간, 직원 휴무일을 요청드립니다.' },
    { en: 'We set up your assistant and you test it before customers see it.', ms: 'Kami sediakan pembantu anda dan anda mengujinya sebelum pelanggan melihatnya.', zh: '我们设置好助理，您先测试，再让客人使用。', ko: 'AI를 세팅하면 손님이 보기 전에 사장님이 먼저 테스트합니다.' },
    { en: 'Your 15 free days start when it goes live.', ms: '15 hari percuma bermula apabila ia mula digunakan.', zh: '正式上线后开始计算15天免费期。', ko: '실제로 가동되는 날부터 15일 무료가 시작됩니다.' },
  ],
};

export function ContactPage({ lang }: { lang: Lang }) {
  const [shop, setShop] = useState('');
  const [industry, setIndustry] = useState(INDUSTRIES[0].title.en);
  const [plan, setPlan] = useState('Pro');
  const [site, setSite] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      "Hi Click 'n GO, I'd like to start the 15-day free trial.",
      `Shop: ${shop}`,
      `Type: ${industry}`,
      `Plan: ${plan}${site ? ' + website' : ''}`,
    ].join('\n');
    window.open(waLink(text), '_blank', 'noopener');
    setSent(true);
  };

  const field = 'mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base focus:border-ink focus:outline-none';

  return (
    <>
      <PageIntro title={t(lang, CT.title)} lead={t(lang, CT.lead)} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1.3fr_1fr]">
        <form onSubmit={submit} className="space-y-5">
          <label className="block font-semibold">
            {t(lang, CT.shop)}
            <input required value={shop} onChange={(e) => setShop(e.target.value)} placeholder={t(lang, CT.shopPh)} className={field} />
          </label>
          <label className="block font-semibold">
            {t(lang, CT.industry)}
            <select value={industry} onChange={(e) => setIndustry(e.target.value)} className={field}>
              {INDUSTRIES.map((i) => (
                <option key={i.id} value={i.title.en}>
                  {t(lang, i.title)}
                </option>
              ))}
              <option value="Other">{t(lang, CT.other)}</option>
            </select>
          </label>
          <label className="block font-semibold">
            {t(lang, CT.plan)}
            <select value={plan} onChange={(e) => setPlan(e.target.value)} className={field}>
              {PRICING_TIERS.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} (RM {p.monthlyRM})
                </option>
              ))}
              <option value="Not sure">{t(lang, CT.notSure)}</option>
            </select>
          </label>
          <label className="flex items-center gap-3 font-semibold">
            <input type="checkbox" checked={site} onChange={(e) => setSite(e.target.checked)} className="h-5 w-5 accent-pandan" />
            {t(lang, CT.website)}
          </label>
          <button type="submit" className={btnPrimary}>
            <MessageCircle className="h-5 w-5" />
            {t(lang, CT.submit)}
          </button>
          {sent && (
            <p role="status" className="rounded-xl bg-mist p-4 text-[15px] leading-relaxed">
              {t(lang, CT.opened).replace('{wa}', LEGAL_INFO.whatsappDisplay).replace('{email}', LEGAL_INFO.email)}
            </p>
          )}
        </form>

        <aside className="self-start rounded-2xl bg-mist p-7">
          <h2 className="text-xl font-bold">{t(lang, CT.sideTitle)}</h2>
          <ol className="mt-4 space-y-4">
            {CT.side.map((s, i) => (
              <li key={s.en} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-kaya">{i + 1}</span>
                <span className="leading-relaxed">{t(lang, s)}</span>
              </li>
            ))}
          </ol>
          <div className="mt-7 border-t border-line pt-5 text-[15px]">
            <div>
              WhatsApp{' '}
              <a href={waLink()} target="_blank" rel="noopener" className="font-semibold underline underline-offset-2">
                {LEGAL_INFO.whatsappDisplay}
              </a>
            </div>
            <div className="mt-1">
              Email{' '}
              <a href={`mailto:${LEGAL_INFO.email}`} className="font-semibold underline underline-offset-2">
                {LEGAL_INFO.email}
              </a>
            </div>
            <div className="mt-3 text-sm text-ink-soft">
              {LEGAL_INFO.companyName}, {LEGAL_INFO.regLabel} {LEGAL_INFO.regNo}
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}

const LEGAL_NOTE: Tx = {
  en: '',
  ms: 'Dokumen ini ditulis dalam bahasa Inggeris. Versi bahasa Inggeris yang terpakai.',
  zh: '本文件以英文撰写，以英文版本为准。',
  ko: '이 문서는 영어로 작성되었으며, 영어 원문이 우선합니다.',
};

function LegalShell({ lang, title, meta, children }: { lang: Lang; title: Tx; meta: string; children: React.ReactNode }) {
  const note = t(lang, LEGAL_NOTE);
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-4xl font-extrabold tracking-[-0.03em]">{t(lang, title)}</h1>
        <p className="mt-3 text-sm text-ink-soft">{meta}</p>
        {note && <p className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm">{note}</p>}
        <div lang="en" className="mt-10 space-y-8 text-[16px] leading-relaxed text-ink-soft [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink [&_strong]:text-ink">
          {children}
        </div>
      </div>
    </section>
  );
}

export function PrivacyPolicyPage({ lang }: { lang: Lang }) {
  return (
    <LegalShell
      lang={lang}
      title={{ en: 'Privacy policy', ms: 'Dasar privasi', zh: '隐私政策', ko: '개인정보처리방침' }}
      meta={`Last updated: December 2026. Operated by ${LEGAL_INFO.companyName} (${LEGAL_INFO.regLabel}: ${LEGAL_INFO.regNo}).`}
    >
      <div>
        <h2>1. Entity and contact information</h2>
        <p>
          Click 'n GO ({LEGAL_INFO.domain}) is operated by <strong>{LEGAL_INFO.companyName}</strong> ({LEGAL_INFO.entityType}, {LEGAL_INFO.regLabel}:{' '}
          {LEGAL_INFO.regNo}), located at {LEGAL_INFO.address}. For privacy inquiries, contact us at <strong>{LEGAL_INFO.email}</strong>.
        </p>
      </div>
      <div>
        <h2>2. Data we process</h2>
        <p>
          When businesses use Click 'n GO to automate WhatsApp bookings, we process customer phone numbers, display names, appointment details, and
          opt-in marketing preferences solely to deliver requested booking and FAQ services via Meta's WhatsApp Business Platform (Cloud API). We do
          not store sensitive medical records or credit card numbers.
        </p>
      </div>
      <div>
        <h2>3. Customer ownership and opt-out rights (PDPA)</h2>
        <p>
          Each business retains full ownership of its private customer lead sheet. Outbound promotional or birthday messages are restricted to
          customers who have provided explicit opt-in consent, and every customer may opt out at any time by replying "STOP".
        </p>
      </div>
      <div>
        <h2>4. Data deletion requests</h2>
        <p>
          Any user or business client may request full deletion of their conversation logs or lead records by emailing{' '}
          <strong>{LEGAL_INFO.email}</strong>. Requests are fulfilled within 7 business days.
        </p>
      </div>
    </LegalShell>
  );
}

export function TermsOfServicePage({ lang }: { lang: Lang }) {
  return (
    <LegalShell
      lang={lang}
      title={{ en: 'Terms of service', ms: 'Terma perkhidmatan', zh: '服务条款', ko: '서비스 이용약관' }}
      meta={`Effective date: December 2026. Operated by ${LEGAL_INFO.companyName} (${LEGAL_INFO.regLabel}: ${LEGAL_INFO.regNo}).`}
    >
      <div>
        <h2>1. Scope of service</h2>
        <p>
          {LEGAL_INFO.companyName} provides subscription-based WhatsApp AI automation, Google Calendar booking synchronization, lead logging, and
          optional Google-Sheets powered business websites under the brand Click 'n GO ({LEGAL_INFO.domain}).
        </p>
      </div>
      <div>
        <h2>2. Subscription, trial and Meta pass-through fees</h2>
        <p>
          New clients receive a 15-day free trial. Subscription plans (Starter RM 149/mo, Pro RM 249/mo, Scale RM 399/mo, optional Website Add-on
          +RM 100/mo) may be cancelled at any time with no cancellation fees. Meta's WhatsApp message charges (for example utility reminders and
          marketing messages) are billed directly by Meta to the client's registered payment method with no markup.
        </p>
      </div>
      <div>
        <h2>3. Acceptable use and anti-spam compliance</h2>
        <p>
          Clients agree to comply with Meta's WhatsApp Business Messaging Policy and Malaysian PDPA regulations. Unsolicited spam or illegal content
          is strictly prohibited and may result in immediate suspension.
        </p>
      </div>
      <div>
        <h2>4. Contact</h2>
        <p>
          Operated by <strong>{LEGAL_INFO.companyName}</strong> ({LEGAL_INFO.entityType}, {LEGAL_INFO.regLabel}: {LEGAL_INFO.regNo}),{' '}
          {LEGAL_INFO.address}. Email: <strong>{LEGAL_INFO.email}</strong>.
        </p>
      </div>
    </LegalShell>
  );
}
