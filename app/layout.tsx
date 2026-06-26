import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/language-context';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'ШофьорAI — Твоят AI асистент за шофиране',
  description: 'ШофьорAI обяснява глобите ти, пише жалби, напомня за застраховки и отговаря на всеки въпрос за КАТ.',
  keywords: 'КАТ, глоби, жалба, застраховка, шофьор, България',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bg">
      <body className={inter.className}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
