import React from 'react';
import { X, User, MapPin, Phone, Clock, ShoppingBag, ShieldCheck, Heart } from 'lucide-react';
import { Language } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  favoritesCount: number;
  activeCity: string;
  onSelectCity: (city: string) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  lang,
  favoritesCount,
  activeCity,
  onSelectCity,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#11131C] border border-[#262A3A] rounded-3xl overflow-hidden shadow-2xl text-white z-10 p-6 font-['Cairo']">
        
        {/* Header Close */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-extrabold text-lg flex items-center gap-2">
            <User className="w-5 h-5 text-red-500" />
            <span>{lang === 'ar' ? 'حسابي - ماركت السلطان' : 'My Account - Market Alsultan'}</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Card */}
        <div className="flex items-center gap-4 bg-[#181B28] p-4 rounded-2xl border border-gray-800 mb-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-red-600 to-rose-500 flex items-center justify-center text-white font-black text-2xl shadow-lg ring-2 ring-red-500/40">
            S
          </div>
          <div>
            <h4 className="font-extrabold text-base text-white">سامر السلطان</h4>
            <p className="text-xs text-gray-400">+963 988 123 456</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
              {lang === 'ar' ? 'عميل مميز • VIP' : 'VIP Customer'}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-[#181B28] p-3 rounded-2xl border border-gray-800 text-center">
            <Heart className="w-5 h-5 text-red-500 mx-auto mb-1" />
            <span className="text-lg font-black text-white">{favoritesCount}</span>
            <p className="text-[11px] text-gray-400">{lang === 'ar' ? 'العناصر المفضلة' : 'Favorite Items'}</p>
          </div>
          <div className="bg-[#181B28] p-3 rounded-2xl border border-gray-800 text-center">
            <ShoppingBag className="w-5 h-5 text-orange-400 mx-auto mb-1" />
            <span className="text-lg font-black text-white">12</span>
            <p className="text-[11px] text-gray-400">{lang === 'ar' ? 'الطلبات السابقة' : 'Past Orders'}</p>
          </div>
        </div>

        {/* Delivery Location Setting */}
        <div className="bg-[#181B28] p-4 rounded-2xl border border-gray-800 mb-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-300">
            <MapPin className="w-4 h-4 text-red-500" />
            <span>{lang === 'ar' ? 'عنوان التوصيل المفضل:' : 'Preferred Delivery City:'}</span>
          </div>
          <select
            value={activeCity}
            onChange={(e) => onSelectCity(e.target.value)}
            className="w-full bg-[#0D0E13] border border-gray-700 text-xs text-white rounded-xl py-2.5 px-3 focus:outline-none focus:border-red-500 font-['Cairo'] font-bold"
          >
            <option value="دمشق">دمشق (Damascus)</option>
            <option value="حلب">حلب (Aleppo)</option>
            <option value="حمص">حمص (Homs)</option>
            <option value="اللاذقية">اللاذقية (Latakia)</option>
            <option value="طرطوس">طرطوس (Tartous)</option>
            <option value="حماة">حماة (Hama)</option>
          </select>
        </div>

        {/* Guarantees */}
        <div className="flex items-center justify-center gap-2 text-xs text-gray-400 pt-2 border-t border-gray-800">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>{lang === 'ar' ? 'ضمان جودة الخضار والفواكه الطازجة 100%' : '100% Guaranteed Fresh Produce'}</span>
        </div>

      </div>
    </div>
  );
};
