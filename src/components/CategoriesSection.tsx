import React from 'react';
import { Wheat, Milk, Apple, UtensilsCrossed } from 'lucide-react';
import { Category, Language } from '../types';

interface CategoriesSectionProps {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  lang: Language;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  lang,
}) => {
  // Render lucide icons cleanly
  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wheat':
        return <Wheat className="w-8 h-8 text-white stroke-[2.2]" />;
      case 'Croissant':
        return (
          <span className="text-3xl filter drop-shadow">🥐</span>
        );
      case 'Milk':
        return <Milk className="w-8 h-8 text-white stroke-[2.2]" />;
      case 'Apple':
        return <Apple className="w-8 h-8 text-white stroke-[2.2]" />;
      default:
        return <UtensilsCrossed className="w-8 h-8 text-white" />;
    }
  };

  return (
    <section className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-3xl my-6 px-4">
      {/* Section Header */}
      <div className="flex flex-col items-center sm:items-start mb-4">
        <h3 className="text-xl sm:text-2xl font-extrabold text-white font-['Cairo'] tracking-tight">
          {lang === 'ar' ? 'تسوق حسب القسم' : 'Shop by Category'}
        </h3>
        <p className="text-xs text-gray-400 font-medium mt-0.5">
          {lang === 'ar' ? 'تصفح حسب القسم' : 'Browse by department'}
        </p>
      </div>

      {/* 4 Icon Squares Grid */}
      <div className="grid grid-cols-4 gap-3 sm:gap-4">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(isSelected ? null : cat.id)}
              className="flex flex-col items-center group focus:outline-none"
            >
              {/* Colored Icon Container Square */}
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer transform group-hover:scale-105 active:scale-95 ${
                  isSelected ? 'ring-4 ring-white ring-offset-2 ring-offset-[#0A0B0E]' : ''
                }`}
                style={{ backgroundColor: cat.bgColor }}
              >
                {renderCategoryIcon(cat.icon)}
              </div>

              {/* Category Label in English / Arabic as specified in screenshot */}
              <span className="text-[11px] sm:text-xs font-bold text-gray-200 text-center leading-tight mt-2 max-w-[80px] sm:max-w-[100px] line-clamp-2 transition-colors group-hover:text-white">
                {lang === 'ar' ? cat.titleEn : cat.titleEn}
              </span>
              <span className="text-[10px] text-gray-400 font-['Cairo'] text-center mt-0.5">
                {cat.titleAr}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
