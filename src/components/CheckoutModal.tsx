import React, { useState } from 'react';
import { X, CheckCircle, Truck, Phone, MapPin, CreditCard, ShieldCheck, ArrowRight } from 'lucide-react';
import { CartItem, Language, StoreConfig } from '../types';
import { SYRIAN_CITIES } from '../data/mockData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  lang: Language;
  discountAmount: number;
  onSuccess: () => void;
  selectedCity: string;
  storeConfig?: StoreConfig;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  lang,
  discountAmount,
  onSuccess,
  selectedCity,
  storeConfig,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('09');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(selectedCity || 'دمشق');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'syriatel_cash' | 'sham_cash'>('cod');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const freeDeliveryThreshold = storeConfig?.freeDeliveryThreshold ?? 25000;
  const standardDeliveryFee = storeConfig?.deliveryFee ?? 2500;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isFreeDelivery = subtotal >= freeDeliveryThreshold && subtotal > 0;
  const deliveryFee = subtotal > 0 ? (isFreeDelivery ? 0 : standardDeliveryFee) : 0;
  const total = Math.max(0, subtotal + deliveryFee - discountAmount);

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-SY' : 'en-US').format(num);
  };

  const buildWhatsAppLink = (generatedId: string) => {
    const rawNum = storeConfig?.whatsappNumber || '00963940758127';
    const cleanNum = rawNum.replace(/[^0-9]/g, '');

    const methodLabel =
      paymentMethod === 'cod'
        ? 'الدفع عند الاستلام (كاش)'
        : paymentMethod === 'syriatel_cash'
        ? 'سيريتل كاش'
        : 'شام كاش';

    let text = `🛒 *طلب جديد من ماركت السلطان*\n`;
    text += `---------------------------------\n`;
    text += `🔖 *رقم الطلب:* #${generatedId}\n`;
    text += `👤 *الاسم:* ${name || 'عميل ماركت السلطان'}\n`;
    text += `📞 *الهاتف:* ${phone}\n`;
    text += `📍 *العنوان:* ${city} - ${address}\n`;
    text += `💳 *طريقة الدفع:* ${methodLabel}\n\n`;

    text += `📦 *تفاصيل المنتجات المطلوبة:*\n`;
    cartItems.forEach((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      text += `${index + 1}. *${item.product.nameAr}* (${item.product.unitAr})\n   الكمية: ${item.quantity} × ${formatPrice(item.product.price)} = *${formatPrice(itemTotal)} ل.س*\n`;
    });

    text += `---------------------------------\n`;
    text += `💵 *قيمة البقالة:* ${formatPrice(subtotal)} ل.س\n`;
    text += `🚚 *أجرة التوصيل:* ${isFreeDelivery ? 'مجاناً (ضمن حد التوصيل المجاني) 🎉' : `${formatPrice(deliveryFee)} ل.س`}\n`;
    if (discountAmount > 0) {
      text += `🎟️ *الخصم:* -${formatPrice(discountAmount)} ل.س\n`;
    }
    text += `💰 *المبلغ النهائي المطلوب:* *${formatPrice(total)} ل.س*\n`;
    text += `---------------------------------\n`;
    text += `شكرًا لتسوقكم من ماركت السلطان! 🌿`;

    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = 'ALSULTAN-' + Math.floor(1000 + Math.random() * 9000);
    setOrderNumber(generatedId);
    
    // Save order items for quick re-order feature
    try {
      const orderPayload = {
        id: generatedId,
        date: new Date().toISOString(),
        items: cartItems.map((item) => ({
          id: item.product.id,
          nameAr: item.product.nameAr,
          qty: item.quantity,
        })),
      };
      localStorage.setItem('sultan_last_order', JSON.stringify(orderPayload));
    } catch {
      // ignore
    }

    // Generate and open WhatsApp order link
    const waUrl = buildWhatsAppLink(generatedId);
    window.open(waUrl, '_blank');

    setIsSubmitted(true);
    setTimeout(() => {
      onSuccess();
    }, 6000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-[#11131C] border border-[#262A3A] rounded-3xl overflow-hidden shadow-2xl text-white z-10 max-h-[92vh] flex flex-col font-['Cairo']">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#161824] border-b border-[#242838]">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-red-500" />
            <h3 className="font-extrabold text-lg">
              {lang === 'ar' ? 'إتمام طلب البقالة' : 'Complete Grocery Order'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {isSubmitted ? (
          <div className="p-8 text-center space-y-4 my-auto">
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto ring-4 ring-emerald-500/30 animate-bounce">
              <CheckCircle className="w-12 h-12" />
            </div>

            <h3 className="text-2xl font-black text-white">
              {lang === 'ar' ? 'تم استلام طلبك بنجاح!' : 'Order Received Successfully!'}
            </h3>

            <p className="text-xs text-gray-300">
              {lang === 'ar'
                ? `رقم الطلب: ${orderNumber} • جاري تحضير الخضار والفواكه الطازجة للتوصيل فوراً إلى ${address || city}.`
                : `Order ID: ${orderNumber} • Fresh produce is being prepared for immediate delivery to ${address || city}.`}
            </p>

            <div className="bg-[#181B28] p-4 rounded-2xl border border-gray-800 text-xs space-y-1 text-left rtl:text-right">
              <div className="flex justify-between">
                <span className="text-gray-400">{lang === 'ar' ? 'الاسم:' : 'Name:'}</span>
                <span className="font-bold">{name || 'عميل ماركت السلطان'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">{lang === 'ar' ? 'الهاتف:' : 'Phone:'}</span>
                <span className="font-bold">{phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">{lang === 'ar' ? 'طريقة الدفع:' : 'Payment:'}</span>
                <span className="font-bold text-orange-400">
                  {paymentMethod === 'cod' ? 'الدفع عند الاستلام (كاش)' : paymentMethod === 'syriatel_cash' ? 'سيريتل كاش' : 'شام كاش'}
                </span>
              </div>
              <div className="flex justify-between text-emerald-400 font-extrabold pt-1 border-t border-gray-800">
                <span>{lang === 'ar' ? 'المبلغ المطلوب:' : 'Amount Due:'}</span>
                <span>{formatPrice(total)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
              </div>
            </div>

            <div className="text-xs text-emerald-400 font-bold bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-500/30">
              ⏱ {lang === 'ar' ? 'وقت التوصيل المتوقع: 30 - 45 دقيقة' : 'Estimated Delivery Time: 30 - 45 minutes'}
            </div>

            {/* Direct WhatsApp Action Button */}
            <a
              href={buildWhatsAppLink(orderNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs sm:text-sm shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 active:scale-98 transition-all cursor-pointer"
            >
              <span className="text-base">💬</span>
              <span>{lang === 'ar' ? 'إعادة إرسال تفاصيل الطلب عبر واتساب' : 'Resend Order Details via WhatsApp'}</span>
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
            {/* Customer Name */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                {lang === 'ar' ? 'الاسم الكامل:' : 'Full Name:'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'ar' ? 'مثال: سامر السلطان' : 'e.g. Samer Alsultan'}
                className="w-full bg-[#181A26] border border-gray-800 text-xs text-white rounded-xl py-2.5 px-3 focus:outline-none focus:border-red-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                {lang === 'ar' ? 'رقم الهاتف (سيريتل / إم تي إن):' : 'Phone Number:'}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute right-3 top-3 text-gray-400" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xx xxx xxx"
                  className="w-full bg-[#181A26] border border-gray-800 text-xs text-white rounded-xl py-2.5 pr-9 pl-3 focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            {/* City & Address */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  {lang === 'ar' ? 'المحافظة:' : 'City:'}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#181A26] border border-gray-800 text-xs text-white rounded-xl py-2.5 px-3 focus:outline-none focus:border-red-500"
                >
                  {SYRIAN_CITIES.map((c) => (
                    <option key={c.id} value={c.nameAr}>
                      {lang === 'ar' ? c.nameAr : c.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  {lang === 'ar' ? 'العنوان بالتفصيل:' : 'Detailed Address:'}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={lang === 'ar' ? 'الشارع، البناء، الطابق' : 'Street, building, floor'}
                  className="w-full bg-[#181A26] border border-gray-800 text-xs text-white rounded-xl py-2.5 px-3 focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-2">
                {lang === 'ar' ? 'اختر طريقة الدفع:' : 'Payment Method:'}
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-red-500 bg-red-500/10 text-white font-black'
                      : 'border-gray-800 bg-[#181A26] text-gray-400'
                  }`}
                >
                  💵 {lang === 'ar' ? 'نقداً عند الاستلام' : 'Cash on Delivery'}
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('syriatel_cash')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    paymentMethod === 'syriatel_cash'
                      ? 'border-red-500 bg-red-500/10 text-white font-black'
                      : 'border-gray-800 bg-[#181A26] text-gray-400'
                  }`}
                >
                  📱 {lang === 'ar' ? 'سيريتل كاش' : 'Syriatel Cash'}
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('sham_cash')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    paymentMethod === 'sham_cash'
                      ? 'border-red-500 bg-red-500/10 text-white font-black'
                      : 'border-gray-800 bg-[#181A26] text-gray-400'
                  }`}
                >
                  💳 {lang === 'ar' ? 'شام كاش' : 'Sham Cash'}
                </button>
              </div>
            </div>

            {/* Summary Box */}
            <div className="bg-[#181A26] p-4 rounded-2xl border border-gray-800 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span>{lang === 'ar' ? 'قيمة البقالة:' : 'Items Total:'}</span>
                <span>{formatPrice(subtotal)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>{lang === 'ar' ? 'أجرة التوصيل:' : 'Delivery Fee:'}</span>
                {isFreeDelivery ? (
                  <span className="font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                    {lang === 'ar' ? 'مجاناً 🎉' : 'Free 🎉'}
                  </span>
                ) : (
                  <span>+{formatPrice(deliveryFee)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
                )}
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>{lang === 'ar' ? 'الخصم:' : 'Discount:'}</span>
                  <span>-{formatPrice(discountAmount)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-gray-800">
                <span>{lang === 'ar' ? 'المبلغ الإجمالي:' : 'Total Amount:'}</span>
                <span className="text-[#FF2E4D]">{formatPrice(total)} {lang === 'ar' ? 'ل.س' : 'L.S'}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF2E4D] to-[#FF5238] hover:from-red-600 hover:to-orange-600 text-white font-extrabold text-sm shadow-xl shadow-red-600/30 transition-all font-['Cairo'] cursor-pointer"
            >
              {lang === 'ar' ? 'تأكيد وإرسال الطلب' : 'Confirm & Send Order'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
