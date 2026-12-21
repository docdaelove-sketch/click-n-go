import React, { useState } from 'react';
import { MessageSquare, Mail, CheckCircle2, ShieldCheck, Building2 } from 'lucide-react';
import { EIGHT_INDUSTRIES, LEGAL_INFO, Lang } from './data';

export function ContactPage({ lang }: { lang: Lang }) {
  const isKo = lang === 'ko';
  const [shopName, setShopName] = useState('');
  const [industry, setIndustry] = useState(EIGHT_INDUSTRIES[0].titleEn);
  const [plan, setPlan] = useState('Pro (RM 249/mo) + Website (+RM 100)');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const text = encodeURIComponent(
      `Hi Click 'n GO! I'd like to start the 15-Day Free Trial.\n• Business: ${shopName}\n• Industry: ${industry}\n• Plan: ${plan}\n• WhatsApp: ${phone}`
    );
    window.open(`https://wa.me/${LEGAL_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">
              {isKo ? '24시간 내 세팅 완료 · 15일 무료 체험' : 'Live in 24 Hours · 15-Day Free Trial'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-950 leading-tight">
              {isKo ? '지금 바로 15일 무료 체험을 신청하세요' : 'Start Your 15-Day Free Trial Today'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {isKo
                ? '아래 간단한 정보만 적어주시면 왓츠앱으로 바로 연결됩니다. 메뉴판 사진만 보내주시면 24시간 내에 사장님 매장 전용 AI 봇을 만들어 드립니다.'
                : 'Fill in your business details below and chat with us directly on WhatsApp. Share your price list and we will build your custom AI receptionist within 24 hours.'}
            </p>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400 font-bold">Official Email</div>
                  <a href={`mailto:${LEGAL_INFO.email}`} className="font-bold text-slate-900 hover:text-emerald-600">
                    {LEGAL_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400 font-bold">Operated By</div>
                  <div className="font-bold text-slate-900">{LEGAL_INFO.companyName}</div>
                  <div className="text-xs text-slate-500">{LEGAL_INFO.entityType}</div>
                  <div className="text-xs text-slate-500">{LEGAL_INFO.regLabel}: {LEGAL_INFO.regNo}</div>
                  <div className="text-xs text-slate-500">{LEGAL_INFO.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#25D366] mx-auto" />
                <h2 className="text-2xl font-black text-slate-950">
                  {isKo ? '신청 내용이 왓츠앱으로 연결되었습니다!' : 'WhatsApp Consultation Opened!'}
                </h2>
                <p className="text-sm text-slate-600">
                  {isKo
                    ? '새 창이 안 열렸다면 아래 이메일(info@clickngoai.com)로 편하게 문의해 주세요.'
                    : 'If WhatsApp did not open automatically, email us anytime at info@clickngoai.com.'}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-bold"
                >
                  {isKo ? '다시 작성하기' : 'Submit Another Request'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {isKo ? '매장 / 회사 이름 *' : 'Business / Shop Name *'}
                  </label>
                  <input
                    required
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder={isKo ? '예: 루미 헤어 / 브라이트 치과 / KL 디테일링' : 'e.g., Lumi Studio / Bright Dental / KL Auto Care'}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {isKo ? '업종 선택 *' : 'Select Your Industry *'}
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  >
                    {EIGHT_INDUSTRIES.map((ind) => (
                      <option key={ind.id} value={ind.titleEn}>
                        {ind.emoji} {isKo ? ind.titleKo : ind.titleEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {isKo ? '희망 요금제' : 'Preferred Plan'}
                  </label>
                  <select
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  >
                    <option>Starter (RM 149/mo)</option>
                    <option>Starter + Website (RM 249/mo)</option>
                    <option>Pro (RM 249/mo)</option>
                    <option>Pro (RM 249/mo) + Website (+RM 100)</option>
                    <option>All-in-One Scale (RM 399/mo · Website Free)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {isKo ? '연락 가능한 왓츠앱 번호 *' : 'Your WhatsApp Number *'}
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+60 12-345 6789"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#25D366] hover:bg-emerald-500 text-slate-950 font-extrabold text-sm shadow-md flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-5 h-5" />
                  {isKo ? '왓츠앱으로 15일 무료 체험 신청하기' : 'Start 15-Day Free Trial on WhatsApp'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PrivacyPolicyPage({ lang }: { lang: Lang }) {
  const isKo = lang === 'ko';
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mb-4">
          <ShieldCheck className="w-4 h-4" /> PDPA & Meta Platform Compliance
        </div>
        <h1 className="text-3xl font-black text-slate-950 mb-2">
          {isKo ? '개인정보처리방침 (Privacy Policy)' : 'Privacy Policy'}
        </h1>
        <p className="text-xs text-slate-500 mb-8">
          Last Updated: December 2026 · Operated by {LEGAL_INFO.companyName} ({LEGAL_INFO.regLabel}: {LEGAL_INFO.regNo})
        </p>

        <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Entity & Contact Information</h2>
            <p>
              Click 'n GO ({LEGAL_INFO.domain}) is operated by <strong>{LEGAL_INFO.companyName}</strong>{' '}
              ({LEGAL_INFO.entityType}, {LEGAL_INFO.regLabel}: {LEGAL_INFO.regNo}), located at {LEGAL_INFO.address}. For privacy inquiries,
              contact us at <strong>{LEGAL_INFO.email}</strong>.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. Data We Process (Official Meta Cloud API)</h2>
            <p>
              When businesses use Click 'n GO to automate WhatsApp bookings, we process customer phone numbers, display
              names, appointment details, and opt-in marketing preferences solely to deliver requested booking and FAQ
              services via the official Meta WhatsApp Cloud API. We do NOT store sensitive medical records or credit
              card numbers.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Customer Ownership & Opt-Out Rights (PDPA)</h2>
            <p>
              Each business retains 100% ownership of its private customer lead sheet. Outbound promotional or birthday
              messages are strictly restricted to customers who have provided explicit opt-in consent, and every
              customer may opt out anytime by replying "STOP".
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">4. Data Deletion Requests</h2>
            <p>
              Any user or business client may request full deletion of their conversation logs or lead records by
              emailing <strong>{LEGAL_INFO.email}</strong>. Requests are fulfilled within 7 business days.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TermsOfServicePage({ lang }: { lang: Lang }) {
  const isKo = lang === 'ko';
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-slate-950 mb-2">
          {isKo ? '서비스 이용약관 (Terms of Service)' : 'Terms of Service'}
        </h1>
        <p className="text-xs text-slate-500 mb-8">
          Effective Date: December 2026 · Operated by {LEGAL_INFO.companyName} ({LEGAL_INFO.regLabel}: {LEGAL_INFO.regNo})
        </p>

        <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Scope of Service</h2>
            <p>
              {LEGAL_INFO.companyName} provides subscription-based WhatsApp AI automation, Google Calendar booking
              synchronization, lead logging, and optional Google-Sheets powered business websites under the brand Click
              'n GO ({LEGAL_INFO.domain}).
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. Subscription, Trial & Meta Pass-Through Fees</h2>
            <p>
              New clients receive a 15-day free trial. Subscription plans (Starter RM 149/mo, Pro RM 249/mo, Scale RM
              399/mo, optional Website Add-on +RM 100/mo) may be cancelled anytime with zero cancellation fees. Official
              Meta WhatsApp outbound template charges (utility reminders and marketing broadcasts) are billed directly
              by Meta to the client's registered payment method with 0% markup.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Acceptable Use & Anti-Spam Compliance</h2>
            <p>
              Clients agree to comply with Meta's WhatsApp Business Messaging Policy and Malaysian PDPA regulations.
              Unsolicited spam or illegal content is strictly prohibited and may result in immediate suspension.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">4. Contact</h2>
            <p>
              Operated by <strong>{LEGAL_INFO.companyName}</strong> ({LEGAL_INFO.entityType}, {LEGAL_INFO.regLabel}: {LEGAL_INFO.regNo}) · {LEGAL_INFO.address} ·{' '}
              <strong>{LEGAL_INFO.email}</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
