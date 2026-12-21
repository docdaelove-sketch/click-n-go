import React from 'react';
import { LEGAL_INFO, Lang, RoutePath, waLink } from './data';
import { t } from './i18n';
import { NavLink, PageIntro, btnPrimary } from '../components/site/ui';

const C = {
  title: { en: 'Who runs Click \'n GO', ms: 'Siapa yang mengendalikan Click \'n GO', zh: '谁在经营 Click \'n GO', ko: 'Click \'n GO를 운영하는 사람들' },
  lead: {
    en: 'We are a small, new team. Here is exactly who we are and how to reach us.',
    ms: 'Kami pasukan kecil yang baharu. Inilah siapa kami dan cara menghubungi kami.',
    zh: '我们是一个刚起步的小团队。以下是我们的真实资料和联系方式。',
    ko: '저희는 이제 막 시작한 작은 팀입니다. 누가 운영하는지, 어떻게 연락하는지 그대로 알려 드립니다.',
  },
  whyTitle: { en: 'Why we built it', ms: 'Mengapa kami membinanya', zh: '我们为什么做这个', ko: '왜 만들었나요' },
  why: {
    en: 'Most small service shops in Malaysia already run on WhatsApp, and owners answer the same questions late into the night while they are cutting hair, treating patients or driving between jobs. The tools that automate this were built for large teams and expect you to set them up yourself. We wanted something a one-person shop could switch on by sending a price list.',
    ms: 'Kebanyakan kedai servis kecil di Malaysia sudah bergantung pada WhatsApp, dan pemilik menjawab soalan yang sama hingga lewat malam sambil memotong rambut, merawat pesakit atau memandu antara kerja. Alat automasi yang ada dibina untuk pasukan besar dan mengharapkan anda menyediakannya sendiri. Kami mahu sesuatu yang boleh dihidupkan oleh kedai seorang hanya dengan menghantar senarai harga.',
    zh: '马来西亚大多数服务型小店早已靠 WhatsApp 做生意，老板一边剪发、看诊或在路上奔波，一边到深夜还在回答同样的问题。现有的自动化工具是为大团队设计的，还要您自己设置。我们想做一个一人小店只要发出价目表就能开始用的工具。',
    ko: '말레이시아의 작은 서비스 매장 대부분은 이미 WhatsApp으로 운영됩니다. 사장님들은 머리를 자르거나 환자를 보거나 이동하면서 밤늦게까지 같은 질문에 답합니다. 기존 자동화 도구는 큰 팀을 위해 만들어졌고 직접 세팅해야 합니다. 저희는 1인 매장도 가격표만 보내면 켤 수 있는 서비스를 만들고 싶었습니다.',
  },
  companyTitle: { en: 'Company details', ms: 'Butiran syarikat', zh: '公司资料', ko: '회사 정보' },
  legalName: { en: 'Legal name', ms: 'Nama sah', zh: '公司名称', ko: '법인명' },
  type: { en: 'Company type', ms: 'Jenis syarikat', zh: '公司类型', ko: '법인 형태' },
  reg: { en: 'Registration', ms: 'Pendaftaran', zh: '注册编号', ko: '등록 번호' },
  address: { en: 'Registered address', ms: 'Alamat berdaftar', zh: '注册地址', ko: '등록 주소' },
  reach: { en: 'Reach us', ms: 'Hubungi kami', zh: '联系方式', ko: '연락처' },
  whereTitle: { en: 'Where we work', ms: 'Di mana kami bekerja', zh: '我们在哪里工作', ko: '어디서 일하나요' },
  where: {
    en: 'The company is registered in the United States, and we serve shops in Malaysia over WhatsApp, in English, Bahasa Melayu, Chinese and Korean. Setup, support and billing questions all go through the same WhatsApp number.',
    ms: 'Syarikat ini didaftarkan di Amerika Syarikat, dan kami melayani kedai di Malaysia melalui WhatsApp, dalam BI, BM, Cina dan Korea. Soalan tentang penyediaan, sokongan dan bil semuanya melalui nombor WhatsApp yang sama.',
    zh: '公司注册于美国，我们通过 WhatsApp 服务马来西亚的商家，可用英文、马来文、中文和韩文沟通。设置、支持和账单问题都通过同一个 WhatsApp 号码处理。',
    ko: '회사는 미국에 등록되어 있으며, 말레이시아 매장을 WhatsApp으로 지원합니다. 영어·말레이어·중국어·한국어로 소통하며, 세팅·지원·결제 문의는 모두 같은 WhatsApp 번호로 받습니다.',
  },
  cta: { en: 'Message us on WhatsApp', ms: 'Mesej kami di WhatsApp', zh: '在 WhatsApp 联系我们', ko: 'WhatsApp으로 문의' },
  policies: { en: 'Read our privacy policy and terms', ms: 'Baca dasar privasi dan terma kami', zh: '阅读隐私政策和服务条款', ko: '개인정보처리방침과 이용약관 보기' },
};

export function AboutPage({ lang, navigate }: { lang: Lang; navigate: (path: RoutePath) => void }) {
  const rows: [string, React.ReactNode][] = [
    [t(lang, C.legalName), LEGAL_INFO.companyName],
    [t(lang, C.type), LEGAL_INFO.entityType],
    [t(lang, C.reg), `${LEGAL_INFO.regLabel} ${LEGAL_INFO.regNo}`],
    [t(lang, C.address), LEGAL_INFO.address],
    [
      t(lang, C.reach),
      <>
        WhatsApp{' '}
        <a href={waLink()} target="_blank" rel="noopener" className="font-semibold underline underline-offset-2">
          {LEGAL_INFO.whatsappDisplay}
        </a>
        <br />
        Email{' '}
        <a href={`mailto:${LEGAL_INFO.email}`} className="font-semibold underline underline-offset-2">
          {LEGAL_INFO.email}
        </a>
      </>,
    ],
  ];

  return (
    <>
      <PageIntro title={t(lang, C.title)} lead={t(lang, C.lead)} />
      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold tracking-[-0.02em]">{t(lang, C.whyTitle)}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t(lang, C.why)}</p>
          <h2 className="mt-12 text-2xl font-extrabold tracking-[-0.02em]">{t(lang, C.whereTitle)}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t(lang, C.where)}</p>
          <a href={waLink()} target="_blank" rel="noopener" className={`${btnPrimary} mt-8`}>
            {t(lang, C.cta)}
          </a>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold tracking-[-0.02em]">{t(lang, C.companyTitle)}</h2>
          <dl className="mt-4 border-t-2 border-ink">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>
          <NavLink to="/privacy" navigate={navigate} className="mt-6 inline-block font-bold text-pandan-dark underline decoration-2 underline-offset-4">
            {t(lang, C.policies)}
          </NavLink>
        </div>
      </section>
    </>
  );
}
