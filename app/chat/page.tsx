'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Trash2, Bot } from 'lucide-react';
import Link from 'next/link';
import ChatMessage from '@/components/ChatMessage';
import LanguageToggle from '@/components/LanguageToggle';

const QUICK_PROMPTS = [
  { label: 'Имам глоба 🚨', message: 'Имам глоба и не разбирам за какво е. Можеш ли да ми помогнеш?' },
  { label: 'Изтича застраховката ми ⏰', message: 'Изтича ми застраховката. Какво трябва да направя и колко ще струва?' },
  { label: 'Искам да продам колата 📋', message: 'Искам да продам колата си. Какви документи трябват и как се прехвърля?' },
  { label: 'Колко струва винетка? 🛣️', message: 'Колко струва винетка за лека кола и откъде мога да я купя?' },
  { label: 'Какво трябва за КАТ? 📄', message: 'Какви документи трябват за регистрация на кола в КАТ?' },
  { label: 'Как да обжалвам глоба? ⚖️', message: 'Искам да обжалвам глоба. Как се прави и имам ли шанс?' },
  { label: 'Кога е техническият ми преглед? 🔧', message: 'Как да разбера кога изтича техническият ми преглед?' },
  { label: 'Изгубих книжката си 😱', message: 'Изгубих шофьорската си книжка. Какво да правя сега?' },
];

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const WELCOME_MESSAGE = 'Здравей! Аз съм ШофьорAI 👋 Твоят личен асистент за всичко свързано с шофиране и КАТ. Питай ме каквото искаш — отговарям на нормален български!';

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: text.trim() };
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
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          language: 'bg',
        }),
      });

      if (!res.ok) throw new Error('API error');

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        const currentAcc = accumulated;
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'assistant', content: currentAcc };
          return updated;
        });
      }
    } catch (err) {
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          content: '❌ Грешка при свързване. Провери API ключа си и опитай отново.',
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: WELCOME_MESSAGE }]);
  };

  return (
    <div className="flex h-screen bg-[#F8F9FA]">
      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-[#E5E7EB] flex flex-col
        transform transition-transform duration-200
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-4 border-b border-[#E5E7EB]">
          <Link href="/" className="text-lg font-bold text-[#378ADD]">ШофьорAI</Link>
          <p className="text-xs text-[#6B7280] mt-0.5">Асистент за шофьори</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-3">Бързи въпроси</p>
          <div className="space-y-2">
            {QUICK_PROMPTS.map((p, i) => (
              <button
                key={i}
                onClick={() => {
                  sendMessage(p.message);
                  setSidebarOpen(false);
                }}
                disabled={loading}
                className="w-full text-left text-sm px-3 py-2.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-blue-50 hover:border-[#378ADD] transition-colors text-[#1A1A1A] disabled:opacity-50"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 border-t border-[#E5E7EB] space-y-2">
          <Link href="/globa" className="block text-sm text-center py-2 rounded-lg border border-[#E5E7EB] hover:bg-gray-50 transition-colors text-[#6B7280]">
            📄 Анализирай глоба
          </Link>
          <Link href="/dokumenti" className="block text-sm text-center py-2 rounded-lg border border-[#E5E7EB] hover:bg-gray-50 transition-colors text-[#6B7280]">
            📋 Генерирай документ
          </Link>
          <Link href="/napomnyania" className="block text-sm text-center py-2 rounded-lg border border-[#E5E7EB] hover:bg-gray-50 transition-colors text-[#6B7280]">
            🔔 Напомняния
          </Link>
        </div>
      </aside>

      {/* Main chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-[#E5E7EB] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100"
              onClick={() => setSidebarOpen(true)}
            >
              <Bot size={20} className="text-[#378ADD]" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#378ADD] flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold">ШофьорAI</div>
                <div className="text-xs text-green-500">● Онлайн</div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              onClick={clearChat}
              className="p-2 rounded-lg text-[#6B7280] hover:bg-gray-100 transition-colors"
              title="Изчисти чата"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.map((msg, i) => (
            <ChatMessage key={i} role={msg.role} content={msg.content} />
          ))}
          {loading && messages[messages.length - 1]?.content === '' && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center">
                <Bot size={16} className="text-[#378ADD]" />
              </div>
              <div className="bg-[#F3F4F6] rounded-2xl rounded-tl-sm px-4 py-3">
                <span className="inline-flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#6B7280] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-[#6B7280] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-[#6B7280] animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="bg-white border-t border-[#E5E7EB] px-4 py-4">
          <div className="max-w-3xl mx-auto flex gap-3 items-end">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Питай за глоби, КАТ, застраховки... (Enter за изпращане)"
              rows={1}
              disabled={loading}
              className="flex-1 resize-none border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#378ADD] focus:border-transparent transition-all disabled:opacity-50 max-h-32 overflow-y-auto"
              style={{ lineHeight: '1.5' }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim()}
              className="bg-[#378ADD] hover:bg-[#2563EB] disabled:opacity-40 text-white p-3 rounded-xl transition-colors flex-shrink-0"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-xs text-center text-[#9CA3AF] mt-2">
            Shift+Enter за нов ред · ШофьорAI може да греши — проверявай важна информация
          </p>
        </div>
      </div>
    </div>
  );
}
