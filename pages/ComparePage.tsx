import React from 'react';
import { COMPARE_CHECKED, COMPARE_COLS, Lang, RoutePath } from './data';
import { t } from './i18n';
import { NavLink, PageIntro, btnPrimary } from '../components/site/ui';

const C = {
  title: {
    en: "Click 'n GO compared with other WhatsApp tools in Malaysia",
    ms: "Click 'n GO berbanding alat WhatsApp lain di Malaysia",
    zh: "Click 'n GO 与马来西亚其他 WhatsApp 工具的比较",
    ko: "Click 'n GO와 말레이시아 다른 WhatsApp 서비스 비교",
  },
  lead: {
    en: 'Two things matter most to a small shop: what it costs each month, and who does the setup.',
    ms: 'Dua perkara paling penting untuk kedai kecil: kos setiap bulan, dan siapa yang menyediakannya.',
    zh: '对小店来说，最重要的是两件事：每月要花多少钱，以及谁来设置。',
    ko: '작은 매장에 가장 중요한 건 두 가지입니다. 매달 얼마인지, 그리고 세팅을 누가 하는지.',
  },
  colTool: { en: 'Tool', ms: 'Alat', zh: '工具', ko: '서비스' },
  colPrice: { en: 'Listed price', ms: 'Harga tersenarai', zh: '标价', ko: '공개 가격' },
  colSetup: { en: 'Who sets it up', ms: 'Siapa yang sediakan', zh: '谁来设置', ko: '세팅 주체' },
  source: { en: 'Source', ms: 'Sumber', zh: '来源', ko: '출처' },
  whenOther: { en: 'When another tool is the better choice', ms: 'Bila alat lain lebih sesuai', zh: '什么情况下其他工具更合适', ko: '다른 서비스가 더 나은 경우' },
  whenOtherBody: {
    en: 'If you have a large team answering many channels (Instagram, Facebook, website chat) and need connections to a CRM such as HubSpot or Salesforce, the bigger platforms above are built for that. Click \'n GO is built for one to ten person shops that mostly take bookings on WhatsApp.',
    ms: 'Jika anda mempunyai pasukan besar yang menjawab banyak saluran (Instagram, Facebook, chat laman web) dan perlukan sambungan ke CRM seperti HubSpot atau Salesforce, platform besar di atas dibina untuk itu. Click \'n GO dibina untuk kedai satu hingga sepuluh orang yang kebanyakannya menerima tempahan melalui WhatsApp.',
    zh: '如果您有大团队同时处理 Instagram、Facebook、网站聊天等多个渠道，并需要连接 HubSpot 或 Salesforce 等 CRM，上面的大型平台更适合。Click \'n GO 专为主要通过 WhatsApp 接预约的1至10人小店而设计。',
    ko: '여러 채널(인스타그램, 페이스북, 웹 채팅)을 큰 팀이 함께 응대하고 HubSpot·Salesforce 같은 CRM 연동이 필요하다면 위의 대형 플랫폼이 맞습니다. Click \'n GO는 주로 WhatsApp으로 예약을 받는 1~10인 매장을 위해 만들었습니다.',
  },
  cta: { en: 'Start 15-day free trial', ms: 'Mula percubaan percuma 15 hari', zh: '开始15天免费试用', ko: '15일 무료 체험 시작' },
};

export function ComparePage({ lang, navigate }: { lang: Lang; navigate: (path: RoutePath) => void }) {
  return (
    <>
      <PageIntro title={t(lang, C.title)} lead={t(lang, C.lead)} />
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ink text-sm text-ink-soft">
                <th scope="col" className="py-3 pr-6 font-bold">{t(lang, C.colTool)}</th>
                <th scope="col" className="py-3 pr-6 font-bold">{t(lang, C.colPrice)}</th>
                <th scope="col" className="py-3 pr-6 font-bold">{t(lang, C.colSetup)}</th>
                <th scope="col" className="py-3 font-bold">{t(lang, C.source)}</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_COLS.map((c, i) => (
                <tr key={c.name} className={`border-b border-line ${i === 0 ? 'bg-kaya-soft' : ''}`}>
                  <th scope="row" className="py-4 pl-2 pr-6 font-bold">{c.name}</th>
                  <td className="py-4 pr-6">{t(lang, c.price)}</td>
                  <td className="py-4 pr-6 text-ink-soft">{t(lang, c.setup)}</td>
                  <td className="py-4 text-sm">
                    <a href={c.source} target="_blank" rel="noopener" className="text-pandan-dark underline underline-offset-2">
                      {new URL(c.source).hostname.replace('www.', '')}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm text-ink-soft">{t(lang, COMPARE_CHECKED)}</p>

        <div className="mt-14 max-w-3xl">
          <h2 className="text-2xl font-extrabold tracking-[-0.02em]">{t(lang, C.whenOther)}</h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">{t(lang, C.whenOtherBody)}</p>
          <NavLink to="/contact" navigate={navigate} className={`${btnPrimary} mt-8`}>
            {t(lang, C.cta)}
          </NavLink>
        </div>
      </section>
    </>
  );
}
