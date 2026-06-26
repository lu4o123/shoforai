'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, Car } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface CarReminder {
  id: string;
  plate: string;
  insurance: string;
  inspection: string;
  vignette: string;
}

function getDaysUntil(dateStr: string): number | null {
  if (!dateStr) return null;
  const target = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function StatusBadge({ days }: { days: number | null }) {
  if (days === null) return <span className="text-xs text-[#9CA3AF]">—</span>;

  if (days < 0) {
    return <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">🔴 Изтекъл</span>;
  }
  if (days <= 7) {
    return <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">🔴 {days} дни</span>;
  }
  if (days <= 30) {
    return <span className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-full">🟡 {days} дни</span>;
  }
  return <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">🟢 {days} дни</span>;
}

const STORAGE_KEY = 'shoforai_reminders';

export default function NapomnyaniPage() {
  const [cars, setCars] = useState<CarReminder[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ plate: '', insurance: '', inspection: '', vignette: '' });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setCars(JSON.parse(saved));
  }, []);

  const save = (updated: CarReminder[]) => {
    setCars(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const addCar = () => {
    if (!form.plate.trim()) return;
    const newCar: CarReminder = {
      id: Date.now().toString(),
      plate: form.plate.trim().toUpperCase(),
      insurance: form.insurance,
      inspection: form.inspection,
      vignette: form.vignette,
    };
    save([...cars, newCar]);
    setForm({ plate: '', insurance: '', inspection: '', vignette: '' });
    setShowForm(false);
  };

  const removeCar = (id: string) => {
    save(cars.filter(c => c.id !== id));
  };

  const getWorstStatus = (car: CarReminder) => {
    const days = [
      getDaysUntil(car.insurance),
      getDaysUntil(car.inspection),
      getDaysUntil(car.vignette),
    ].filter(d => d !== null) as number[];

    if (days.length === 0) return 'none';
    const min = Math.min(...days);
    if (min < 0) return 'red';
    if (min <= 7) return 'red';
    if (min <= 30) return 'yellow';
    return 'green';
  };

  const borderClass = (car: CarReminder) => {
    const s = getWorstStatus(car);
    if (s === 'red') return 'border-l-4 border-l-red-500';
    if (s === 'yellow') return 'border-l-4 border-l-yellow-400';
    if (s === 'green') return 'border-l-4 border-l-green-500';
    return '';
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-[#F8F9FA]">
        <div className="max-w-3xl mx-auto px-4 py-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#1A1A1A] mb-6 transition-colors">
            <ArrowLeft size={16} /> Обратно
          </Link>

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-1">🔔 Напомняния</h1>
              <p className="text-[#6B7280] text-sm">Следи важните дати за колата си. Данните се пазят само в браузъра ти.</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary flex items-center gap-2 text-sm py-2.5 px-4"
            >
              <Plus size={18} />
              Добави кола
            </button>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mb-6 text-xs">
            <span className="flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1.5 rounded-full font-medium">🟢 Повече от 30 дни</span>
            <span className="flex items-center gap-1.5 text-yellow-600 bg-yellow-50 px-3 py-1.5 rounded-full font-medium">🟡 8–30 дни</span>
            <span className="flex items-center gap-1.5 text-red-600 bg-red-50 px-3 py-1.5 rounded-full font-medium">🔴 По-малко от 7 дни или изтекъл</span>
          </div>

          {/* Cars list */}
          {cars.length === 0 ? (
            <div className="card p-12 text-center">
              <Car size={40} className="mx-auto text-[#D1D5DB] mb-4" />
              <p className="text-[#6B7280] font-medium mb-2">Нямаш добавени коли</p>
              <p className="text-sm text-[#9CA3AF]">Добави колата си, за да следиш важните дати.</p>
              <button onClick={() => setShowForm(true)} className="btn-primary mt-4 text-sm py-2.5 px-5 inline-flex items-center gap-2">
                <Plus size={16} /> Добави кола
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cars.map(car => (
                <div key={car.id} className={`card p-5 ${borderClass(car)}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#EFF6FF] flex items-center justify-center">
                        <Car size={20} className="text-[#378ADD]" />
                      </div>
                      <div>
                        <div className="font-bold text-lg text-[#1A1A1A] tracking-wide">{car.plate}</div>
                        <div className="text-xs text-[#9CA3AF]">Регистрационен номер</div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeCar(car.id)}
                      className="p-2 rounded-lg text-[#9CA3AF] hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-[#F8F9FA] rounded-xl p-3">
                      <p className="text-xs text-[#6B7280] mb-1">🛡️ Застраховка</p>
                      <p className="text-sm font-medium text-[#1A1A1A]">{car.insurance || '—'}</p>
                      <StatusBadge days={getDaysUntil(car.insurance)} />
                    </div>
                    <div className="bg-[#F8F9FA] rounded-xl p-3">
                      <p className="text-xs text-[#6B7280] mb-1">🔧 Технически преглед</p>
                      <p className="text-sm font-medium text-[#1A1A1A]">{car.inspection || '—'}</p>
                      <StatusBadge days={getDaysUntil(car.inspection)} />
                    </div>
                    <div className="bg-[#F8F9FA] rounded-xl p-3">
                      <p className="text-xs text-[#6B7280] mb-1">🛣️ Винетка</p>
                      <p className="text-sm font-medium text-[#1A1A1A]">{car.vignette || '—'}</p>
                      <StatusBadge days={getDaysUntil(car.vignette)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add car modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
              <div className="flex items-center justify-between p-6 border-b border-[#E5E7EB]">
                <h2 className="text-lg font-bold">Добави кола</h2>
                <button onClick={() => setShowForm(false)} className="p-2 rounded-lg hover:bg-gray-100">
                  <Plus size={18} className="rotate-45 text-[#6B7280]" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Регистрационен номер *</label>
                  <input
                    type="text"
                    value={form.plate}
                    onChange={e => setForm(p => ({ ...p, plate: e.target.value }))}
                    placeholder="СА1234АА"
                    className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#378ADD] uppercase"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Изтичане на застраховката</label>
                  <input
                    type="date"
                    value={form.insurance}
                    onChange={e => setForm(p => ({ ...p, insurance: e.target.value }))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#378ADD]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Изтичане на технически преглед</label>
                  <input
                    type="date"
                    value={form.inspection}
                    onChange={e => setForm(p => ({ ...p, inspection: e.target.value }))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#378ADD]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Изтичане на винетка</label>
                  <input
                    type="date"
                    value={form.vignette}
                    onChange={e => setForm(p => ({ ...p, vignette: e.target.value }))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#378ADD]"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowForm(false)} className="flex-1 btn-secondary text-sm py-2.5">Отказ</button>
                  <button
                    onClick={addCar}
                    disabled={!form.plate.trim()}
                    className="flex-1 btn-primary text-sm py-2.5 disabled:opacity-40"
                  >
                    Добави
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
