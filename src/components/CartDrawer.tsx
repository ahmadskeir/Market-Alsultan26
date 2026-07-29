import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft, Tag, MapPin, Truck, Sparkles } from 'lucide-react';
import { CartItem, Language, StoreConfig } from '../types';
import { SYRIAN_CITIES } from '../data/mockData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  lang: Language;
  onUpdateQuantity: (product: CartItem['product'], delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOpenCheckout: (promoDiscount: number) => void;
  selectedCity: string;
  onSelectCity: (cityId: string) => void;
  storeConfig?: StoreConfig;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  lang,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenCheckout,
  selectedCity,
  onSelectCity,
  storeConfig,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  if (!isOpen) return null;

  const freeDeliveryThreshold = storeConfig?.freeDeliveryThreshold ?? 25000;
  const standardDeliveryFee = storeConfig?.deliveryFee ?? 2500;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  
  const isFreeDelivery = subtotal >= freeDeliveryThreshold && subtotal > 0;
  const deliveryFee = subtotal > 0 ? (isFreeDelivery ? 0 : standardDeliveryFee) : 0;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  const discountAmount = Math.round(subtotal * appliedDiscount);
  const total = Math.max(0, subtotal + deliveryFee - discountAmount);

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-SY' : 'en-US').format(num);
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = couponCode.trim().toUpperCase();
    if (!clean) return;

    const activePromo = (storeConfig?.promoCode || 'SULTAN10').trim().toUpperCase();
    const discountPercent = storeConfig?.promoDiscountPercent ?? 10;
    const discountFraction = discountPercent / 100;

    if (clean === activePromo || clean === 'SULTAN10' || clean === 'السلطان10' || clean === 'FRESH' || clean === 'طازج') {
      setAppliedDiscount(discountFraction);
      setCouponSuccess(
        lang === 'ar' ? `تم تطبيق خصم ${discountPercent}% بنجاح!` : `${discountPercent}% discount applied successfully!`
      );
      setCouponError('');
    } else {
      setCouponError(lang === 'ar' ? 'رمز الكوبون غير صحيح' : 'Invalid coupon code');
      setCouponSuccess('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-fadeIn">
      {/* Drawer Overlay backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Body */}
      <div className="relative w-full max-w-md bg-[#0F1118] border-l border-[#222533] h-full flex flex-col shadow-2xl text-white z-10 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#141620] border-b border-[#222533]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FF2E4D]" />
            <h3 className="font-extrabold text-lg font-['Cairo']">
              {lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-[#FF2E4D] text-xs font-bold">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)} {lang === 'ar' ? 'عنصر' : 'items'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Delivery Location Picker */}
        <div className="px-5 py-3 bg-[#181A24] border-b border-[#242736] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <MapPin className="w-4 h-4 text-red-500 shrink-0" />
            <span className="font-bold">{lang === 'ar' ? 'مدينة التوصيل:' : 'Delivery City:'}</span>
          </div>
          <select
            value={selectedCity}
            onChange={(e) => onSelectCity(e.target.value)}
            className="bg-[#0A0B0E] border border-gray-700 text-xs font-bold text-white rounded-lg px-2.5 py-1 focus:outline-none focus:border-red-500 font-['Cairo']"
          >
            {SYRIAN_CITIES.map((c) => (
              <option key={c.id} value={c.nameAr}>
                {lang === 'ar' ? c.nameAr : c.nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-gray-800/60 flex items-center justify-center text-gray-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-gray-400 font-bold text-sm font-['Cairo']">
                {lang === 'ar' ? 'سلة التسوق فارغة حالياً' : 'Your shopping cart is empty'}
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-[#FF2E4D] text-white font-extrabold text-xs shadow-lg font-['Cairo'] hover:bg-red-600 transition-all"
              >
                {lang === 'ar' ? 'ابدأ التسوق الآن' : 'Start Shopping Now'}
              </button>
            </div>
          ) : (
            cartItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-3 bg-[#161822] border border-[#262938] rounded-2xl p-3 shadow-md"
              >
                {/* Product Image */}
                <div className="w-14 h-14 shrink-0 rounded-xl bg-[#0D0E13] p-1 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.nameAr}
                    className="max-h-full max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-extrabold text-sm text-white truncate font-['Cairo']">
                    {lang === 'ar' ? product.nameAr : product.nameEn}
                  </h4>
                  <p className="text-xs text-orange-400 font-bold">
                    {formatPrice(product.price)} {lang === 'ar' ? 'ل.س' : 'L.S'}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-1.5 bg-[#0D0E13] border border-gray-800 rounded-xl p-1">
                  <button
                    onClick={() => onUpdateQuantity(product, -1)}
                    className="w-6 h-6 rounded-lg bg-gray-800 hover:bg-gray-700 text-white flex items-center justify-center text-xs"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-black px-1 min-w-[16px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(product, 1)}
                    className="w-6 h-6 rounded-lg bg-[#FF2E4D] text-white flex items-center justify-center text-xs"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                {/* Remove */}
                <button
                  onClick={() => onRemoveItem(product.id)}
                  className="p-1.5 text-gray-500 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer with summary & coupon */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-[#141620] border-t border-[#222533] space-y-3">
            
            {/* 🚚 Free Delivery Threshold Progress Notice Banner */}
            <div className="p-3.5 rounded-2xl bg-[#1B1E2B] border border-[#2B2F44] space-y-2 shadow-inner font-['Cairo']">
              <div className="flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <Truck className={`w-4 h-4 shrink-0 ${isFreeDelivery ? 'animate-bounce' : ''}`} />
                  <span className="leading-snug">
                    {isFreeDelivery
                      ? (lang === 'ar' ? 'مبروك! حصلت على توصيل مجاني ضمن بانياس 🎉' : 'Unlocked Free Delivery in Baniyas! 🎉')
                      : (lang === 'ar'
                        ? `قم بالشراء بقيمة ${formatPrice(freeDeliveryThreshold)} ل.س للحصول على توصيل مجاني ضمن بانياس`
                        : `Spend ${formatPrice(freeDeliveryThreshold)} L.S for free delivery in Baniyas`)}
                  </span>
                </div>
                <span className="text-[11px] font-extrabold text-orange-400 shrink-0 dir-ltr bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/20">
                  {progressPercent}%
                </span>
              </div>

              {/* Progress Bar Track */}
              <div className="relative w-full h-2.5 bg-[#0D0E14] rounded-full overflow-hidden border border-[#222536]">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    isFreeDelivery
                      ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-green-400 shadow-md shadow-emerald-500/50 animate-pulse'
                      : 'bg-gradient-to-r from-red-500 via-orange-500 to-amber-400'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {!isFreeDelivery && subtotal > 0 && (
                <div className="flex items-center justify-between text-[11px] text-gray-400 font-semibold pt-0.5">
                  <span>{lang === 'ar' ? 'المبلغ المتبقي للوصول للحد:' : 'Amount remaining:'}</span>
                  <span className="text-amber-400 font-extrabold">{formatPrice(remainingForFree)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
                </div>
              )}
            </div>

            {/* Promo Coupon Form */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-4 h-4 absolute right-3 top-3 text-gray-400" />
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder={lang === 'ar' ? 'كود الخصم' : 'Coupon Code'}
                  className="w-full bg-[#0D0E13] border border-gray-800 text-xs text-white rounded-xl py-2.5 pr-9 pl-3 focus:outline-none focus:border-red-500 font-['Cairo']"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-extrabold text-white transition-colors cursor-pointer font-['Cairo']"
              >
                {lang === 'ar' ? 'تطبيق' : 'Apply'}
              </button>
            </form>
            {couponError && <p className="text-[11px] text-red-400 font-bold">{couponError}</p>}
            {couponSuccess && <p className="text-[11px] text-emerald-400 font-bold">{couponSuccess}</p>}

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-gray-300 pt-1 border-t border-gray-800 font-['Cairo']">
              <div className="flex justify-between">
                <span>{lang === 'ar' ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                <span className="font-bold">{formatPrice(subtotal)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>{lang === 'ar' ? 'أجرة التوصيل:' : 'Delivery Fee:'}</span>
                {isFreeDelivery ? (
                  <span className="font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/30">
                    {lang === 'ar' ? 'مجاناً 🎉' : 'Free 🎉'}
                  </span>
                ) : (
                  <span className="font-bold text-gray-300">
                    +{formatPrice(deliveryFee)} {lang === 'ar' ? 'ل.س' : 'L.S'}
                  </span>
                )}
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>{lang === 'ar' ? 'خصم الكوبون:' : 'Discount:'}</span>
                  <span>-{formatPrice(discountAmount)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-gray-800">
                <span>{lang === 'ar' ? 'الإجمالي النهائي:' : 'Total:'}</span>
                <span className="text-[#FF2E4D]">{formatPrice(total)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => onOpenCheckout(discountAmount)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF2E4D] to-[#FF5238] hover:from-red-600 hover:to-orange-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl shadow-red-600/30 active:scale-98 transition-all cursor-pointer font-['Cairo']"
            >
              <span>{lang === 'ar' ? 'إتمام الطلب والتوصيل' : 'Proceed to Checkout'}</span>
              {lang === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
