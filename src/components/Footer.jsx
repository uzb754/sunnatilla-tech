import React, { useState } from 'react';
import { Phone, Send, Copy, Check } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function Footer() {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  // Siz yuborgan rasm bo'yicha aniq koordinatali Google Maps havolasi (Telegram uchun)
  const locationLink = "https://maps.google.com/?q=41.234728,69.272277"; 

  const handleCopy = () => {
    navigator.clipboard.writeText(locationLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const bg = {
    cyberpunk: 'bg-slate-950 text-slate-400 border-t border-orange-500/20',
    apple: 'bg-slate-50 text-slate-600 border-t border-slate-200',
    racing: 'bg-neutral-950 text-neutral-400 border-t-2 border-red-600'
  };

  return (
    <footer className={`py-12 mt-20 transition-all duration-300 ${bg[theme]}`}>
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-sm text-left items-start">
        
        {/* Ma'lumotlar va Lokatsiya nusxalash */}
        <div className="space-y-4">
          <h4 className={`font-bold text-base uppercase tracking-wide ${theme === 'racing' ? 'text-red-500' : 'text-orange-500'}`}>📍 Manzilimiz</h4>
          <p className={theme === 'apple' ? 'text-slate-800 font-medium' : 'text-slate-300'}>
            Sergeli tumani, Xonobod mahallasi, <br />
            Dadaxodjayev ko'chasi (Jokey choyxonasi yaqinida). <br />
            <span className="text-xs opacity-60">(Mo'ljal: Antiradar & Paynet binosi)</span>
          </p>
          
          <button 
            onClick={handleCopy}
            className={`px-4 py-2 text-xs font-bold flex items-center gap-2 border transition-all ${
              theme === 'apple' ? 'border-slate-300 bg-white text-slate-800 rounded-lg hover:bg-slate-100' : 'border-slate-800 bg-slate-900 text-white rounded-lg hover:border-orange-500'
            }`}
          >
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            {copied ? "Lokatsiya nusxalandi!" : "Lokatsiyani nusxalash (Telegram uchun)"}
          </button>
        </div>

        {/* Aloqa bo'limi */}
        <div className="space-y-3">
          <h4 className={`font-bold text-base uppercase tracking-wide ${theme === 'racing' ? 'text-red-500' : 'text-orange-500'}`}>📞 Aloqa & Ish Vaqti</h4>
          <div className="space-y-2 font-semibold">
            <p className="flex items-center gap-2"><Phone size={16}/> +998 90 023-30-30</p>
            <p className="flex items-center gap-2"><Send size={16}/> @SUNNATILLA1011</p>
          </div>
          <p className="pt-2 text-xs opacity-80">
            Har kuni (Haftada 7 kun): <span className="text-orange-500 font-bold">09:00 - 20:00</span> <br />
            Tushliksiz xizmat ko'rsatamiz.
          </p>
        </div>

        {/* 🗺️ ROSTAKAM INTERAKTIV GOOGLE XARITA (Siz yuborgan aniq koordinatada) */}
        <div className="w-full h-44 rounded-xl overflow-hidden border border-slate-800/50 shadow-lg bg-slate-900">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1m3!1d3000.916127110967!2d69.272277!3d41.234728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE0JzA1LjAiTiA2OcKwMTYnMjAuMiJF!5e0!3m2!1suz!2s!4v1716584000000!5m2!1suz!2s" 
            className="w-full h-full border-0" 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Sunnatilla Tech Real Location"
          ></iframe>
        </div>

      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-slate-900/10 dark:border-slate-900 text-center text-xs opacity-50">
        © {new Date().getFullYear()} SUNNATILLA TECH. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}