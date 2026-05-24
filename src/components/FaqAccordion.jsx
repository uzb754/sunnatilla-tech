import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function FaqAccordion() {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { q: "Antiradarni qanchada bir yangilab (обновление) turish kerak?", a: "Yo'llarda yangi fotoradarlar va kameralar tez-tez o'rnatilishi sababli, antiradarlarni har oyda kamida 1 marta yangilab turish tavsiya etiladi. Shunda siz ortiqcha jarimalardan saqlanasiz." },
    { q: "To'lovlarni qanday usulda qabul qilasiz?", a: "Bizda barcha turdagi to'lov shakllari mavjud: Naqd pul, Click, Payme, Uzum va plastik kartadan kartaga o'tkazmalar qabul qilinadi." },
    { q: "Video registrator qotib qolsa yoki o'chib qolsa nima qilish kerak?", a: "Bunga ko'pincha ichki batareya (akkumulyator) eskrishi yoki xotira kartasi (SD card) nosozligi sabab bo'ladi. Qurilmangizni markazimizga olib kelsangiz, 15-20 daqiqa ichida nosozlikni to'liq bartaraf etib beramiz." },
    { q: "Krujkalarga rasm tushirish uchun buyurtmani qancha vaqt oldin berish kerak?", a: "Krujkalarga rasm va tabriklarni joyida, professional uskunada 10-15 daqiqa ichida tayyorlab beramiz. Oldindan buyurtma berish shart emas." }
  ];

  const cardStyles = theme === 'cyberpunk' ? 'bg-slate-900 border-slate-800' : theme === 'racing' ? 'bg-neutral-800 border-neutral-700 rounded-none' : 'bg-white border-slate-200/80 rounded-2xl shadow-xl';

  return (
    <div className={`border p-6 md:p-8 max-w-3xl mx-auto text-left shadow-md transition-all ${cardStyles}`}>
      <h3 className="text-2xl font-black tracking-tight mb-6 flex items-center gap-2">
        💡 Ko'p Beriladigan Savollar (FAQ)
      </h3>
      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div key={idx} className="border-b border-slate-800/10 dark:border-slate-700/30 pb-3">
              <button 
                onClick={() => setActiveIndex(isOpen ? null : idx)}
                className="w-full flex justify-between items-center py-2 text-sm sm:text-base font-bold transition-all hover:text-orange-500 text-left gap-4"
              >
                <span>{faq.q}</span>
                <ChevronDown size={18} className={`transform transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180 text-orange-500' : ''}`} />
              </button>
              <div className={`transition-all duration-300 overflow-hidden text-xs sm:text-sm opacity-80 leading-relaxed ${isOpen ? 'max-h-40 mt-2' : 'max-h-0'}`}>
                {faq.a}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}