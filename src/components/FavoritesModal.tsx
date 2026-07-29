import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product, Language } from '../types';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Product[];
  lang: Language;
  onToggleFavorite: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  favorites,
  lang,
  onToggleFavorite,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-SY' : 'en-US').format(num);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#11131C] border border-[#262A3A] rounded-3xl overflow-hidden shadow-2xl text-white z-10 p-5 font-['Cairo'] max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b border-gray-800 pb-3">
          <h3 className="font-extrabold text-lg flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            <span>{lang === 'ar' ? 'قائمة المفضلة' : 'My Wishlist'}</span>
            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">
              {favorites.length}
            </span>
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {favorites.length === 0 ? (
            <div className="py-12 text-center text-gray-400 space-y-2">
              <Heart className="w-12 h-12 mx-auto text-gray-600" />
              <p className="text-sm font-bold">
                {lang === 'ar' ? 'لا توجد منتجات في المفضلة بعد' : 'No favorite items saved yet'}
              </p>
            </div>
          ) : (
            favorites.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 bg-[#181B28] p-3 rounded-2xl border border-gray-800"
              >
                <div className="w-14 h-14 bg-[#0D0E13] rounded-xl p-1 flex items-center justify-center shrink-0">
                  <img
                    src={product.image}
                    alt={product.nameAr}
                    className="max-h-full max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-extrabold text-sm truncate">{lang === 'ar' ? product.nameAr : product.nameEn}</h4>
                  <p className="text-xs text-orange-400 font-bold">
                    {formatPrice(product.price)} {lang === 'ar' ? 'ل.س' : 'L.S'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onAddToCart(product);
                    }}
                    className="p-2 rounded-xl bg-[#FF2E4D] text-white hover:bg-red-600 font-bold text-xs flex items-center gap-1"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onToggleFavorite(product)}
                    className="p-2 rounded-xl bg-gray-800 text-gray-400 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
