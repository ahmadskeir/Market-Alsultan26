import React from 'react';
import { MapPin } from 'lucide-react';
import { Language } from '../types';

interface LandingPageProps {
  lang: Language;
  onSelectShopNow: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onSelectShopNow,
}) => {
  return (
    <div dir="rtl" className="relative min-h-screen w-full bg-white text-gray-900 font-['Cairo'] flex flex-col justify-between overflow-x-hidden select-none">
      
      {/* Background Halftone Red Dots Pattern (Top Corners) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="red-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="2" fill="#E60012" opacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#red-dots)" />
        </svg>
      </div>

      {/* Main Centered Content Container */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-8 pb-12 max-w-lg mx-auto w-full text-center">
        
        {/* 1. WELCOME TO Title */}
        <div className="relative mb-2">
          <h1 className="text-4xl sm:text-5xl font-black italic tracking-wider text-[#D00000] font-sans drop-shadow-sm transform -rotate-2">
            WELCOME TO
          </h1>
          {/* Red Swoosh Brush Underline */}
          <svg className="w-48 sm:w-56 h-4 mx-auto -mt-1" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12C50 4 150 2 195 10C140 16 60 18 5 12Z" fill="#D00000" />
          </svg>
        </div>

        {/* 2. Red Shopping Cart Graphic */}
        <div className="my-4 relative flex justify-center items-center">
          <div className="w-44 h-36 sm:w-52 sm:h-44 relative flex items-center justify-center">
            <svg viewBox="0 0 200 160" className="w-full h-full drop-shadow-md">
              {/* Cart Body Base Red */}
              <path
                d="M30 30 L60 30 L80 100 L160 100 L180 40 L55 40"
                fill="none"
                stroke="#D00000"
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Cart Inner Solid Bucket */}
              <path
                d="M60 42 L176 42 L158 92 L72 92 Z"
                fill="#E60012"
              />
              {/* White Grill Horizontal Stripes */}
              <line x1="68" y1="56" x2="170" y2="56" stroke="#FFFFFF" strokeWidth="4" />
              <line x1="71" y1="70" x2="164" y2="70" stroke="#FFFFFF" strokeWidth="4" />
              <line x1="74" y1="84" x2="158" y2="84" stroke="#FFFFFF" strokeWidth="4" />

              {/* Black Wheels with White Center */}
              <circle cx="85" cy="120" r="14" fill="#111111" />
              <circle cx="85" cy="120" r="5" fill="#FFFFFF" />
              
              <circle cx="145" cy="120" r="14" fill="#111111" />
              <circle cx="145" cy="120" r="5" fill="#FFFFFF" />

              {/* Wheel Shadow */}
              <ellipse cx="115" cy="138" rx="55" ry="4" fill="#D00000" opacity="0.25" />
            </svg>
          </div>
        </div>

        {/* 3. Store Name: MARKET ALSULTAN */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-black italic tracking-widest text-black font-serif uppercase">
            MARKET ALSULTAN
          </h2>
        </div>

        {/* 4. First Gold Decorative Divider */}
        <div className="w-full max-w-xs flex items-center justify-center my-3 gap-2">
          <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-amber-500 to-amber-600"></div>
          <span className="text-[#C80010] text-xs font-bold transform rotate-45">◆</span>
          <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-amber-500 to-amber-600"></div>
        </div>

        {/* 5. Contact Info Block */}
        <div className="space-y-3 my-2 text-right w-full max-w-xs sm:max-w-sm px-2">
          
          {/* Address Line */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-900 justify-start">
            <div className="p-1 rounded-full bg-red-50 text-red-600 shrink-0">
              <MapPin className="w-4 h-4 fill-red-600 text-white" />
            </div>
            <div className="flex flex-wrap items-center gap-1 leading-tight">
              <span className="text-[#C80010] font-black">العنوان :</span>
              <span className="text-gray-900 font-bold">بانياس_حي القصور_طريق عام بانياس القدموس</span>
            </div>
          </div>

          {/* WhatsApp / Phone Line */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-900 justify-start">
            <div className="p-1 rounded-full bg-emerald-500 text-white shrink-0 shadow-sm">
              {/* WhatsApp Icon */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
            </div>
            <div className="flex flex-wrap items-center gap-1 leading-tight">
              <span className="text-[#C80010] font-black">رقم الهاتف/واتساب:</span>
              <span className="text-gray-900 font-bold dir-ltr font-mono text-sm">0983421150</span>
            </div>
          </div>

        </div>

        {/* 6. Second Gold Decorative Divider */}
        <div className="w-full max-w-xs flex items-center justify-center my-3 gap-2">
          <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-amber-500 to-amber-600"></div>
          <span className="text-[#C80010] text-xs font-bold transform rotate-45">◆</span>
          <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-amber-500 to-amber-600"></div>
        </div>

        {/* 7. Single Main Action Button: تسوق الآن */}
        <div className="mt-6 mb-4 w-full flex justify-center">
          <button
            onClick={onSelectShopNow}
            className="w-64 sm:w-72 py-3.5 px-8 rounded-2xl bg-[#C80010] hover:bg-[#A8000D] active:scale-95 text-white font-black text-lg sm:text-xl shadow-xl shadow-red-700/30 transition-all cursor-pointer border border-red-500/30 flex items-center justify-center gap-2"
          >
            <span>تسوق الآن</span>
          </button>
        </div>

      </div>

      {/* Bottom Red Decorative Wave Footer with Gold Accent Curves */}
      <div className="relative w-full overflow-hidden leading-none z-0 mt-4">
        <svg
          className="relative block w-full h-24 sm:h-32"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          {/* Gold Accent Line Wave */}
          <path
            d="M0 60 Q 300 120 600 50 T 1200 70 L 1200 120 L 0 120 Z"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="4"
          />
          {/* Main Curved Red Wave */}
          <path
            d="M0 68 Q 320 130 600 60 T 1200 80 L 1200 120 L 0 120 Z"
            fill="url(#redGradient)"
          />
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E000C" />
              <stop offset="50%" stopColor="#C80010" />
              <stop offset="100%" stopColor="#8A000A" />
            </linearGradient>
          </defs>
        </svg>
      </div>

    </div>
  );
};
