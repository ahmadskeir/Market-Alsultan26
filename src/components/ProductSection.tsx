import React from 'react';
import { Flame, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product, Language } from '../types';
import { ProductCard } from './ProductCard';

interface ProductSectionProps {
  titleAr: string;
  titleEn: string;
  subtitleAr?: string;
  subtitleEn?: string;
  icon?: string;
  showSeeAll?: boolean;
  onSeeAllClick?: () => void;
  products: Product[];
  lang: Language;
  favorites: string[];
  onToggleFavorite: (product: Product) => void;
  cartItems: { [productId: string]: number };
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (product: Product, delta: number) => void;
  onOpenQuickView: (product: Product) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  titleAr,
  titleEn,
  subtitleAr,
  subtitleEn,
  icon,
  showSeeAll = true,
  onSeeAllClick,
  products,
  lang,
  favorites,
  onToggleFavorite,
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  onOpenQuickView,
}) => {
  if (products.length === 0) return null;

  return (
    <section className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-3xl my-6 px-4">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3">
        {/* Title and Subtitle */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            {icon === 'flame' && (
              <Flame className="w-6 h-6 text-orange-500 animate-pulse fill-orange-500" />
            )}
            <h3 className="text-xl sm:text-2xl font-extrabold text-white font-['Cairo'] tracking-tight">
              {titleAr}
            </h3>
          </div>
          {(subtitleEn || titleEn) && (
            <p className="text-xs text-gray-400 font-medium mt-0.5">
              {subtitleEn || titleEn}
            </p>
          )}
        </div>

        {/* See All / عرض الكل Link */}
        {showSeeAll && (
          <button
            onClick={onSeeAllClick}
            className="flex items-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300 transition-colors font-['Cairo'] group cursor-pointer"
          >
            <span>{lang === 'ar' ? 'عرض الكل' : 'See All'}</span>
            {lang === 'ar' ? (
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            ) : (
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            )}
          </button>
        )}
      </div>

      {/* Horizontal Scrollable Product List */}
      <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar py-2 px-1 -mx-1 scroll-smooth">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            lang={lang}
            isFavorite={favorites.includes(product.id)}
            onToggleFavorite={onToggleFavorite}
            cartQuantity={cartItems[product.id] || 0}
            onAddToCart={onAddToCart}
            onUpdateQuantity={onUpdateQuantity}
            onOpenQuickView={onOpenQuickView}
          />
        ))}
      </div>
    </section>
  );
};
