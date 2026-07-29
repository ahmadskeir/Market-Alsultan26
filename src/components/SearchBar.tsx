import React from 'react';
import { Search, X, Smartphone } from 'lucide-react';
import { Language } from '../types';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  lang: Language;
  onOpenDownloadApp?: () => void;
  isOpen?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, lang, onOpenDownloadApp, isOpen = true }) => {
  return (
    <div className="relative w-full max-w-md mx-auto sm:max-w-xl md:max-w-3xl my-2 px-4 space-y-2 font-['Cairo']">
      {/* 🟢/🔴 Store Open/Closed Status Box directly above Search Bar */}
      <div
        className={`w-full py-2.5 px-4 rounded-2xl text-center font-extrabold text-sm sm:text-base text-white shadow-lg transition-all flex items-center justify-center gap-2.5 border ${
          isOpen
            ? 'bg-emerald-600 border-emerald-400/50 shadow-emerald-950/50'
            : 'bg-red-600 border-red-400/50 shadow-red-950/50'
        }`}
      >
        <span className="relative flex h-3 w-3 items-center justify-center">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isOpen ? 'bg-emerald-200' : 'bg-red-200'} opacity-75`} />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
        <span>
          {isOpen
            ? (lang === 'ar' ? 'مفتوح 🟢' : 'OPEN 🟢')
            : (lang === 'ar' ? 'مغلق 🔴' : 'CLOSED 🔴')}
        </span>
      </div>

      <div className="relative flex items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={lang === 'ar' ? 'ابحث عن البقالة...' : 'Search groceries...'}
          className="w-full bg-[#161820] text-gray-100 placeholder-gray-500 text-sm font-medium rounded-2xl py-3 pr-12 pl-10 border border-[#252834] focus:outline-none focus:border-[#FF2E4D]/80 focus:ring-1 focus:ring-[#FF2E4D]/50 transition-all shadow-inner"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        />
        
        {/* Search Icon */}
        <div className="absolute right-4 pointer-events-none text-gray-400">
          <Search className="w-5 h-5 text-gray-400" />
        </div>

        {/* Clear Icon Button */}
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute left-3 p-1 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Prominent App Download Button Row in clean empty space below search */}
      {onOpenDownloadApp && (
        <div className="flex items-center justify-between gap-2 px-1 text-xs">
          <div className="flex items-center gap-1.5 text-gray-400 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{lang === 'ar' ? 'ماركت السلطان بانياس' : 'Alsultan Market Baniyas'}</span>
          </div>

          <button
            onClick={onOpenDownloadApp}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white text-[11px] sm:text-xs font-black shadow-md shadow-red-600/30 transition-all active:scale-95 border border-red-400/30 cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
            <span>{lang === 'ar' ? 'حمل التطبيق الآن 📱' : 'Download Mobile App 📱'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
