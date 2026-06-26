'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, AlertCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatMessage from '@/components/ChatMessage';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function GlobaPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!input.trim() || loading) return;

    const userText = `Анализирай тази глоба: ${input.trim()}`;
    const userMsg: Message = { role: 'user', content: userText };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    const assistantMsg: Message = { role: 'assistant', content: '' };
    setMessages([...newMessages, assistantMsg]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!res.ok) throw new Error('API error');

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        const current = accumulated;
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'assistant', content: current };
          return updated;
        });
      }
    } catch {
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: 'assistant', content: '❌ Грешка. Опитай отново.' };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  const examples = [
    'Глоба 50 лв за превишена скорост с 20 км/ч',
    'Фиш за паркиране на тротоар',
    'Без колан на магистрала',
    'Изтекъл технически преглед',
  ];

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-[#F8F9FA]">
        <div className="max-w-2xl mx-auto px-4 py-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#1A1A1A] mb-6 transition-colors">
            <ArrowLeft size={16} /> Обратно
          </Link>

          <div className="text-center mb-8">
            <div className="text-4xl mb-3">🚨</div>
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Анализирай глобата си</h1>
            <p className="text-[#6B7280]">Опиши нарушението или въведи сумата — ще ти обясним всичко.</p>
          </div>

          <div className="card p-6 mb-6">
            <div className="flex gap-3">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); analyze(); } }}
                placeholder="Пр: Хванаха ме без колан. Глобата е 50 лв."
                rows={3}
                className="flex-1 border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#378ADD] resize-none"
              />
            </div>
            <button
              onClick={analyze}
              disabled={loading || !input.trim()}
              className="mt-3 w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-40"
            >
              <Search size={18} />
              {loading ? 'Анализира...' : 'Анализирай глобата'}
            </button>

            {/* Example prompts */}
            <div className="mt-4">
              <p className="text-xs text-[#9CA3AF] mb-2">Примери:</p>
              <div className="flex flex-wrap gap-2">
                {examples.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(ex)}
                    className="text-xs px-3 py-1.5 rounded-full border border-[#E5E7EB] hover:border-[#378ADD] hover:text-[#378ADD] transition-colors text-[#6B7280]"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          {messages.length > 0 && (
            <div className="card p-6 space-y-4">
              {messages.map((msg, i) => (
                <ChatMessage key={i} role={msg.role} content={msg.content} />
              ))}
              {loading && messages[messages.length - 1]?.content === '' && (
                <div className="flex gap-2 text-[#6B7280] text-sm">
                  <span>Анализира</span>
                  <span className="inline-flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex items-start gap-2 text-xs text-[#9CA3AF] bg-yellow-50 border border-yellow-100 rounded-lg p-3">
            <AlertCircle size={14} className="flex-shrink-0 text-yellow-500 mt-0.5" />
            <span>Информацията е с общ характер и не представлява правен съвет. При съмнения се консултирай с адвокат.</span>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
