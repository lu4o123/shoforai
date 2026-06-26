'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Copy, Check, X, Loader2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface DocType {
  icon: string;
  title: string;
  desc: string;
  prompt: string;
  fields: { key: string; label: string; placeholder: string }[];
}

const DOC_TYPES: DocType[] = [
  {
    icon: '📄',
    title: 'Жалба срещу глоба',
    desc: 'Обжалвай наказателно постановление или електронен фиш',
    prompt: 'Генерирай официална жалба срещу глоба/наказателно постановление с тези данни:',
    fields: [
      { key: 'name', label: 'Три имена', placeholder: 'Иван Петров Георгиев' },
      { key: 'egn', label: 'ЕГН', placeholder: '8501010000' },
      { key: 'address', label: 'Адрес', placeholder: 'гр. София, ул. Витоша 1' },
      { key: 'fine_number', label: 'Номер на фиша/НП', placeholder: '12345678' },
      { key: 'date', label: 'Дата на нарушението', placeholder: '01.01.2026' },
      { key: 'reason', label: 'Основание за обжалване', placeholder: 'Не съм извършил нарушението...' },
    ],
  },
  {
    icon: '📄',
    title: 'Договор за продажба на МПС',
    desc: 'Стандартен договор за покупко-продажба на автомобил',
    prompt: 'Генерирай договор за покупко-продажба на МПС с тези данни:',
    fields: [
      { key: 'seller_name', label: 'Продавач (три имена)', placeholder: 'Иван Петров Георгиев' },
      { key: 'seller_egn', label: 'ЕГН на продавача', placeholder: '8501010000' },
      { key: 'buyer_name', label: 'Купувач (три имена)', placeholder: 'Мария Иванова Димитрова' },
      { key: 'buyer_egn', label: 'ЕГН на купувача', placeholder: '9001010000' },
      { key: 'car', label: 'Автомобил (марка, модел, година)', placeholder: 'VW Golf 2018' },
      { key: 'vin', label: 'ВИН/Рег. номер', placeholder: 'WVWZZZ1KZ9W123456 / СА1234АА' },
      { key: 'price', label: 'Продажна цена (лв)', placeholder: '10000' },
      { key: 'date', label: 'Дата на договора', placeholder: '01.01.2026' },
    ],
  },
  {
    icon: '📄',
    title: 'Пълномощно за КАТ',
    desc: 'Упълномощи друго лице да действа от твое име в КАТ',
    prompt: 'Генерирай пълномощно за представителство пред КАТ с тези данни:',
    fields: [
      { key: 'principal_name', label: 'Упълномощител (три имена)', placeholder: 'Иван Петров Георгиев' },
      { key: 'principal_egn', label: 'ЕГН на упълномощителя', placeholder: '8501010000' },
      { key: 'agent_name', label: 'Пълномощник (три имена)', placeholder: 'Мария Иванова Димитрова' },
      { key: 'agent_egn', label: 'ЕГН на пълномощника', placeholder: '9001010000' },
      { key: 'purpose', label: 'Цел на пълномощното', placeholder: 'Пререгистрация на МПС, вземане на документи...' },
      { key: 'car', label: 'Автомобил (ако е приложимо)', placeholder: 'VW Golf 2018, СА1234АА' },
    ],
  },
  {
    icon: '📄',
    title: 'Молба за издаване на документ',
    desc: 'Молба до КАТ или административен орган',
    prompt: 'Генерирай молба за издаване на документ с тези данни:',
    fields: [
      { key: 'name', label: 'Три имена', placeholder: 'Иван Петров Георгиев' },
      { key: 'egn', label: 'ЕГН', placeholder: '8501010000' },
      { key: 'address', label: 'Адрес', placeholder: 'гр. София, ул. Витоша 1' },
      { key: 'document', label: 'Какъв документ искаш', placeholder: 'Дубликат на шофьорска книжка' },
      { key: 'reason', label: 'Причина', placeholder: 'Изгубена при...' },
    ],
  },
  {
    icon: '📄',
    title: 'Декларация за съхранение',
    desc: 'Декларация за съхранение на МПС (при дълго спиране)',
    prompt: 'Генерирай декларация за съхранение на МПС с тези данни:',
    fields: [
      { key: 'name', label: 'Три имена', placeholder: 'Иван Петров Георгиев' },
      { key: 'egn', label: 'ЕГН', placeholder: '8501010000' },
      { key: 'address', label: 'Адрес', placeholder: 'гр. София, ул. Витоша 1' },
      { key: 'car', label: 'Автомобил (марка, модел)', placeholder: 'VW Golf 2018' },
      { key: 'reg_number', label: 'Регистрационен номер', placeholder: 'СА1234АА' },
      { key: 'storage_address', label: 'Адрес на съхранение', placeholder: 'гр. София, ул. Гаражна 5' },
      { key: 'period', label: 'Период на съхранение', placeholder: '01.01.2026 — 31.12.2026' },
    ],
  },
];

