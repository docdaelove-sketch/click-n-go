import React from 'react';
import { INDUSTRIES, Lang, RoutePath } from './data';
import { t } from './i18n';
import { ChatDemo } from '../components/site/ChatDemo';
import { NavLink, PageIntro, btnPrimary } from '../components/site/ui';

const C = {
  title: {
    en: 'What your customers ask, and what the assistant does',
    ms: 'Apa yang pelanggan tanya, dan apa yang pembantu lakukan',
    zh: '客人会问什么，助理又会怎么做',
    ko: '손님이 묻는 것, 그리고 AI가 하는 일',
  },
  lead: {
    en: 'Every shop gets its own setup, built from its own price list. These are the eight kinds of shops we set up most often.',
    ms: 'Setiap kedai mendapat tetapan sendiri, dibina daripada senarai harganya. Ini lapan jenis kedai yang paling kerap kami sediakan.',
    zh: '每家店都按自己的价目表单独设置。以下是我们最常服务的八类商家。',
    ko: '매장마다 자기 가격표로 따로 세팅합니다. 가장 많이 세팅하는 8가지 업종을 소개합니다.',
  },
  customers: { en: 'Customers ask', ms: 'Pelanggan bertanya', zh: '客人会问', ko: '손님 질문' },
  assistant: { en: 'The assistant', ms: 'Pembantu', zh: '助理会', ko: 'AI 비서' },
  demoTitle: { en: 'Try three sample shops', ms: 'Cuba tiga kedai contoh', zh: '试试三家示例商店', ko: '샘플 매장 3곳 체험' },
  demoLead: {
    en: 'Chat on the left like a customer. The right side shows what the owner would see on their phone.',
    ms: 'Berbual di sebelah kiri seperti pelanggan. Sebelah kanan menunjukkan apa yang pemilik lihat di telefon.',
    zh: '在左边像客人一样聊天，右边是店主在手机上会看到的画面。',
    ko: '왼쪽에서 손님처럼 대화해 보세요. 오른쪽은 사장님 휴대폰에 보이는 화면입니다.',
  },
  notListed: {
    en: 'Your kind of shop is not listed? If customers book you on WhatsApp, it will probably work. Ask us.',
    ms: 'Jenis kedai anda tiada dalam senarai? Jika pelanggan menempah melalui WhatsApp, ia mungkin sesuai. Tanya kami.',
    zh: '没看到您的行业？只要客人用 WhatsApp 跟您预约，大多都适用。欢迎问我们。',
    ko: '우리 업종이 없나요? 손님이 WhatsApp으로 예약한다면 대부분 가능합니다. 문의해 주세요.',
  },
  cta: { en: 'Ask about your shop', ms: 'Tanya tentang kedai anda', zh: '咨询您的店', ko: '우리 매장 문의하기' },
};

export function SolutionsPage({ lang, navigate }: { lang: Lang; navigate: (path: RoutePath) => void }) {
  return (
    <>
      <PageIntro title={t(lang, C.title)} lead={t(lang, C.lead)} />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="hidden grid-cols-[1fr_1.2fr_1.6fr] gap-8 border-b-2 border-ink pb-3 text-sm font-bold text-ink-soft md:grid">
          <span />
          <span>{t(lang, C.customers)}</span>
          <span>{t(lang, C.assistant)}</span>
        </div>
        <ul>
          {INDUSTRIES.map((ind) => (
            <li key={ind.id} id={ind.id} className="grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_1.2fr_1.6fr] md:gap-8">
              <h2 className="text-lg font-bold">{t(lang, ind.title)}</h2>
              <p className="text-ink-soft">{t(lang, ind.asks)}</p>
              <p className="leading-relaxed">{t(lang, ind.does)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-ink-soft">{t(lang, C.notListed)}</p>
        <NavLink to="/contact" navigate={navigate} className={`${btnPrimary} mt-5`}>
          {t(lang, C.cta)}
        </NavLink>
      </section>

      <section id="demo" className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t(lang, C.demoTitle)}</h2>
          <p className="mb-10 mt-3 max-w-2xl text-lg text-ink-soft">{t(lang, C.demoLead)}</p>
          <ChatDemo lang={lang} withOwnerView />
        </div>
      </section>
    </>
  );
}
