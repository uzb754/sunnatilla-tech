import React from 'react';
import { CheckCircle2, Video } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function RadarVideo() {
  const { theme } = useTheme();
  const radars = ["Neoline", "Silverstone F1", "Inspector", "Sochiz", "Sho-Me", "Miacontrol"];

  const bgClass = theme === 'cyberpunk' ? 'bg-slate-950 text-white' : theme === 'racing' ? 'bg-neutral-900 text-white' : 'bg-slate-50 text-slate-900';
  const cardClass = theme === 'cyberpunk' ? 'bg-slate-900 border-slate-800' : theme === 'racing' ? 'bg-neutral-800 border-neutral-700 rounded-none' : 'bg-white border-slate-200 rounded-2xl';

  return (
    <div className={`max-w-5xl mx-auto px-4 py-16 space-y-12 animate-fadeIn min-h-screen ${bgClass}`}>
      <h1 className="text-3xl md:text-5xl font-black text-center">Radar & Video Registrator Servisi</h1>
      
      <div className={`border p-8 shadow-xl grid md:grid-cols-2 gap-8 text-left ${cardClass}`}>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-orange-500">Antiradar Xizmatlari</h2>
          <p className="text-sm opacity-80">GPS bazalarni eng so'nggi talqinlarga yangilash va proshivka qilish.</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {radars.map((r, i) => (
              <span key={i} className="bg-slate-800 text-slate-200 px-3 py-1 rounded-md text-xs font-bold">{r}</span>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-500">Video Registrator Ta'mirlash</h2>
          <p className="text-sm opacity-80">Sifatsiz yozish, qotib qolish, batareya (akkumulyator) almashtirish va xotira kartasi muammolarini to'liq apparat darajasida tuzatish.</p>
        </div>
      </div>
    </div>
  );
}