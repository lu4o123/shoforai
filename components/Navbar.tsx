'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '@/lib/language-context';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-[#378ADD]">
            ШофьорAI
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-sm font-medium text-[#6B7280] hover:text-[#1A1A1A] transition-colors">
              {t.nav.features}
            </Link>
            <Link href="/#pricing" className="text-sm font-medium text-[#6B7280] hover:text-[#1A1A1A] transition-colors">
              {t.nav.pricing}
            </Link>
            <Link href="/chat" className="text-sm font-medium text-[#6B7280] hover:text-[#1A1A1A] transition-colors">
              {t.nav.chat}
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            <Link href="/chat" className="btn-primary text-sm py-2 px-4">
              {t.nav.tryFree}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-[#6B7280] hover:bg-gray-50"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white">
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link href="/#features" className="text-sm font-medium text-[#6B7280]" onClick={() => setMobileOpen(false)}>
              {t.nav.features}
            </Link>
            <Link href="/#pricing" className="text-sm font-medium text-[#6B7280]" onClick={() => setMobileOpen(false)}>
              {t.nav.pricing}
            </Link>
            <Link href="/chat" className="text-sm font-medium text-[#6B7280]" onClick={() => setMobileOpen(false)}>
              {t.nav.chat}
            </Link>
            <div className="flex items-center gap-3 pt-2 border-t border-[#E5E7EB]">
              <LanguageToggle />
              <Link href="/chat" className="btn-primary text-sm py-2 px-4" onClick={() => setMobileOpen(false)}>
                {t.nav.tryFree}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
