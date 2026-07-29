import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { HeroBannerSlide, Language } from '../types';

interface HeroBannerProps {
  banners: HeroBannerSlide[];
  lang: Language;
  onShopClick?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ banners, lang, onShopClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const currentBanner = banners[currentIndex];

  return (
    <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-3xl my-2 px-4">
      {/* Banner Container with high rounded corners */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#047857] via-[#10B981] to-[#059669] text-white p-6 sm:p-8 min-h-[180px] sm:min-h-[220px] flex flex-col justify-between shadow-2xl shadow-emerald-950/40 border border-emerald-500/20 group">
        
        {/* Background Image / Pattern overlay */}
        <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none">
          <img
            src={currentBanner.image}
            alt="Hero background"
            className="w-full h-full object-cover object-right"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Decorative Floating Leaf / Grocery Graphics on the side */}
        <div className="absolute top-3 left-4 sm:left-8 w-16 h-16 sm:w-24 sm:h-24 opacity-90 pointer-events-none flex items-center justify-center">
          <span className="text-4xl sm:text-5xl filter drop-shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
            🥬
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[70%] flex flex-col justify-center space-y-2">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-md leading-tight">
            {lang === 'ar' ? currentBanner.titleAr : currentBanner.titleEn}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 font-medium drop-shadow-sm">
            {lang === 'ar' ? currentBanner.subtitleAr : currentBanner.subtitleEn}
          </p>

          {/* White Button with "Shop Fresh" */}
          <div className="pt-2">
            <button
              onClick={onShopClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-950 text-xs sm:text-sm font-extrabold shadow-lg shadow-black/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>{lang === 'ar' ? currentBanner.buttonTextAr : currentBanner.buttonTextEn}</span>
              {lang === 'ar' ? (
                <ChevronLeft className="w-4 h-4 text-emerald-900" />
              ) : (
                <ChevronRight className="w-4 h-4 text-emerald-900" />
              )}
            </button>
          </div>
        </div>

        {/* Carousel controls on hover */}
        <button
          onClick={() => setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrentIndex((prev) => (prev + 1) % banners.length)}
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

      </div>

      {/* Pagination Dots underneath matching screenshot (gray dots with pink active capsule dot) */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 rounded-full h-2 ${
              idx === currentIndex
                ? 'w-7 bg-[#FF2E4D] shadow-sm shadow-red-500/50'
                : 'w-2 bg-gray-700 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