export default function DokumentiPage() {
  const [selectedDoc, setSelectedDoc] = useState<DocType | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [generatedDoc, setGeneratedDoc] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const openDoc = (doc: DocType) => {
    setSelectedDoc(doc);
    setFormData({});
    setGeneratedDoc('');
  };

  const closeDoc = () => {
    setSelectedDoc(null);
    setGeneratedDoc('');
  };

  const generate = async () => {
    if (!selectedDoc || loading) return;

    const fieldsSummary = selectedDoc.fields
      .map(f => `${f.label}: ${formData[f.key] || '(не е въведено)'}`)
      .join('\n');

    const prompt = `${selectedDoc.prompt}\n\n${fieldsSummary}\n\nМоля генерирай пълен, готов за печат документ на официален български език.`;

    setLoading(true);
    setGeneratedDoc('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: prompt }],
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
        setGeneratedDoc(accumulated);
      }
    } catch {
      setGeneratedDoc('❌ Грешка при генерирането. Опитай отново.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(generatedDoc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-[#F8F9FA]">
        <div className="max-w-4xl mx-auto px-4 py-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#1A1A1A] mb-6 transition-colors">
            <ArrowLeft size={16} /> Обратно
          </Link>

          <div className="text-center mb-10">
            <div className="text-4xl mb-3">📋</div>
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Документи за 30 секунди</h1>
            <p className="text-[#6B7280]">Попълни полетата и AI генерира готов документ за теб.</p>
          </div>

          {/* Doc cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DOC_TYPES.map((doc, i) => (
              <button
                key={i}
                onClick={() => openDoc(doc)}
                className="card p-5 text-left hover:shadow-md hover:border-[#378ADD] transition-all group"
              >
                <div className="text-2xl mb-3">{doc.icon}</div>
                <h3 className="font-semibold text-[#1A1A1A] mb-1 group-hover:text-[#378ADD] transition-colors">{doc.title}</h3>
                <p className="text-sm text-[#6B7280]">{doc.desc}</p>
                <span className="mt-3 inline-block text-xs text-[#378ADD] font-semibold">Генерирай →</span>
              </button>
            ))}
          </div>
        </div>

        {/* Modal */}
        {selectedDoc && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-[#E5E7EB]">
                <div>
                  <h2 className="text-lg font-bold text-[#1A1A1A]">{selectedDoc.title}</h2>
                  <p className="text-sm text-[#6B7280]">{selectedDoc.desc}</p>
                </div>
                <button onClick={closeDoc} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <X size={20} className="text-[#6B7280]" />
                </button>
              </div>

              <div className="p-6">
                {!generatedDoc ? (
                  <>
                    <div className="space-y-4 mb-6">
                      {selectedDoc.fields.map((field) => (
                        <div key={field.key}>
                          <label className="block text-sm font-medium text-[#1A1A1A] mb-1">{field.label}</label>
                          <input
                            type="text"
                            value={formData[field.key] || ''}
                            onChange={e => setFormData(prev => ({ ...prev, [field.key]: e.target.value }))}
                            placeholder={field.placeholder}
                            className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#378ADD] focus:border-transparent"
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={generate}
                      disabled={loading}
                      className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-40"
                    >
                      {loading ? (
                        <><Loader2 size={18} className="animate-spin" /> Генерира...</>
                      ) : (
                        '📄 Генерирай документа'
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    <div className="relative">
                      <pre className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl p-4 text-sm text-[#1A1A1A] whitespace-pre-wrap font-mono leading-relaxed max-h-96 overflow-y-auto">
                        {generatedDoc}
                      </pre>
                      <button
                        onClick={copyToClipboard}
                        className="absolute top-3 right-3 flex items-center gap-1.5 bg-white border border-[#E5E7EB] text-xs px-2.5 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        {copied ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
                        {copied ? 'Копирано!' : 'Копирай'}
                      </button>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => setGeneratedDoc('')}
                        className="flex-1 btn-secondary text-sm py-2.5"
                      >
                        ← Редактирай данните
                      </button>
                      <button
                        onClick={copyToClipboard}
                        className="flex-1 btn-primary text-sm py-2.5 flex items-center justify-center gap-2"
                      >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {copied ? 'Копирано!' : 'Копирай текста'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
