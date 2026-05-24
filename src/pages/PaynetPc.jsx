import React from 'react';
import { useTheme } from '../ThemeContext';

export default function PaynetPc() {
  const { theme } = useTheme();
  const services = [
    { title: "PAYNET To'lovlari", desc: "Mobiuz, Ucell, Beeline, Uzmobile va barcha kommunal to'lovlarni bir zumda to'lash." },
    { title: "Kserokopiya & Skaner", desc: "Hujjatlarni yuqori sifatli nusxalash va printerdan chiqarib berish." },
    { title: "Onlayn Hujjatlar (my.gov.uz)", desc: "Onlayn ishonchnomalar, arizalar va elektron davlat xizmatlari." },
    { title: "Krujkalarga Foto Tushirish", desc: "Buyurtma asosida chiroyli foto-krujkalar tayyorlab berish (Ajoyib sovg'a)." },
  ];

  const bgClass = theme === 'cyberpunk' ? 'bg-slate-950 text-white' : theme === 'racing' ? 'bg-neutral-900 text-white' : 'bg-slate-50 text-slate-900';
  const cardClass = theme === 'cyberpunk' ? 'bg-slate-900 border-slate-800' : theme === 'racing' ? 'bg-neutral-800 border-neutral-700 rounded-none' : 'bg-white border-slate-200 rounded-2xl';

  return (
    <div className={`max-w-5xl mx-auto px-4 py-16 space-y-12 animate-fadeIn min-h-screen ${bgClass}`}>
      <h1 className="text-3xl md:text-5xl font-black text-center">Paynet & Kompyuter Xizmatlari</h1>
      <div className="grid sm:grid-cols-2 gap-6 text-left">
        {services.map((item, idx) => (
          <div key={idx} className={`border p-6 shadow-md ${cardClass}`}>
            <h3 className="text-xl font-bold text-green-500 mb-2">{item.title}</h3>
            <p className="opacity-70 text-xs leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}