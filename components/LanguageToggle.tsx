'use client';

import { useLanguage } from '@/lib/language-context';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'bg' ? 'en' : 'bg')}
      className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:bg-gray-50 transition-colors"
    >
      <span className={language === 'bg' ? 'text-[#378ADD] font-semibold' : ''}>БГ</span>
      <span className="text-[#D1D5DB]">/</span>
      <span className={language === 'en' ? 'text-[#378ADD] font-semibold' : ''}>EN</span>
    </button>
  );
}
