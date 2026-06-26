'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileText, Bell, MessageCircle, Car, Check, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/language-context';

const demoMessages = [
  { role: 'user', content: 'Хванаха ме без колан на Цариградско. Колко ще платя?' },
  {
    role: 'assistant',
    content: '🚨 Глобата за колан е 50 лв (25 евро).\n\nАко платиш в рамките на 3 дни — плащаш само 37.50 лв (-25%).\n\nИскаш ли да ти напиша жалба? Има шансове ако не са ти направили снимка.',
  },
  { role: 'user', content: 'Има ли начин да не платя?' },
  {
    role: 'assistant',
    content: '⚖️ Да, можеш да обжалваш! Ето как:\n\n1. Имаш 7 дни от получаване на фиша.\n2. Подаваш писмена жалба до КАТ или съда.\n3. Ако няма видеозапис или снимка — шансовете ти са добри.\n\nИскаш ли да ти генерирам жалбата? Трябват ми само: дата, място и номер на фиша.\n\n(Забележка: Това не е правен съвет. При нужда се консултирай с адвокат.)',
  },
];

const plans = [
  {
    key: 'free',
    price: '0€',
    features: ['5 въпроса/месец', '2 документа', '1 кола'],
    cta: 'getStarted',
    popular: false,
  },
  {
    key: 'pro',
    price: '2.99€',
    features: ['Неограничено', '3 коли', 'PDF документи'],
    cta: 'subscribe',
    popular: true,
  },
  {
    key: 'business',
    price: '12.99€',
    features: ['20 коли', 'Фирмени документи', 'Приоритет'],
    cta: 'contact',
    popular: false,
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Waitlist email:', email);
    setSubmitted(true);
  };

  const featureCards = [
    { icon: '📄', title: t.features.fine.title, desc: t.features.fine.desc },
    { icon: '🔔', title: t.features.reminder.title, desc: t.features.reminder.desc },
    { icon: '📋', title: t.features.docs.title, desc: t.features.docs.desc },
    { icon: '💬', title: t.features.ask.title, desc: t.features.ask.desc },
  ];

  const ctaLabels: Record<string, string> = {
    getStarted: t.pricing.getStarted,
    subscribe: t.pricing.subscribe,
    contact: t.pricing.contact,
  };

  const planNames: Record<string, string> = {
    free: t.pricing.free,
    pro: t.pricing.pro,
    business: t.pricing.business,
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/40 to-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block bg-blue-100 text-[#378ADD] text-sm font-semibold px-3 py-1 rounded-full mb-6">
                  {t.hero.badge}
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1A1A1A] leading-tight mb-6">
                  {t.hero.title}
                </h1>
                <p className="text-lg text-[#6B7280] leading-relaxed mb-8">
                  {t.hero.subtitle}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/chat" className="btn-primary inline-flex items-center gap-2">
                    {t.hero.cta}
                  </Link>
                  <a href="#demo" className="btn-secondary inline-flex items-center gap-2">
                    {t.hero.howItWorks}
                  </a>
                </div>
              </div>
              {/* Mock chat UI */}
              <div className="card p-4 shadow-xl max-w-md mx-auto w-full">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E5E7EB]">
                  <div className="w-8 h-8 rounded-full bg-[#378ADD] flex items-center justify-center text-white text-sm font-bold">AI</div>
                  <div>
                    <div className="text-sm font-semibold">ШофьорAI</div>
                    <div className="text-xs text-green-500">● Онлайн</div>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="bg-[#F3F4F6] rounded-2xl rounded-tl-sm px-3 py-2 max-w-[85%] text-[#1A1A1A]">
                    Здравей! Как мога да помогна? 👋
                  </div>
                  <div className="bg-[#378ADD] text-white rounded-2xl rounded-tr-sm px-3 py-2 max-w-[85%] ml-auto">
                    Имам глоба за превишена скорост 😟
                  </div>
                  <div className="bg-[#F3F4F6] rounded-2xl rounded-tl-sm px-3 py-2 max-w-[85%] text-[#1A1A1A]">
                    Кажи ми с колко си превишил — ще ти обясня точната сума и дали можеш да обжалваш! 🚗
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="flex-1 border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm text-[#9CA3AF]">
                    Пишете съобщение...
                  </div>
                  <button className="bg-[#378ADD] text-white p-2 rounded-lg">
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="bg-[#378ADD] py-8 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-white text-center">
            {[t.stats.drivers, t.stats.contest, t.stats.discount].map((stat, i) => (
              <div key={i} className="font-semibold text-lg">{stat}</div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-12">{t.features.title}</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {featureCards.map((card, i) => (
                <div key={i} className="card p-6 hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-3">{card.icon}</div>
                  <h3 className="font-semibold text-lg text-[#1A1A1A] mb-2">{card.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo */}
        <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F9FA]">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-3">{t.demo.title}</h2>
            <p className="text-center text-[#6B7280] mb-10">{t.demo.subtitle}</p>
            <div className="card p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#E5E7EB]">
                <div className="w-9 h-9 rounded-full bg-[#378ADD] flex items-center justify-center text-white font-bold">AI</div>
                <div>
                  <div className="font-semibold text-sm">ШофьорAI</div>
                  <div className="text-xs text-green-500">● Онлайн</div>
                </div>
              </div>
              <div className="space-y-4">
                {demoMessages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      msg.role === 'user' ? 'bg-[#378ADD] text-white' : 'bg-[#F3F4F6] text-[#378ADD]'
                    }`}>
                      {msg.role === 'user' ? 'АЗ' : 'AI'}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#378ADD] text-white rounded-tr-sm'
                        : 'bg-[#F3F4F6] text-[#1A1A1A] rounded-tl-sm'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link href="/chat" className="btn-primary inline-flex items-center gap-2 text-sm">
                  Пробвай сам <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-3">{t.pricing.title}</h2>
            <p className="text-center text-[#6B7280] mb-12">{t.pricing.subtitle}</p>
            <div className="grid md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <div key={plan.key} className={`card p-6 relative flex flex-col ${plan.popular ? 'border-[#378ADD] border-2 shadow-lg' : ''}`}>
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#378ADD] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {t.pricing.popular} ⭐
                    </span>
                  )}
                  <div className="text-lg font-bold text-[#1A1A1A] mb-1">{planNames[plan.key]}</div>
                  <div className="text-3xl font-extrabold text-[#1A1A1A] mb-1">
                    {plan.price}
                    {plan.key !== 'free' && <span className="text-base font-normal text-[#6B7280]">{t.pricing.month}</span>}
                  </div>
                  <ul className="mt-4 mb-6 space-y-2 flex-1">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#6B7280]">
                        <Check size={15} className="text-green-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/chat"
                    className={`text-center py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors ${
                      plan.popular
                        ? 'bg-[#378ADD] text-white hover:bg-[#2563EB]'
                        : 'border border-[#E5E7EB] text-[#1A1A1A] hover:bg-gray-50'
                    }`}
                  >
                    {ctaLabels[plan.cta]}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Waitlist */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#378ADD] to-[#2563EB]">
          <div className="max-w-xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-3">{t.waitlist.title}</h2>
            <p className="text-blue-100 mb-8">{t.waitlist.subtitle}</p>
            {submitted ? (
              <div className="bg-white/20 backdrop-blur rounded-xl px-6 py-4 text-white font-semibold">
                {t.waitlist.success}
              </div>
            ) : (
              <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.waitlist.placeholder}
                  className="flex-1 px-4 py-3 rounded-lg text-[#1A1A1A] text-sm outline-none focus:ring-2 focus:ring-white"
                />
                <button type="submit" className="bg-white text-[#378ADD] font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors text-sm whitespace-nowrap">
                  {t.waitlist.button}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
