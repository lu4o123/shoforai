'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <div className="text-xl font-bold text-[#378ADD] mb-2">ШофьорAI</div>
            <p className="text-sm text-gray-400 max-w-xs">{t.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">{t.footer.home}</Link>
            <Link href="/#features" className="text-sm text-gray-400 hover:text-white transition-colors">{t.footer.features}</Link>
            <Link href="/#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">{t.footer.pricing}</Link>
            <Link href="/chat" className="text-sm text-gray-400 hover:text-white transition-colors">{t.footer.chat}</Link>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-800 text-center text-sm text-gray-500">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
