import React, { useState } from 'react';
import { X, Heart, Star, ShoppingBag, ShieldCheck, Truck, Sparkles, Plus, Minus } from 'lucide-react';
import { Product, Language } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  lang: Language;
  isFavorite: boolean;
  onToggleFavorite: (product: Product) => void;
  cartQuantity: number;
  onAddToCart: (product: Product, quantity?: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  lang,
  isFavorite,
  onToggleFavorite,
  cartQuantity,
  onAddToCart,
}) => {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-SY' : 'en-US').format(num);
  };

  const handleAdd = () => {
    onAddToCart(product, qty);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg bg-[#12141C] border border-[#262A38] rounded-3xl overflow-hidden shadow-2xl text-white z-10 max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="absolute top-4 right-4 left-4 z-20 flex justify-between items-center pointer-events-none">
          <button
            onClick={() => onToggleFavorite(product)}
            className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white pointer-events-auto transition-transform active:scale-110"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-red-500' : 'text-white'}`} />
          </button>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white pointer-events-auto transition-transform active:scale-110"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Image Stage */}
        <div className="relative w-full h-64 bg-gradient-to-b from-[#181B26] to-[#0F1118] flex items-center justify-center p-6">
          <img
            src={product.image}
            alt={product.nameAr}
            className="max-h-full max-w-full object-contain filter drop-shadow-2xl hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />

          {product.isOffer && (
            <span className="absolute bottom-4 left-4 px-3 py-1 rounded-xl bg-red-600 text-white font-black text-xs shadow-lg">
              {product.offerBadgeAr || 'OFFER'}
            </span>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 font-['Cairo']">
          <div className="flex justify-between items-start gap-2">
            <div>
              <h2 className="text-2xl font-black text-white">{product.nameAr}</h2>
              <p className="text-sm text-gray-400 font-sans">{product.nameEn}</p>
            </div>
            
            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{product.rating}</span>
              </div>
            )}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 bg-[#1A1D29] p-3 rounded-2xl border border-gray-800">
            <span className="text-2xl font-black text-[#FF6B00]">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm font-bold text-[#FF6B00]">{lang === 'ar' ? 'ل.س' : 'L.S'}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-500 line-through mr-2">
                {formatPrice(product.originalPrice)} {lang === 'ar' ? 'ل.س' : 'L.S'}
              </span>
            )}
            <span className="text-xs text-gray-400 mr-auto font-medium">
              {lang === 'ar' ? product.unitAr : product.unitEn}
            </span>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed bg-[#151722] p-3.5 rounded-2xl border border-gray-800/80">
            {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
          </p>

          {/* Guarantees */}
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#151722] border border-gray-800">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'ar' ? 'طازج 100% يومياً' : '100% Daily Fresh'}</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#151722] border border-gray-800">
              <Truck className="w-4 h-4 text-orange-400" />
              <span>{lang === 'ar' ? 'توصيل سريع ومباشر' : 'Fast Express Delivery'}</span>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-bold text-gray-300">{lang === 'ar' ? 'الكمية المطلوبة:' : 'Select Quantity:'}</span>
            <div className="flex items-center gap-3 bg-[#1A1D29] border border-gray-700 rounded-2xl p-1.5">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-xl bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-extrabold text-sm px-2">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-8 h-8 rounded-xl bg-[#FF2E4D] text-white flex items-center justify-center hover:bg-red-600"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Button */}
        <div className="p-4 bg-[#141620] border-t border-[#222533]">
          <button
            onClick={handleAdd}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF2E4D] to-[#FF5238] hover:from-red-600 hover:to-orange-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl shadow-red-600/30 transition-all font-['Cairo'] cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>
              {lang === 'ar'
                ? `إضافة إلى السلة (${formatPrice(product.price * qty)} ل.س)`
                : `Add to Cart (${formatPrice(product.price * qty)} L.S)`}
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};
