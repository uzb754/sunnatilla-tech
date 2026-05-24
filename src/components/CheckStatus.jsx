import React, { useState } from 'react';
import { Search, Wrench, CheckCircle, Clock } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function CheckStatus() {
  const { theme } = useTheme();
  const [ticketId, setTicketId] = useState('');
  const [statusResult, setStatusResult] = useState(null);

  // Namuna uchun buyurtmalar bazasi
  const mockDatabase = {
    '1045': { name: 'Sunnatilla (Neoline 7500s)', status: 'repair', text: 'Ta\'mirlanmoqda', details: 'Plata qismidagi nosozlik bartaraf etilmoqda.' },
    '1046': { name: 'Asadbek (Silverstone F1)', status: 'ready', text: 'Tayyor, olib ketishingiz mumkin!', details: 'GPS baza yangilandi, apparat to\'liq sozlandi.' },
    '1047': { name: 'Jasur (Video registrator)', status: 'diagnostic', text: 'Diagnostika qilinmoqda', details: 'Kamera linzasi va batareyasi tekshirilmoqda.' },
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (mockDatabase[ticketId.trim()]) {
      setStatusResult(mockDatabase[ticketId.trim()]);
    } else {
      setStatusResult({ status: 'notfound', text: 'Kvitansiya topilmadi', details: 'Raqamni to\'g\'ri kiritganingizni qaytadan tekshiring.' });
    }
  };

  const cardStyles = theme === 'cyberpunk' ? 'bg-slate-900 border-slate-800' : theme === 'racing' ? 'bg-neutral-800 border-neutral-700 rounded-none transform -skew-x-1' : 'bg-white border-slate-200/80 rounded-2xl shadow-xl';
  const inputStyles = theme === 'apple' ? 'bg-slate-100 border-slate-200 text-slate-900 focus:bg-white' : 'bg-slate-950 border-slate-800 text-white focus:border-orange-500';

  return (
    <div className={`border p-6 md:p-8 max-w-2xl mx-auto shadow-md transition-all ${cardStyles}`}>
      <div className="text-left space-y-2 mb-6">
        <h3 className="text-xl font-black tracking-tight flex items-center gap-2">
          🔍 Buyurtma Holatini Tekshirish
        </h3>
        <p className="text-xs opacity-60">Sizga berilgan kvitansiya raqamini kiriting va qurilmangiz holatini onlayn bilib oling.</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input 
          type="text" 
          placeholder="Masalan: 1045" 
          value={ticketId}
          onChange={(e) => setTicketId(e.target.value)}
          className={`w-full px-4 py-3 rounded-xl text-sm font-bold border outline-none transition-all ${inputStyles}`}
        />
        <button type="submit" className={`px-6 py-3 font-bold text-sm text-white flex items-center gap-2 transition-all ${theme === 'racing' ? 'bg-red-600 rounded-none' : theme === 'apple' ? 'bg-slate-900 rounded-xl' : 'bg-orange-600 rounded-xl shadow-lg shadow-orange-500/20'}`}>
          <Search size={16} /> <span className="hidden sm:inline">Tekshirish</span>
        </button>
      </form>

      {statusResult && (
        <div className="mt-6 p-4 rounded-xl border border-dashed border-slate-700/50 text-left animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider opacity-60">
              {statusResult.name ? statusResult.name : 'Natija'}
            </span>
            
            {statusResult.status === 'diagnostic' && <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full flex items-center gap-1"><Clock size={12}/> Diagnostika</span>}
            {statusResult.status === 'repair' && <span className="text-xs font-bold text-blue-500 bg-blue-500/10 px-2.5 py-1 rounded-full flex items-center gap-1"><Wrench size={12}/> Ta'mirlanmoqda</span>}
            {statusResult.status === 'ready' && <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2.5 py-1 rounded-full flex items-center gap-1"><CheckCircle size={12}/> Tayyor</span>}
            {statusResult.status === 'notfound' && <span className="text-xs font-bold text-red-500 bg-red-500/10 px-2.5 py-1 rounded-full">Xato</span>}
          </div>
          <h4 className="text-base font-black mt-2">{statusResult.text}</h4>
          <p className="text-xs opacity-70 mt-1">{statusResult.details}</p>
        </div>
      )}
    </div>
  );
}