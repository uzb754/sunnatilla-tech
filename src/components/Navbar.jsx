import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, Palette, Menu, X } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function Navbar() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false); // Mobil menyu holati

  // Har bir dizayn (theme) uchun alohida navbar stillari
  const navStyles = {
    cyberpunk: 'bg-slate-950/95 border-b border-orange-500/30 text-white',
    apple: 'bg-white/80 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm',
    racing: 'bg-neutral-950 border-b-2 border-red-600 text-white'
  };

  // Aktiv sahifa tugmachasining stili
  const btnActive = (path) => {
    if (location.pathname !== path) {
      return theme === 'apple' ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-orange-500';
    }
    if (theme === 'apple') return 'bg-slate-950 text-white rounded-lg';
    if (theme === 'racing') return 'bg-red-600 text-white rounded-none italic font-bold';
    return 'bg-orange-600 text-white rounded-lg shadow-[0_0_15px_rgba(249,115,22,0.4)]';
  };

  return (
    <nav className={`sticky top-0 z-50 h-20 transition-all duration-300 ${navStyles[theme]}`}>
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2 z-50">
          <div className={`p-2 rounded-xl text-white transition-all ${
            theme === 'racing' ? 'bg-red-600 rounded-none transform -skew-x-12' : 
            theme === 'apple' ? 'bg-slate-900' : 
            'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]'
          }`}>
            <Cpu size={22} />
          </div>
          <span className={`font-black text-base sm:text-lg tracking-tight ${theme === 'apple' ? 'text-slate-900' : 'text-white'}`}>
            SUNNATILLA <span className={theme === 'racing' ? 'text-red-500 italic' : 'text-orange-500'}>TECH</span>
          </span>
        </Link>
        
        {/* 💻 KOMPYUTER UCHUN MENYU (Katta ekranlarda ko'rinadi) */}
        <div className="hidden md:flex items-center space-x-6">
          <div className={`flex p-1 rounded-xl space-x-1 ${theme === 'apple' ? 'bg-slate-100' : 'bg-slate-900/40'}`}>
            <Link to="/" className={`px-4 py-1.5 text-sm font-medium transition-all ${btnActive('/')}`}>Asosiy</Link>
            <Link to="/radar-video" className={`px-4 py-1.5 text-sm font-medium transition-all ${btnActive('/radar-video')}`}>Radar & Video</Link>
            <Link to="/paynet-pc" className={`px-4 py-1.5 text-sm font-medium transition-all ${btnActive('/paynet-pc')}`}>Paynet & PC</Link>
          </div>

          {/* Kompyuter uchun Dizayn Selektor */}
          <div className="relative group py-2"> 
            <button className={`p-2 rounded-lg border flex items-center gap-1 text-xs font-bold transition-all ${
              theme === 'apple' ? 'border-slate-300 text-slate-700 bg-slate-50' : 'border-slate-800 text-slate-300 bg-slate-900'
            }`}>
              <Palette size={16} /> <span>Dizayn</span>
            </button>
            <div className="absolute right-0 top-full pt-1 w-44 hidden group-hover:block z-50">
              <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden text-white">
                <button onClick={() => setTheme('cyberpunk')} className="w-full text-left px-4 py-3 text-xs font-semibold hover:bg-orange-600 transition-colors">⚡ Cyberpunk</button>
                <button onClick={() => setTheme('apple')} className="w-full text-left px-4 py-3 text-xs font-semibold hover:bg-slate-700 transition-colors border-t border-slate-800">🍏 Apple Style</button>
                <button onClick={() => setTheme('racing')} className="w-full text-left px-4 py-3 text-xs font-semibold hover:bg-red-600 transition-colors border-t border-slate-800">🏁 Dark Racing</button>
              </div>
            </div>
          </div>
        </div>

        {/* 📱 MOBIL UCHUN BURGER TUGMASI (Faqat telefonlarda chiqadi) */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-2 rounded-lg z-50 outline-none focus:ring-1 focus:ring-orange-500"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* 📱 MOBIL PANEL (Ochilib yopiladigan 3 ta chiziq bosilganda) */}
      <div className={`fixed inset-0 top-0 left-0 w-full h-screen bg-slate-950/95 z-40 flex flex-col justify-center items-center space-y-6 transition-all duration-300 md:hidden ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}>
        {/* Sahifalar */}
        <div className="flex flex-col items-center space-y-4 w-full px-6">
          <Link to="/" onClick={() => setIsOpen(false)} className={`w-full text-center py-3 text-lg font-bold border border-slate-800 rounded-xl ${location.pathname === '/' ? 'bg-orange-600 text-white' : 'text-slate-300'}`}>Asosiy</Link>
          <Link to="/radar-video" onClick={() => setIsOpen(false)} className={`w-full text-center py-3 text-lg font-bold border border-slate-800 rounded-xl ${location.pathname === '/radar-video' ? 'bg-orange-600 text-white' : 'text-slate-300'}`}>Radar & Video</Link>
          <Link to="/paynet-pc" onClick={() => setIsOpen(false)} className={`w-full text-center py-3 text-lg font-bold border border-slate-800 rounded-xl ${location.pathname === '/paynet-pc' ? 'bg-orange-600 text-white' : 'text-slate-300'}`}>Paynet & PC</Link>
        </div>

        {/* Mobil uchun Dizayn Tanlash bo'limi */}
        <div className="w-full px-6 pt-6 border-t border-slate-900 space-y-3">
          <p className="text-xs text-center text-slate-500 font-bold uppercase tracking-wider">Mavzuni o'zgartirish</p>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => { setTheme('cyberpunk'); setIsOpen(false); }} className={`py-2.5 text-xs font-bold rounded-lg border border-slate-800 ${theme === 'cyberpunk' ? 'bg-orange-600 text-white' : 'bg-slate-900 text-slate-300'}`}>⚡ Cyber</button>
            <button onClick={() => { setTheme('apple'); setIsOpen(false); }} className={`py-2.5 text-xs font-bold rounded-lg border border-slate-800 ${theme === 'apple' ? 'bg-white text-slate-950' : 'bg-slate-900 text-slate-300'}`}>🍏 Apple</button>
            <button onClick={() => { setTheme('racing'); setIsOpen(false); }} className={`py-2.5 text-xs font-bold rounded-lg border border-slate-800 ${theme === 'racing' ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-300'}`}>🏁 Sport</button>
          </div>
        </div>
      </div>
    </nav>
  );
}