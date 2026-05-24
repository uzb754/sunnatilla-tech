import React from 'react';
import { Phone, Send, MapPin, Shield, Video, Layers, CheckCircle2, Copy, Printer, CreditCard } from 'lucide-react';
import { useTheme } from '../ThemeContext';
import FaqAccordion from '../components/FaqAccordion';

export default function Home() {
  const { theme } = useTheme();

  const styles = {
    cyberpunk: {
      bg: 'bg-slate-950 text-white',
      hero: 'bg-slate-950 border-b border-orange-500/20',
      card: 'bg-slate-900 border-slate-800 hover:border-orange-500/50 text-white',
      btn: 'bg-gradient-to-r from-orange-500 to-amber-600 shadow-[0_0_15px_rgba(249,115,22,0.4)] text-white rounded-xl',
      textAccent: 'bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent',
      title: 'text-white'
    },
    apple: {
      bg: 'bg-slate-50 text-slate-900',
      hero: 'bg-white border-b border-slate-100',
      card: 'bg-white border-slate-200/60 hover:shadow-xl text-slate-900 rounded-2xl',
      btn: 'bg-slate-900 hover:bg-slate-800 text-white rounded-xl',
      textAccent: 'text-slate-900 underline decoration-slate-400',
      title: 'text-slate-900 font-black'
    },
    racing: {
      bg: 'bg-neutral-900 text-white',
      hero: 'bg-neutral-950 border-b-2 border-red-600',
      card: 'bg-neutral-800 border-neutral-700 hover:border-red-600 rounded-none transform -skew-x-2 text-white',
      btn: 'bg-red-600 hover:bg-red-700 text-white font-black rounded-none uppercase italic tracking-wider',
      textAccent: 'text-red-500 italic uppercase tracking-wide',
      title: 'text-white italic font-black'
    }
  };

  const current = styles[theme];

  // Do'koningizdagi asosiy top brendlar
  const brands = ["NEOLINE", "SILVERSTONE F1", "INSPECTOR", "SOCHIZ"];

  return (
    <div className={`relative transition-all duration-300 pb-20 animate-fadeIn ${current.bg}`}>
      
      {/* 🚀 TELEFONDA HAMMA VAQT KO'RINIB TURUVCHI TEZKOR ALOQA TUGMALARI */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 md:hidden">
        <a 
          href="https://t.me/SUNNATILLA1011" 
          target="_blank" 
          rel="noreferrer"
          className="bg-[#24A1DE] text-white p-3.5 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center animate-bounce"
        >
          <Send size={24} />
        </a>
        <a 
          href="tel:+998900233030" 
          className="bg-green-600 text-white p-3.5 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center"
        >
          <Phone size={24} />
        </a>
      </div>

      {/* Hero Section */}
      <div className={`relative pt-24 pb-24 text-center overflow-hidden ${current.hero}`}>
        <div className="max-w-4xl mx-auto px-4 space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-slate-800/40 border border-slate-700/50 px-4 py-1.5 rounded-full text-slate-300 text-xs font-semibold">
            <MapPin size={14} className="text-orange-500" /> Sergeli Xonobod • Dadaxodjayev ko'chasi
          </div>
          <h1 className={`text-4xl sm:text-6xl tracking-tight leading-none ${current.title}`}>
            Antiradar, Video Registrator va <br />
            <span className={current.textAccent}>Kompyuter Xizmatlari</span>
          </h1>
          <p className="text-base md:text-lg opacity-70 max-w-2xl mx-auto">
            Eng so'nggi proshivka, GPS bazalar. Sifatli apparat ta'mirlash, kserokopiya va barcha Paynet xizmatlari bir joyda!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <a href="tel:+998900233030" className={`px-8 py-4 font-bold transition-all flex items-center justify-center gap-2 ${current.btn}`}>
              <Phone size={18} /> +998 90 023-30-30
            </a>
          </div>
        </div>
      </div>

      {/* 🏁 2. BRENDLAR BO'LIMI */}
      <div className="max-w-6xl mx-auto px-4 mt-12">
        <p className="text-center text-xs opacity-50 uppercase tracking-widest font-bold mb-4">Xizmat ko'rsatiladigan asosiy brendlar</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {brands.map((b, i) => (
            <div key={i} className="p-4 border border-slate-800/60 bg-slate-900/20 rounded-xl text-center font-black tracking-wider text-sm opacity-80 hover:opacity-100 transition-opacity">
              {b}
            </div>
          ))}
        </div>
      </div>

      {/* Xizmatlar Grid bo'limi */}
      <div className="max-w-6xl mx-auto px-4 mt-16 space-y-8">
        <div className="grid md:grid-cols-2 gap-8 text-left">
          
          {/* Antiradar Card */}
          <div className={`border p-8 shadow-md flex flex-col justify-between transition-all group ${current.card}`}>
            <div className="space-y-4">
              <div className="flex gap-2">
                <div className="bg-red-500/10 text-red-500 p-3 rounded-xl"><Shield size={24} /></div>
                <div className="bg-blue-500/10 text-blue-500 p-3 rounded-xl"><Video size={24} /></div>
              </div>
              <h3 className="text-2xl font-bold">Antiradar & Video Registrator</h3>
              <p className="opacity-70 text-sm leading-relaxed">
                Neoline, Silverstone F1, Inspector, Sochiz brendlarini yangi xaritalarga yangilash (обновление) va proshivka qilish. Nosoz registratorlarni to'liq ta'mirlash.
              </p>
            </div>
          </div>

          {/* Paynet Card */}
          <div className={`border p-8 shadow-md flex flex-col justify-between transition-all group ${current.card}`}>
            <div className="space-y-4">
              <div className="bg-green-500/10 text-green-500 p-3 rounded-xl w-fit"><Layers size={24} /></div>
              <h3 className="text-2xl font-bold">PAYNET & Kompyuter</h3>
              <p className="opacity-70 text-sm leading-relaxed">
                Sifatli kserokopiya, my.gov.uz portali orqali onlayn ishonchnomalar, arizalar olish, mobil operatorlar (Mobiuz, Ucell, Beeline, Uzmobile) uchun to'lovlar hamda kartadan kartaga o'tkazmalar.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 🛡️ 4. KAFOLAT VA ISHONCH BADGELARI */}
      <div className="max-w-6xl mx-auto px-4 mt-20 grid sm:grid-cols-3 gap-6 text-left">
        <div className="flex gap-3 items-start p-4 border border-slate-800/40 rounded-xl bg-slate-900/10">
          <CheckCircle2 className="text-orange-500 flex-shrink-0" size={22} />
          <div>
            <h4 className="font-bold text-sm">Tezkor Yangilash</h4>
            <p className="text-xs opacity-60 mt-0.5">Antiradar va GPS xaritalarni 10-15 daqiqada professional darajada joyida yangilab beramiz.</p>
          </div>
        </div>
        <div className="flex gap-3 items-start p-4 border border-slate-800/40 rounded-xl bg-slate-900/10">
          <CheckCircle2 className="text-orange-500 flex-shrink-0" size={22} />
          <div>
            <h4 className="font-bold text-sm">Hamyonbop Narxlar</h4>
            <p className="text-xs opacity-60 mt-0.5">Kserokopiya, raspechatka hamda barcha turdagi kommunal to'lov xizmatlari eng maqbul narxlarda.</p>
          </div>
        </div>
        <div className="flex gap-3 items-start p-4 border border-slate-800/40 rounded-xl bg-slate-900/10">
          <CheckCircle2 className="text-orange-500 flex-shrink-0" size={22} />
          <div>
            <h4 className="font-bold text-sm">Rasmiy Kafolat</h4>
            <p className="text-xs opacity-60 mt-0.5">Barcha o'rnatilgan proshivka va texnik ta'mirlash xizmatlarimizga to'liq ishonch va kafolat beriladi.</p>
          </div>
        </div>
      </div>

      {/* SAVOL-JAVOBLAR (FAQ) BO'LIMI */}
      <div className="max-w-6xl mx-auto px-4 mt-20">
        <FaqAccordion />
      </div>

    </div>
  );
}