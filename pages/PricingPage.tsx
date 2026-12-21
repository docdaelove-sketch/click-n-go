import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { FAQ_ITEMS, Lang, PRICING_TIERS, RoutePath, WEBSITE_ADDON_RM } from './data';
import { t } from './i18n';
import { NavLink, PageIntro } from '../components/site/ui';

const C = {
  title: { en: 'Simple monthly plans in ringgit', ms: 'Pelan bulanan mudah dalam ringgit', zh: '简单的令吉月费方案', ko: '링깃 기준의 간단한 월 요금제' },
  lead: {
    en: 'Every plan includes setup by our team and a 15-day free trial. No contract.',
    ms: 'Setiap pelan termasuk penyediaan oleh pasukan kami dan percubaan percuma 15 hari. Tiada kontrak.',
    zh: '所有方案都包含由我们团队设置，以及15天免费试用。不绑约。',
    ko: '모든 요금제에 세팅 대행과 15일 무료 체험이 포함됩니다. 약정은 없습니다.',
  },
  monthly: { en: 'Monthly', ms: 'Bulanan', zh: '月付', ko: '월간 결제' },
  yearly: { en: 'Yearly (save about 20%)', ms: 'Tahunan (jimat kira-kira 20%)', zh: '年付（约省20%）', ko: '연간 결제 (약 20% 할인)' },
  website: { en: 'Add a shop website (+RM 100/mo)', ms: 'Tambah laman web kedai (+RM 100/bln)', zh: '加购商店网站（每月 +RM 100）', ko: '매장 홈페이지 추가 (월 +RM 100)' },
  perMonth: { en: '/month', ms: '/bulan', zh: '/月', ko: '/월' },
  billedYearly: { en: 'billed yearly', ms: 'dibil setahun sekali', zh: '按年计费', ko: '연간 결제 기준' },
  recommended: { en: 'Recommended for most shops', ms: 'Disyorkan untuk kebanyakan kedai', zh: '多数商家的推荐选择', ko: '대부분 매장에 추천' },
  websiteIncluded: { en: 'Shop website included', ms: 'Laman web kedai termasuk', zh: '已含商店网站', ko: '매장 홈페이지 포함' },
  websiteAdded: { en: 'Includes shop website', ms: 'Termasuk laman web kedai', zh: '含商店网站', ko: '홈페이지 포함 가격' },
  start: { en: 'Start free trial', ms: 'Mula percubaan percuma', zh: '开始免费试用', ko: '무료 체험 시작' },
  metaTitle: { en: "Meta's message fees", ms: 'Caj mesej Meta', zh: 'Meta 讯息费用', ko: 'Meta 메시지 요금' },
  metaBody: {
    en: 'WhatsApp is run by Meta, and Meta charges businesses for some messages. Replies to customers who message you first are currently free. Messages your shop starts are charged per message by Meta, billed to your own Meta account, with nothing added by us.',
    ms: 'WhatsApp dikendalikan oleh Meta, dan Meta mengenakan caj untuk sesetengah mesej perniagaan. Balasan kepada pelanggan yang menghubungi anda dahulu kini percuma. Mesej yang dimulakan oleh kedai anda dicaj setiap mesej oleh Meta ke akaun Meta anda sendiri, tanpa tambahan daripada kami.',
    zh: 'WhatsApp 由 Meta 运营，Meta 会对部分企业讯息收费。客人先发讯息、您回复的对话目前免费。由您店里主动发出的讯息，Meta 按则收费，直接计入您自己的 Meta 账户，我们不加价。',
    ko: 'WhatsApp은 Meta가 운영하며, 일부 기업 메시지에 요금을 받습니다. 손님이 먼저 보낸 메시지에 답하는 것은 현재 무료입니다. 매장이 먼저 보내는 메시지는 Meta가 건별로 사장님 Meta 계정에 직접 청구하며, 저희는 아무것도 붙이지 않습니다.',
  },
  metaReminder: { en: 'Booking reminder', ms: 'Peringatan tempahan', zh: '预约提醒', ko: '예약 알림' },
  metaPromo: { en: 'Promotion', ms: 'Promosi', zh: '促销讯息', ko: '프로모션' },
  metaEach: { en: 'about RM {x} each', ms: 'kira-kira RM {x} setiap satu', zh: '每则约 RM {x}', ko: '건당 약 RM {x}' },
  metaNote: {
    en: 'Malaysia rates published by Meta for October 2026. Meta sets these rates and can change them.',
    ms: 'Kadar Malaysia yang diterbitkan oleh Meta untuk Oktober 2026. Kadar ini ditetapkan oleh Meta dan boleh berubah.',
    zh: 'Meta 公布的2026年10月马来西亚费率。费率由 Meta 制定，可能调整。',
    ko: 'Meta가 공개한 2026년 10월 말레이시아 요금입니다. 요금은 Meta가 정하며 바뀔 수 있습니다.',
  },
  faq: { en: 'Questions shop owners ask us', ms: 'Soalan daripada pemilik kedai', zh: '店主常问的问题', ko: '사장님들이 자주 묻는 질문' },
  compare: { en: 'Compare with other WhatsApp tools', ms: 'Banding dengan alat WhatsApp lain', zh: '与其他 WhatsApp 工具比较', ko: '다른 WhatsApp 서비스와 비교' },
};

