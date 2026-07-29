import React, { useState, useEffect } from 'react';
import { Flame, Sparkles, Plus, Check, RefreshCw, ShoppingBag, Zap, ArrowLeft, ArrowRight } from 'lucide-react';
import { Product, Language } from '../types';

interface SmartTrendingBarProps {
  products: Product[];
  lang: Language;
  onAddToCart: (product: Product, quantity?: number) => void;
  onQuickBundleAdd: (products: Product[]) => void;
  onOpenCart: () => void;
}

export const SmartTrendingBar: React.FC<SmartTrendingBarProps> = ({
  products,
  lang,
  onAddToCart,
  onQuickBundleAdd,
  onOpenCart,
}) => {
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [lastOrderItems, setLastOrderItems] = useState<{ id: string; nameAr: string; qty: number }[]>([]);
  const [bundleAdded, setBundleAdded] = useState(false);

  // Load last order items if available in localStorage
  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem('sultan_last_order');
      if (savedOrder) {
        const parsed = JSON.parse(savedOrder);
        if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
          setLastOrderItems(parsed.items);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Top trending items (isOffer or isDeal or high rating or first 10)
  const trendingProducts = products
    .filter((p) => p.isOffer || (p as any).isDeal || (p.rating && p.rating >= 4.7) || p.id === 'p0' || p.id === 'p1' || p.id === 'p2')
    .slice(0, 10);

  // Essential bundle items (e.g. eggs, milk, bread, tomatoes or first 4 available)
  const essentialBundle = products.slice(0, 4);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, 1);
    setAddedIds((prev) => ({ ...prev, [p_id(product.id)]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [p_id(product.id)]: false }));
    }, 1200);
  };

  const p_id = (id: string) => id;

  const handleReorderLast = () => {
    if (lastOrderItems.length === 0) return;
    const itemsToAdd: Product[] = [];
    lastOrderItems.forEach((item) => {
      const found = products.find((p) => p.id === item.id || p.nameAr === item.nameAr);
      if (found) {
        for (let i = 0; i < (item.qty || 1); i++) {
          itemsToAdd.push(found);
        }
      }
    });

    if (itemsToAdd.length > 0) {
      onQuickBundleAdd(itemsToAdd);
      setBundleAdded(true);
      setTimeout(() => setBundleAdded(false), 2000);
    }
  };

  const handleAddEssentials = () => {
    if (essentialBundle.length > 0) {
      onQuickBundleAdd(essentialBundle);
      setBundleAdded(true);
      setTimeout(() => setBundleAdded(false), 2000);
    }
  };

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-SY' : 'en-US').format(num);
  };

  return (
    <div className="max-w-md mx-auto sm:max-w-xl md:max-w-3xl px-4 py-2 space-y-3 font-['Cairo']">
      
      {/* Top Bar Label & Quick Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center shadow-md shadow-orange-500/20">
            <Flame className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-black text-white flex items-center gap-1.5">
              <span>{lang === 'ar' ? 'المنتجات الأكثر طلباً في بانياس' : 'Smart Trending Items'}</span>
              <span className="text-[10px] bg-red-500/20 text-red-400 font-extrabold px-1.5 py-0.5 rounded-full border border-red-500/30">
                {lang === 'ar' ? 'سريع ⚡' : 'Fast ⚡'}
              </span>
            </h3>
            <p className="text-[10px] text-gray-400">
              {lang === 'ar' ? 'إضافة نقرة واحدة مباشرة للسلة' : '1-Click quick add to cart'}
            </p>
          </div>
        </div>

        {/* Quick Re-Order Button */}
        {lastOrderItems.length > 0 ? (
          <button
            onClick={handleReorderLast}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-600/30 active:scale-95 transition-all cursor-pointer border border-emerald-400/30"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            <span>{lang === 'ar' ? 'إعادة طلب طلبك السابق' : 'Reorder Last Basket'}</span>
          </button>
        ) : (
          <button
            onClick={handleAddEssentials}
            className="px-3 py-1.5 rounded-xl bg-[#1C1F2E] hover:bg-[#252A3F] text-amber-400 text-xs font-bold flex items-center gap-1.5 border border-amber-500/30 transition-all cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'ar' ? 'سلة الأساسيات (1-Click)' : '1-Click Essentials'}</span>
          </button>
        )}
      </div>

      {/* Success Notification Banner for Bundle Add */}
      {bundleAdded && (
        <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{lang === 'ar' ? 'تمت إضافة السلة إلى مشترياتك بنجاح! 🎉' : 'Added items to cart! 🎉'}</span>
          </div>
          <button onClick={onOpenCart} className="underline text-white font-black hover:text-emerald-200 cursor-pointer">
            {lang === 'ar' ? 'فتح السلة' : 'View Cart'}
          </button>
        </div>
      )}

      {/* Horizontal Scrollable Trending Items Bar */}
      <div className="relative group">
        <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none py-1 px-1 -mx-1 snap-x">
          {trendingProducts.map((product) => {
            const isAdded = addedIds[product.id];
            return (
              <div
                key={product.id}
                className="shrink-0 w-36 sm:w-40 bg-[#141622] hover:bg-[#1A1D2D] border border-[#232738] rounded-2xl p-2.5 space-y-2 transition-all hover:border-orange-500/40 snap-start flex flex-col justify-between shadow-md relative"
              >
                {/* Badge */}
                {product.isDeal && (
                  <span className="absolute top-2 right-2 bg-red-600/90 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md shadow-sm z-10">
                    {lang === 'ar' ? 'توفير' : 'Deal'}
                  </span>
                )}

                <div className="flex flex-col items-center text-center space-y-1">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-black/40 flex items-center justify-center p-1 border border-white/5">
                    <img
                      src={product.image || (product as any).imageUrl}
                      alt={product.nameAr}
                      className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                  </div>
                  <h4 className="text-[11px] font-black text-white line-clamp-1 leading-tight pt-1">
                    {lang === 'ar' ? product.nameAr : product.nameEn}
                  </h4>
                  <p className="text-[10px] text-gray-400 font-medium">
                    {lang === 'ar' ? product.unitAr : product.unitEn}
                  </p>
                </div>

                <div className="pt-1.5 border-t border-[#232738] flex items-center justify-between">
                  <span className="text-[11px] font-black text-amber-400 dir-ltr">
                    {formatPrice(product.price)} <span className="text-[9px] text-gray-400">{lang === 'ar' ? 'ل.س' : 'L.S'}</span>
                  </span>

                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    className={`p-1.5 rounded-xl font-bold transition-all shadow-md active:scale-90 cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gradient-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white'
                    }`}
                    title={lang === 'ar' ? 'إضافة سريعة' : 'Quick Add'}
                  >
                    {isAdded ? <Check className="w-3.5 h-3.5 animate-bounce" /> : <Plus className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
