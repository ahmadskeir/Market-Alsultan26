import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Heart, Globe, MapPin, Home, Menu, X, ChevronDown } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenProfile: () => void;
  onOpenAdminTrigger: () => void;
  onOpenDownloadApp: () => void;
  isAdminLoggedIn?: boolean;
  activeCity: string;
  isOpen?: boolean;
  onOpenWelcomePage?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
  favoritesCount,
  onOpenFavorites,
  onOpenProfile,
  onOpenAdminTrigger,
  onOpenDownloadApp,
  isAdminLoggedIn,
  activeCity,
  isOpen = true,
  onOpenWelcomePage,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isStoreOpen = isOpen !== false;
  const statusDotBg = isStoreOpen ? 'bg-emerald-500' : 'bg-red-600';
  const statusPingBg = isStoreOpen ? 'bg-emerald-400' : 'bg-red-500';

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalBadgesCount = cartCount + favoritesCount;

  return (
    <header 
      className="sticky top-0 z-40 bg-[#0A0B0E]/95 backdrop-blur-md border-b border-[#1A1C24] px-2.5 sm:px-4 pb-2 sm:pb-3 font-['Cairo'] pt-[35px]"
      style={{ paddingTop: '35px' }}
    >
      <div className="max-w-md mx-auto sm:max-w-xl md:max-w-3xl lg:max-w-5xl flex items-center justify-between gap-1.5 sm:gap-3">
        
        {/* Right side in RTL (User S Logo & Store Name) */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
          {/* Red Shopping Cart Badge -> Hidden Admin trigger */}
          <button
            onClick={onOpenAdminTrigger}
            className="relative group focus:outline-none shrink-0 cursor-pointer"
            title={
              isAdminLoggedIn
                ? (isStoreOpen ? 'لوحة التحكم (التاجر - الماركت مفتوح 🟢)' : 'لوحة التحكم (التاجر - الماركت مغلق 🔴)')
                : (isStoreOpen ? 'حالة الماركت: مفتوح 🟢' : 'حالة الماركت: مغلق 🔴')
            }
          >
            <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center p-1.5 shadow-lg shadow-red-600/30 ring-2 ${isAdminLoggedIn ? 'ring-amber-400' : 'ring-red-500'} group-hover:scale-110 active:scale-95 transition-all`}>
              <svg viewBox="0 0 200 160" className="w-full h-full drop-shadow-sm transform -translate-x-0.5">
                {/* Cart Handle & Outer Frame */}
                <path
                  d="M25 25 L55 25 L75 95 L160 95 L180 35 L50 35"
                  fill="none"
                  stroke="#D00000"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Cart Solid Bucket */}
                <path
                  d="M55 38 L176 38 L158 88 L70 88 Z"
                  fill="#E60012"
                />
                {/* White Horizontal Grill Stripes */}
                <line x1="63" y1="52" x2="170" y2="52" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                <line x1="66" y1="66" x2="164" y2="66" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                <line x1="69" y1="80" x2="158" y2="80" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />

                {/* Black Wheels with White Center */}
                <circle cx="82" cy="116" r="15" fill="#111111" />
                <circle cx="82" cy="116" r="5" fill="#FFFFFF" />
                
                <circle cx="145" cy="116" r="15" fill="#111111" />
                <circle cx="145" cy="116" r="5" fill="#FFFFFF" />
              </svg>
            </div>
            
            {/* Pulsing Aura Dot */}
            <span
              className={`absolute bottom-0 right-0 w-3 h-3 sm:w-3.5 sm:h-3.5 ${statusPingBg} animate-ping border-2 border-[#0A0B0E] rounded-full opacity-75`}
            />
            {/* Solid Center Dot */}
            <span
              className={`absolute bottom-0 right-0 w-3 h-3 sm:w-3.5 sm:h-3.5 ${statusDotBg} border-2 border-[#0A0B0E] rounded-full shadow-sm`}
            />

            {/* Admin Badge Star if logged in */}
            {isAdminLoggedIn && (
              <span
                className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-amber-400 text-black font-black text-[9px] rounded-full flex items-center justify-center ring-2 ring-[#0A0B0E] shadow-sm"
                title="تاجر مسجّل"
              >
                ★
              </span>
            )}
          </button>

          {/* Store Name & Location Tagline */}
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1 font-sans tracking-wider">
              <span className="text-white font-extrabold text-base sm:text-xl leading-none">
                MARKET
              </span>
              <span className="text-[#FF2E4D] font-black text-base sm:text-xl leading-none tracking-wide">
                ALSULTAN
              </span>
            </div>

            <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-400 mt-0.5 font-['Cairo'] truncate">
              <MapPin className="w-3 h-3 text-[#FF2E4D] shrink-0" />
              <span className="truncate max-w-[120px] xs:max-w-[170px] sm:max-w-none">
                {lang === 'ar' ? `توصيل إليك • (${activeCity})` : `Delivery • (${activeCity})`}
              </span>
            </div>
          </div>
        </div>

        {/* Left side in RTL: Unified Professional Dropdown Menu */}
        <div className="relative shrink-0" ref={menuRef}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#181A22] hover:bg-[#222530] text-gray-200 transition-all border border-[#282B38] active:scale-95 group cursor-pointer shadow-sm"
            title="القائمة والتسوق"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-red-400 transition-transform duration-200" />
            ) : (
              <Menu className="w-5 h-5 text-gray-200 group-hover:text-white transition-colors" />
            )}
            
            <span className="text-xs font-bold text-gray-200 font-['Cairo'] hidden sm:inline">
              {lang === 'ar' ? 'القائمة' : 'Menu'}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 hidden sm:inline ${isMenuOpen ? 'rotate-180 text-red-400' : ''}`} />

            {/* Notification Badge if items exist in cart or favorites */}
            {totalBadgesCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-[#FF2E4D] text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-[#0A0B0E] shadow-md shadow-red-500/40 animate-bounce">
                {cartCount > 0 ? cartCount : favoritesCount}
              </span>
            )}
          </button>

          {/* Professional Dropdown Panel */}
          {isMenuOpen && (
            <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-[#12141F]/98 backdrop-blur-xl border border-gray-800/90 shadow-2xl shadow-black/90 p-2 z-50 animate-in fade-in zoom-in-95 duration-150 font-['Cairo'] dir-rtl">
              
              {/* Header Label inside Dropdown */}
              <div className="px-3 py-2 border-b border-gray-800/60 mb-1 flex items-center justify-between">
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-wider">
                  {lang === 'ar' ? 'خيارات الماركت' : 'Store Options'}
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                  MARKET ALSULTAN
                </span>
              </div>

              <div className="space-y-1">
                {/* 1. Shopping Cart */}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenCart();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1C1F2E] active:bg-[#25283B] text-gray-200 hover:text-white transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-red-500/10 text-red-400 group-hover:bg-red-500/20 transition-colors">
                      <ShoppingCart className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold">{lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}</span>
                  </div>
                  {cartCount > 0 ? (
                    <span className="px-2 py-0.5 text-[10px] font-black rounded-full bg-[#FF2E4D] text-white shadow-sm shadow-red-600/40">
                      {cartCount} {lang === 'ar' ? 'منتج' : 'items'}
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium text-gray-500">{lang === 'ar' ? 'فارغة' : 'Empty'}</span>
                  )}
                </button>

                {/* 2. Wishlist / Favorites */}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenFavorites();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1C1F2E] active:bg-[#25283B] text-gray-200 hover:text-white transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20 transition-colors">
                      <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </div>
                    <span className="text-xs font-bold">{lang === 'ar' ? 'المفضلة' : 'Favorites'}</span>
                  </div>
                  {favoritesCount > 0 ? (
                    <span className="px-2 py-0.5 text-[10px] font-black rounded-full bg-rose-600 text-white">
                      {favoritesCount}
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium text-gray-500">{lang === 'ar' ? 'لا يوجد' : 'None'}</span>
                  )}
                </button>

                {/* 3. Language Switch */}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onToggleLang();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1C1F2E] active:bg-[#25283B] text-gray-200 hover:text-white transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 transition-colors">
                      <Globe className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold">{lang === 'ar' ? 'لغة التطبيق' : 'App Language'}</span>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-black rounded-full bg-gray-800 text-amber-400 border border-amber-500/30">
                    {lang === 'ar' ? 'EN English' : 'العربية'}
                  </span>
                </button>

                {/* 4. Home / Welcome Screen */}
                {onOpenWelcomePage && (
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      onOpenWelcomePage();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1C1F2E] active:bg-[#25283B] text-gray-200 hover:text-white transition-all group cursor-pointer border-t border-gray-800/50 mt-1 pt-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                        <Home className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold">{lang === 'ar' ? 'صفحة الترحيب (الرئيسية)' : 'Welcome Screen'}</span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