export function PricingPage({ lang, navigate }: { lang: Lang; navigate: (path: RoutePath) => void }) {
  const [yearly, setYearly] = useState(false);
  const [website, setWebsite] = useState(false);

  return (
    <>
      <PageIntro title={t(lang, C.title)} lead={t(lang, C.lead)} />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Billing" className="inline-flex self-start rounded-full border border-line bg-white p-1">
            {[false, true].map((y) => (
              <button
                key={String(y)}
                type="button"
                aria-pressed={yearly === y}
                onClick={() => setYearly(y)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${yearly === y ? 'bg-ink text-white' : 'text-ink-soft'}`}
              >
                {t(lang, y ? C.yearly : C.monthly)}
              </button>
            ))}
          </div>
          <label className="inline-flex cursor-pointer items-center gap-3 text-[15px] font-semibold">
            <input type="checkbox" checked={website} onChange={(e) => setWebsite(e.target.checked)} className="h-5 w-5 accent-pandan" />
            {t(lang, C.website)}
          </label>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const base = yearly ? tier.yearlyRM : tier.monthlyRM;
            const price = base + (website && !tier.websiteIncluded ? WEBSITE_ADDON_RM : 0);
            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-2xl bg-white p-7 ${tier.recommended ? 'border-2 border-ink' : 'border border-line'}`}
              >
                {tier.recommended && <div className="mb-3 self-start rounded-full bg-kaya px-3 py-1 text-xs font-bold">{t(lang, C.recommended)}</div>}
                <h2 className="text-2xl font-extrabold">{tier.name}</h2>
                <p className="mt-2 min-h-[3rem] text-ink-soft">{t(lang, tier.forWho)}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-lg font-bold">RM</span>
                  <span className="text-5xl font-extrabold tracking-[-0.03em]">{price}</span>
                  <span className="text-ink-soft">{t(lang, C.perMonth)}</span>
                </div>
                <div className="mt-1 h-5 text-sm text-ink-soft">
                  {[yearly ? t(lang, C.billedYearly) : '', tier.websiteIncluded ? t(lang, C.websiteIncluded) : website ? t(lang, C.websiteAdded) : '']
                    .filter(Boolean)
                    .join(', ')}
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f.en} className="flex gap-2.5 text-[15px]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-pandan" strokeWidth={3} />
                      {t(lang, f)}
                    </li>
                  ))}
                </ul>
                <NavLink
                  to="/contact"
                  navigate={navigate}
                  className={`mt-8 inline-flex justify-center rounded-full px-5 py-3 font-bold transition-colors ${
                    tier.recommended ? 'bg-pandan text-white hover:bg-pandan-dark' : 'border-2 border-ink text-ink hover:bg-ink hover:text-white'
                  }`}
                >
                  {t(lang, C.start)}
                </NavLink>
              </article>
            );
          })}
        </div>
        <NavLink to="/compare" navigate={navigate} className="mt-8 inline-block font-bold text-pandan-dark underline decoration-2 underline-offset-4 hover:text-ink">
          {t(lang, C.compare)}
        </NavLink>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">{t(lang, C.metaTitle)}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t(lang, C.metaBody)}</p>
          </div>
          <div className="self-end">
            <dl className="divide-y divide-line rounded-2xl bg-white px-6">
              <div className="flex justify-between gap-4 py-4">
                <dt className="font-semibold">{t(lang, C.metaReminder)}</dt>
                <dd className="text-ink-soft">{t(lang, C.metaEach).replace('{x}', '0.06')}</dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="font-semibold">{t(lang, C.metaPromo)}</dt>
                <dd className="text-ink-soft">{t(lang, C.metaEach).replace('{x}', '0.35')}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-ink-soft">
              {t(lang, C.metaNote)}{' '}
              <a href="https://developers.facebook.com/docs/whatsapp/pricing" target="_blank" rel="noopener" className="underline underline-offset-2">
                Meta
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="text-3xl font-extrabold tracking-[-0.025em]">{t(lang, C.faq)}</h2>
        <div className="mt-8 border-t-2 border-ink">
          {FAQ_ITEMS.map((f) => (
            <details key={f.q.en} className="group border-b border-line py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold">
                {t(lang, f.q)}
                <span className="mt-1 text-pandan transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{t(lang, f.a)}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
