export type Language = 'bg' | 'en';

export const translations = {
  bg: {
    nav: {
      features: 'Функции',
      pricing: 'Цени',
      chat: 'Чат',
      tryFree: 'Пробвай безплатно',
    },
    hero: {
      badge: '🚗 Ново в България',
      title: 'Спри да се губиш в КАТ бумащините',
      subtitle: 'ШофьорAI обяснява глобите ти, пише жалби, напомня за застраховки и отговаря на всеки въпрос — на нормален български, не на чиновнически.',
      cta: 'Пробвай безплатно →',
      howItWorks: 'Виж как работи',
    },
    stats: {
      drivers: '3.5М шофьори в България',
      contest: '~80% не знаят че могат да обжалват глоби',
      discount: '-25% намаление при плащане до 3 дни',
    },
    features: {
      title: 'Всичко за шофьора на едно място',
      fine: { title: 'Глоба обяснител', desc: 'Снимаш фиша — AI ти казва за какво е, колко дължиш и дали можеш да не платиш.' },
      reminder: { title: 'Умни напомняния', desc: 'Никога повече изтекла застраховка или пропуснат технически преглед.' },
      docs: { title: 'Документи за 30 сек', desc: 'Жалба, договор за продажба, пълномощно — попълваш три полета и готово.' },
      ask: { title: 'Питай каквото искаш', desc: 'Какво трябва за прехвърляне? — отговор на момента, без опашки в КАТ.' },
    },
    demo: {
      title: 'Виж как работи',
      subtitle: 'Реален разговор с ШофьорAI',
    },
    pricing: {
      title: 'Прости и честни цени',
      subtitle: 'Без скрити такси. Отказ по всяко време.',
      popular: 'Най-популярен',
      month: '/месец',
      free: 'Безплатен',
      pro: 'Pro',
      business: 'Бизнес',
      getStarted: 'Започни безплатно',
      subscribe: 'Абонирай се',
      contact: 'Свържи се с нас',
    },
    waitlist: {
      title: 'Запиши се преди всички останали',
      subtitle: 'Първите 500 получават Pro план безплатно за 3 месеца',
      placeholder: 'твоят@имейл.com',
      button: 'Запиши ме',
      success: '✅ Записан си! Ще те уведомим при старта.',
    },
    footer: {
      tagline: 'Всичко за колата ти — на едно място',
      home: 'Начало',
      features: 'Функции',
      pricing: 'Цени',
      chat: 'Чат',
      copyright: '© 2026 ШофьорAI. Всички права запазени.',
    },
    pages: {
      chat: 'Чат',
      globa: 'Анализирай глобата си',
      dokumenti: 'Документи',
      napomnyania: 'Напомняния',
    },
  },
  en: {
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      chat: 'Chat',
      tryFree: 'Try for free',
    },
    hero: {
      badge: '🚗 New in Bulgaria',
      title: 'Stop getting lost in traffic bureaucracy',
      subtitle: 'ШофьорAI explains your fines, writes complaints, reminds you about insurance, and answers any question — in plain language, not bureaucratic jargon.',
      cta: 'Try for free →',
      howItWorks: 'See how it works',
    },
    stats: {
      drivers: '3.5M drivers in Bulgaria',
      contest: '~80% don\'t know they can contest fines',
      discount: '-25% discount if paid within 3 days',
    },
    features: {
      title: 'Everything for drivers in one place',
      fine: { title: 'Fine Explainer', desc: 'Take a photo of your ticket — AI tells you what it\'s for, how much you owe, and whether you can avoid paying.' },
      reminder: { title: 'Smart Reminders', desc: 'Never miss an expired insurance or technical inspection again.' },
      docs: { title: 'Documents in 30 sec', desc: 'Complaint, sale contract, power of attorney — fill in three fields and done.' },
      ask: { title: 'Ask anything', desc: 'What do I need for a transfer? — instant answer, no queues at the traffic police.' },
    },
    demo: {
      title: 'See how it works',
      subtitle: 'A real conversation with ШофьорAI',
    },
    pricing: {
      title: 'Simple and honest pricing',
      subtitle: 'No hidden fees. Cancel anytime.',
      popular: 'Most popular',
      month: '/month',
      free: 'Free',
      pro: 'Pro',
      business: 'Business',
      getStarted: 'Get started free',
      subscribe: 'Subscribe',
      contact: 'Contact us',
    },
    waitlist: {
      title: 'Sign up before everyone else',
      subtitle: 'First 500 get the Pro plan free for 3 months',
      placeholder: 'your@email.com',
      button: 'Sign me up',
      success: '✅ You\'re signed up! We\'ll notify you at launch.',
    },
    footer: {
      tagline: 'Everything for your car — in one place',
      home: 'Home',
      features: 'Features',
      pricing: 'Pricing',
      chat: 'Chat',
      copyright: '© 2026 ШофьорAI. All rights reserved.',
    },
    pages: {
      chat: 'Chat',
      globa: 'Analyze your fine',
      dokumenti: 'Documents',
      napomnyania: 'Reminders',
    },
  },
};

export type Translations = typeof translations.bg;
