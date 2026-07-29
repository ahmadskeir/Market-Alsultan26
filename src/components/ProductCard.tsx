import React from 'react';
import { Heart, Plus, Minus, Check } from 'lucide-react';
import { Product, Language } from '../types';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isFavorite: boolean;
  onToggleFavorite: (product: Product) => void;
  cartQuantity: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (product: Product, delta: number) => void;
  onOpenQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isFavorite,
  onToggleFavorite,
  cartQuantity,
  onAddToCart,
  onUpdateQuantity,
  onOpenQuickView,
}) => {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-SY' : 'en-US').format(amount);
  };

  return (
    <div className="relative flex flex-col justify-between w-[160px] sm:w-[185px] shrink-0 rounded-2xl bg-[#14161E] border border-[#222532] p-3 shadow-xl hover:border-gray-700 transition-all duration-300 group hover:-translate-y-1">
      
      {/* Top Header Controls: Heart Favorite & OFFER Tag */}
      <div className="flex items-center justify-between z-10">
        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product);
          }}
          className="p-1.5 rounded-full bg-black/40 hover:bg-black/70 text-gray-300 backdrop-blur-md transition-colors cursor-pointer"
          title="المفضلة"
        >
          <Heart
            className={`w-4 h-4 transition-transform active:scale-125 ${
              isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-300 group-hover:text-red-400'
            }`}
          />
        </button>

        {/* OFFER Badge */}
        {product.isOffer && (
          <span className="px-2 py-0.5 rounded-md bg-[#FF2E4D] text-white font-extrabold text-[10px] tracking-wider shadow-md shadow-red-600/30">
            OFFER
          </span>
        )}
      </div>

      {/* Product Image Container */}
      <div
        onClick={() => onOpenQuickView(product)}
        className="relative my-2 w-full h-28 sm:h-32 flex items-center justify-center cursor-pointer overflow-hidden rounded-xl bg-[#0D0E13]/60 p-2"
      >
        <img
          src={product.image}
          alt={lang === 'ar' ? product.nameAr : product.nameEn}
          className="max-h-full max-w-full object-contain filter drop-shadow-xl group-hover:scale-110 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Product Information */}
      <div className="flex flex-col space-y-1 my-1">
        {/* Arabic Title */}
        <h4
          onClick={() => onOpenQuickView(product)}
          className="text-sm font-extrabold text-white leading-tight cursor-pointer line-clamp-1 hover:text-red-400 transition-colors font-['Cairo']"
        >
          {product.nameAr}
        </h4>

        {/* English Title */}
        <p className="text-[11px] text-gray-400 font-medium leading-tight line-clamp-1">
          {product.nameEn}
        </p>

        {/* Pricing & Unit */}
        <div className="pt-1 flex flex-col">
          {product.originalPrice && (
            <span className="text-[11px] text-gray-500 line-through font-medium leading-none">
              {formatPrice(product.originalPrice)} {lang === 'ar' ? 'ل.س' : 'L.S'}
            </span>
          )}

          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-sm sm:text-base font-black text-[#FF6B00] leading-none">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs font-bold text-[#FF6B00] leading-none font-['Cairo']">
              {lang === 'ar' ? 'ل.س' : 'L.S'}
            </span>
            <span className="text-[10px] text-gray-400 ml-auto font-['Cairo']">
              {lang === 'ar' ? product.unitAr : product.unitEn}
            </span>
          </div>
        </div>
      </div>

      {/* Action Button: "إضافة" (Add) or Quantity Selector */}
      <div className="mt-3">
        {cartQuantity === 0 ? (
          <button
            onClick={() => onAddToCart(product)}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#FF2E4D] to-[#FF5238] hover:from-[#E0223E] hover:to-[#E54228] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-red-600/30 active:scale-95 transition-all cursor-pointer font-['Cairo']"
          >
            <span>إضافة</span>
          </button>
        ) : (
          <div className="flex items-center justify-between bg-[#1F222E] border border-red-500/50 rounded-xl p-1 text-white shadow-inner">
            <button
              onClick={() => onUpdateQuantity(product, -1)}
              className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-gray-700 text-white flex items-center justify-center text-xs transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-extrabold text-xs px-2 text-white">
              {cartQuantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(product, 1)}
              className="w-7 h-7 rounded-lg bg-[#FF2E4D] hover:bg-red-600 text-white flex items-center justify-center text-xs transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
