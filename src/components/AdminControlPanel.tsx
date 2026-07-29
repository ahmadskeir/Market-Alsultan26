import React, { useState, useEffect } from 'react';
import {
  X,
  Store,
  Package,
  FolderTree,
  Plus,
  Trash2,
  Edit2,
  Save,
  Check,
  Phone,
  MapPin,
  Globe,
  Tag,
  DollarSign,
  Image as ImageIcon,
  RotateCcw,
  Truck,
  Lock,
  User,
  KeyRound,
  ShieldCheck,
  Database,
  Smartphone,
  Clock,
} from 'lucide-react';
import { Language, Product, Category, StoreConfig, isStoreCurrentlyOpen } from '../types';
import { isSupabaseConfigured } from '../lib/supabase';

interface AdminControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  storeConfig: StoreConfig;
  onSaveStoreConfig: (newConfig: StoreConfig) => void;
  products: Product[];
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onResetProducts: () => void;
  categories: Category[];
  onSaveCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: string) => void;
}

export const AdminControlPanel: React.FC<AdminControlPanelProps> = ({
  isOpen,
  onClose,
  lang,
  storeConfig,
  onSaveStoreConfig,
  products,
  onSaveProduct,
  onDeleteProduct,
  onResetProducts,
  categories,
  onSaveCategory,
  onDeleteCategory,
}) => {
  const [activeTab, setActiveTab] = useState<'store' | 'products' | 'categories'>('store');

  // Store config edit state
  const [configForm, setConfigForm] = useState<StoreConfig>({
    ...storeConfig,
    freeDeliveryThreshold: storeConfig.freeDeliveryThreshold ?? 25000,
    deliveryFee: storeConfig.deliveryFee ?? 2500,
    isOpen: storeConfig.isOpen ?? true,
    autoScheduleEnabled: storeConfig.autoScheduleEnabled ?? false,
    openTime: storeConfig.openTime || '08:00',
    closeTime: storeConfig.closeTime || '23:00',
    promoCode: storeConfig.promoCode || 'SULTAN10',
    promoDiscountPercent: storeConfig.promoDiscountPercent ?? 10,
    adminUsername: storeConfig.adminUsername || 'admin',
    adminPassword: storeConfig.adminPassword || '123456',
  });
  const [savedConfigMsg, setSavedConfigMsg] = useState(false);

  useEffect(() => {
    setConfigForm({
      ...storeConfig,
      freeDeliveryThreshold: storeConfig.freeDeliveryThreshold ?? 25000,
      deliveryFee: storeConfig.deliveryFee ?? 2500,
      isOpen: storeConfig.isOpen ?? true,
      autoScheduleEnabled: storeConfig.autoScheduleEnabled ?? false,
      openTime: storeConfig.openTime || '08:00',
      closeTime: storeConfig.closeTime || '23:00',
      promoCode: storeConfig.promoCode || 'SULTAN10',
      promoDiscountPercent: storeConfig.promoDiscountPercent ?? 10,
      adminUsername: storeConfig.adminUsername || 'admin',
      adminPassword: storeConfig.adminPassword || '123456',
    });
  }, [storeConfig, isOpen]);

  // Product edit state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  // New/Edit product form
  const [productForm, setProductForm] = useState<Partial<Product>>({
    nameAr: '',
    nameEn: '',
    category: categories[0]?.id || 'fresh-vegetables',
    price: 5000,
    originalPrice: 6500,
    unitAr: 'لكل kg',
    unitEn: 'per kg',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80',
    isOffer: false,
    offerBadgeAr: 'تخفيض ممتاز',
    offerBadgeEn: 'Special Offer',
  });

  // Category edit state
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [categoryForm, setCategoryForm] = useState<Partial<Category>>({
    id: '',
    titleAr: '',
    titleEn: '',
    subtitleAr: '',
    subtitleEn: '',
    icon: 'Apple',
    bgColor: 'from-orange-500/20 to-amber-500/20 border-orange-500/30',
  });

  if (!isOpen) return null;

  // Save Store Config
  const handleSaveStoreConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveStoreConfig(configForm);
    setSavedConfigMsg(true);
    setTimeout(() => setSavedConfigMsg(false), 2500);
  };

  // Submit Product Add/Edit
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.nameAr || !productForm.price) return;

    const newProd: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      nameAr: productForm.nameAr || '',
      nameEn: productForm.nameEn || productForm.nameAr || '',
      category: productForm.category || categories[0]?.id || 'fresh-vegetables',
      price: Number(productForm.price) || 0,
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : undefined,
      unitAr: productForm.unitAr || 'لكل kg',
      unitEn: productForm.unitEn || 'per kg',
      image: productForm.image || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80',
      isOffer: Boolean(productForm.isOffer),
      offerBadgeAr: productForm.offerBadgeAr || 'عرض خاص',
      offerBadgeEn: productForm.offerBadgeEn || 'Offer',
      stock: productForm.stock || 50,
    };

    onSaveProduct(newProd);
    setEditingProduct(null);
    setIsAddingProduct(false);
  };

  // Submit Category Add/Edit
  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.titleAr) return;

    const catId = editingCategory
      ? editingCategory.id
      : (categoryForm.id || categoryForm.titleAr.toLowerCase().replace(/\s+/g, '-'));

    const newCat: Category = {
      id: catId,
      titleAr: categoryForm.titleAr || '',
      titleEn: categoryForm.titleEn || categoryForm.titleAr || '',
      subtitleAr: categoryForm.subtitleAr || 'تشكيلة ممتازة',
      subtitleEn: categoryForm.subtitleEn || 'Fresh quality',
      icon: categoryForm.icon || 'Package',
      bgColor: categoryForm.bgColor || 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
    };

    onSaveCategory(newCat);
    setEditingCategory(null);
    setIsAddingCategory(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fade-in font-['Cairo']">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#10121A] border border-[#252838] rounded-3xl shadow-2xl text-white flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#202334] bg-[#141622]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-500 to-red-500 flex items-center justify-center text-white font-extrabold shadow-lg">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-black text-white">
                  {lang === 'ar' ? 'لوحة تحكم وإدارة الماركت (التاجر)' : 'Market Admin Control Panel'}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-extrabold">
                  {lang === 'ar' ? 'وضع التحرير' : 'Edit Mode'}
                </span>
                {isSupabaseConfigured && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 text-[10px] font-extrabold flex items-center gap-1">
                    <Database className="w-3 h-3 text-emerald-400 animate-pulse" />
                    <span>{lang === 'ar' ? 'مزامنة Supabase متصلة ⚡' : 'Supabase Active ⚡'}</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400">
                {lang === 'ar'
                  ? 'تعديل السلع، الأسعار، العناوين، وأرقام الهواتف'
                  : 'Manage products, prices, contact details, and categories'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-2xl bg-[#1C1F2E] hover:bg-[#282C40] text-gray-300 hover:text-white transition-all border border-[#2D3144]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Tabs */}
        <div className="flex items-center gap-2 p-3 bg-[#12141F] border-b border-[#202334] overflow-x-auto">
          <button
            onClick={() => setActiveTab('store')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap ${
              activeTab === 'store'
                ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-md'
                : 'bg-[#181B28] text-gray-400 hover:text-white hover:bg-[#202434]'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تفاصيل الماركت والعنوان' : 'Store & Contact Info'}</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap ${
              activeTab === 'products'
                ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-md'
                : 'bg-[#181B28] text-gray-400 hover:text-white hover:bg-[#202434]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>
              {lang === 'ar' ? `السلع والمنتجات (${products.length})` : `Products (${products.length})`}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap ${
              activeTab === 'categories'
                ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-md'
                : 'bg-[#181B28] text-gray-400 hover:text-white hover:bg-[#202434]'
            }`}
          >
            <FolderTree className="w-4 h-4" />
            <span>
              {lang === 'ar' ? `الأقسام (${categories.length})` : `Categories (${categories.length})`}
            </span>
          </button>
        </div>

        {/* Tab Contents Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* TAB 1: Store & Contact Details */}
          {activeTab === 'store' && (
            <form onSubmit={handleSaveStoreConfig} className="space-y-5 max-w-2xl mx-auto">
              {savedConfigMsg && (
                <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs font-bold animate-pulse">
                  <Check className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'تم حفظ تفاصيل الماركت بنجاح!' : 'Store details saved successfully!'}</span>
                </div>
              )}

              {/* Store Open/Closed & Automated Schedule Card */}
              <div className="p-4 rounded-2xl bg-[#161824] border border-[#262A3C] space-y-4">
                {/* Header with calculated live state badge */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Store className="w-4 h-4 text-amber-400" />
                    <span>{lang === 'ar' ? 'حالة الماركت وجدولة مواعيد العمل' : 'Store Status & Working Hours Schedule'}</span>
                  </h4>

                  {(() => {
                    const isLiveOpen = isStoreCurrentlyOpen(configForm);
                    return (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-black border flex items-center gap-1.5 shadow-sm ${
                          isLiveOpen
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                            : 'bg-red-500/20 text-red-400 border-red-500/40'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${isLiveOpen ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
                        <span>{isLiveOpen ? (lang === 'ar' ? 'مفتوح حالياً 🟢' : 'Currently Open 🟢') : (lang === 'ar' ? 'مغلق حالياً 🔴' : 'Currently Closed 🔴')}</span>
                      </span>
                    );
                  })()}
                </div>

                {/* Mode Selection Tabs (Manual vs Automated Schedule) */}
                <div className="grid grid-cols-2 gap-2 bg-[#11131C] p-1.5 rounded-xl border border-[#262A3C]">
                  <button
                    type="button"
                    onClick={() => setConfigForm({ ...configForm, autoScheduleEnabled: false })}
                    className={`py-2 px-3 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      !configForm.autoScheduleEnabled
                        ? 'bg-[#202434] text-white shadow-md border border-gray-700'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lang === 'ar' ? 'تحكم يدوي مباشر' : 'Manual Control'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfigForm({ ...configForm, autoScheduleEnabled: true })}
                    className={`py-2 px-3 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      configForm.autoScheduleEnabled
                        ? 'bg-[#202434] text-amber-400 shadow-md border border-amber-500/40'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lang === 'ar' ? 'جدولة تلقائية بالساعات ⏰' : 'Auto Schedule ⏰'}</span>
                  </button>
                </div>

                {/* Mode 1: Manual Controls */}
                {!configForm.autoScheduleEnabled ? (
                  <div className="space-y-2">
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      {lang === 'ar'
                        ? 'تغيير حالة الماركت فوراً وبشكل يدوي (يظهر الرمز في أعلى الموقع):'
                        : 'Directly set store status immediately:'}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setConfigForm({ ...configForm, isOpen: true })}
                        className={`py-3 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                          configForm.isOpen !== false
                            ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-950/50 scale-[1.02]'
                            : 'bg-[#11131C] text-gray-400 border-[#262A3C] hover:text-white'
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
                        <span>{lang === 'ar' ? 'مفتوح (تفعيل 🟢)' : 'Open (Enable 🟢)'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setConfigForm({ ...configForm, isOpen: false })}
                        className={`py-3 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                          configForm.isOpen === false
                            ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-950/50 scale-[1.02]'
                            : 'bg-[#11131C] text-gray-400 border-[#262A3C] hover:text-white'
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-red-300" />
                        <span>{lang === 'ar' ? 'مغلق (إيقاف 🔴)' : 'Closed (Disable 🔴)'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Mode 2: Automated Schedule Inputs */
                  <div className="space-y-3 bg-[#11131C] p-3.5 rounded-xl border border-amber-500/20">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                      <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{lang === 'ar' ? 'تحديد مواعيد الفتح والإغلاق التلقائية:' : 'Set Automated Open & Close Hours:'}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-extrabold text-gray-300 block mb-1">
                          {lang === 'ar' ? 'ساعة الفتح (Open Time)' : 'Opening Hour'}
                        </label>
                        <input
                          type="time"
                          value={configForm.openTime || '08:00'}
                          onChange={(e) => setConfigForm({ ...configForm, openTime: e.target.value })}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#161824] border border-[#262A3C] text-white text-xs font-mono font-bold focus:border-amber-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-extrabold text-gray-300 block mb-1">
                          {lang === 'ar' ? 'ساعة الإغلاق (Close Time)' : 'Closing Hour'}
                        </label>
                        <input
                          type="time"
                          value={configForm.closeTime || '23:00'}
                          onChange={(e) => setConfigForm({ ...configForm, closeTime: e.target.value })}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#161824] border border-[#262A3C] text-white text-xs font-mono font-bold focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <p className="text-[11px] text-amber-200/90 leading-relaxed bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20">
                      💡 {lang === 'ar'
                        ? `عند التفعيل، سيتحول الماركت تلقائياً إلى (مفتوح 🟢) بين الساعة ${configForm.openTime || '08:00'} والساعة ${configForm.closeTime || '23:00'}، وفي باقي الأوقات يتحول إلى (مغلق 🔴).`
                        : `Store will automatically open between ${configForm.openTime || '08:00'} and ${configForm.closeTime || '23:00'} and close otherwise.`}
                    </p>
                  </div>
                )}
              </div>

              {/* Promo Coupon Settings Card */}
              <div className="p-4 rounded-2xl bg-[#161824] border border-[#262A3C] space-y-4">
                <h4 className="text-xs font-black text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-rose-400" />
                  <span>{lang === 'ar' ? 'إعدادات كود الخصم ونسبة التخفيض' : 'Discount Coupon Code & Percentage'}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300">
                      {lang === 'ar' ? 'كود الخصم (Promo Code)' : 'Discount Code'}
                    </label>
                    <input
                      type="text"
                      value={configForm.promoCode ?? 'SULTAN10'}
                      onChange={(e) => setConfigForm({ ...configForm, promoCode: e.target.value.toUpperCase() })}
                      placeholder="SULTAN10"
                      required
                      className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs font-mono font-bold focus:border-rose-500 focus:outline-none uppercase"
                    />
                    <p className="text-[10px] text-gray-400 mt-1">
                      {lang === 'ar' ? 'الكود المعتمد الذي يدخله الزبون في سلة التسوق' : 'Code entered by customer in shopping cart'}
                    </p>
                  </div>

                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300">
                      {lang === 'ar' ? 'نسبة الخصم (%) (Discount %)' : 'Discount Percent (%)'}
                    </label>
                    <input
                      type="number"
                      value={configForm.promoDiscountPercent ?? 10}
                      onChange={(e) => setConfigForm({ ...configForm, promoDiscountPercent: Number(e.target.value) })}
                      placeholder="10"
                      min="1"
                      max="100"
                      required
                      className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs font-bold focus:border-rose-500 focus:outline-none"
                    />
                    <p className="text-[10px] text-gray-400 mt-1">
                      {lang === 'ar' ? 'النسبة المئوية المخصومة من مجموع الفاتورة' : 'Percentage deducted from order subtotal'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Store Name Arabic */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-gray-300">
                    {lang === 'ar' ? 'اسم الماركت (بالعربية)' : 'Store Name (Arabic)'}
                  </label>
                  <input
                    type="text"
                    value={configForm.nameAr}
                    onChange={(e) => setConfigForm({ ...configForm, nameAr: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-[#181A26] border border-[#2B2F42] text-white text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>

                {/* Store Name English */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-gray-300">
                    {lang === 'ar' ? 'اسم الماركت (بالإنكليزية)' : 'Store Name (English)'}
                  </label>
                  <input
                    type="text"
                    value={configForm.nameEn}
                    onChange={(e) => setConfigForm({ ...configForm, nameEn: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-[#181A26] border border-[#2B2F42] text-white text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-gray-300 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-400" />
                  <span>{lang === 'ar' ? 'عنوان الماركت التفصيلي' : 'Store Address'}</span>
                </label>
                <input
                  type="text"
                  value={configForm.addressAr}
                  onChange={(e) => setConfigForm({ ...configForm, addressAr: e.target.value, addressEn: e.target.value })}
                  placeholder="بانياس القصور"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#181A26] border border-[#2B2F42] text-white text-sm focus:border-red-500 focus:outline-none"
                />
              </div>

              {/* Phone Numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-gray-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{lang === 'ar' ? 'رقم الهاتف الرئيسي' : 'Primary Phone'}</span>
                  </label>
                  <input
                    type="text"
                    value={configForm.marketPhone}
                    onChange={(e) => setConfigForm({ ...configForm, marketPhone: e.target.value })}
                    placeholder="00963940758127"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-[#181A26] border border-[#2B2F42] text-white text-sm dir-ltr focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-gray-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-orange-400" />
                    <span>{lang === 'ar' ? 'رقم الهاتف الإضافي' : 'Secondary Phone'}</span>
                  </label>
                  <input
                    type="text"
                    value={configForm.secondaryPhone}
                    onChange={(e) => setConfigForm({ ...configForm, secondaryPhone: e.target.value })}
                    placeholder="00963992158942"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-[#181A26] border border-[#2B2F42] text-white text-sm dir-ltr focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="p-4 rounded-2xl bg-[#161824] border border-[#262A3C] space-y-4">
                <h4 className="text-xs font-black text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Globe className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'روابط التواصل الاجتماعي والواتساب' : 'Social & WhatsApp Links'}</span>
                </h4>

                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300">
                      رقم الواتساب (WhatsApp Number)
                    </label>
                    <input
                      type="text"
                      value={configForm.whatsappNumber}
                      onChange={(e) => setConfigForm({ ...configForm, whatsappNumber: e.target.value })}
                      placeholder="963940758127"
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs dir-ltr"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300">
                      رابط الفيسبوك (Facebook URL)
                    </label>
                    <input
                      type="text"
                      value={configForm.facebookUrl}
                      onChange={(e) => setConfigForm({ ...configForm, facebookUrl: e.target.value })}
                      placeholder="https://facebook.com/alsultanmarket"
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs dir-ltr"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300 flex items-center justify-between">
                      <span>رابط تحميل التطبيق المباشر (App / APK Download Link)</span>
                      <span className="text-[10px] text-amber-400">اختياري</span>
                    </label>
                    <input
                      type="text"
                      value={configForm.appDownloadUrl || ''}
                      onChange={(e) => setConfigForm({ ...configForm, appDownloadUrl: e.target.value })}
                      placeholder="https://alsultanmarket.com/app.apk"
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs dir-ltr"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300">
                      رابط الانستغرام (Instagram URL)
                    </label>
                    <input
                      type="text"
                      value={configForm.instagramUrl}
                      onChange={(e) => setConfigForm({ ...configForm, instagramUrl: e.target.value })}
                      placeholder="https://instagram.com/alsultanmarket"
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs dir-ltr"
                    />
                  </div>
                </div>

                {/* Google Play & Capacitor Native Android Release Card */}
                <div className="mt-4 p-3.5 rounded-2xl bg-[#0F121C] border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-400 flex items-center gap-1.5">
                      <Smartphone className="w-4 h-4 text-amber-400" />
                      <span>إعدادات تطبيق أندرويد لمتجر غوغل بلاي (Google Play Native App)</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                      جاهز للتصدير 🤖
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-300">
                    <div className="p-2 rounded-xl bg-black/40 border border-white/5 dir-ltr">
                      <span className="text-gray-400 block text-[10px]">Package ID:</span>
                      <strong className="text-amber-300 font-mono">com.alsultan.market</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-black/40 border border-white/5">
                      <span className="text-gray-400 block text-[10px]">اسم التطبيق:</span>
                      <strong className="text-white">ماركت السلطان بانياس</strong>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    تمت إضافة تهيئة Capacitor الأصلي <code className="text-amber-300">capacitor.config.json</code> وربط قاعدة بيانات Supabase الحية بالكامل. لتوليد حزمة AAB الموقعة لـ Google Play Console استخدم الأمر: <code className="text-emerald-400 dir-ltr">npx cap add android && npx cap open android</code>
                  </p>
                </div>
              </div>

              {/* Delivery Settings Section */}
              <div className="p-4 rounded-2xl bg-[#161824] border border-[#262A3C] space-y-4">
                <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Truck className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إعدادات وأجرة التوصيل والحد المجاني' : 'Delivery & Free Shipping Settings'}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300">
                      {lang === 'ar' ? 'حد التوصيل المجاني (ل.س)' : 'Free Delivery Limit (L.S)'}
                    </label>
                    <input
                      type="number"
                      value={configForm.freeDeliveryThreshold ?? 25000}
                      onChange={(e) => setConfigForm({ ...configForm, freeDeliveryThreshold: Number(e.target.value) })}
                      placeholder="25000"
                      required
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs font-bold focus:border-emerald-500 focus:outline-none"
                    />
                    <p className="text-[10px] text-gray-400 mt-1">
                      {lang === 'ar' ? 'عند وصول قيمة السلة لهذا الرقم يصبح التوصيل مجانياً تلقائياً' : 'Free delivery triggers when order subtotal hits this amount'}
                    </p>
                  </div>

                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300">
                      {lang === 'ar' ? 'أجرة التوصيل العادية (ل.س)' : 'Standard Delivery Fee (L.S)'}
                    </label>
                    <input
                      type="number"
                      value={configForm.deliveryFee ?? 2500}
                      onChange={(e) => setConfigForm({ ...configForm, deliveryFee: Number(e.target.value) })}
                      placeholder="2500"
                      required
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs font-bold focus:border-emerald-500 focus:outline-none"
                    />
                    <p className="text-[10px] text-gray-400 mt-1">
                      {lang === 'ar' ? 'تكلفة التوصيل المطبقة إذا كانت السلة أقل من الحد المجاني' : 'Standard fee applied when below free delivery limit'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Admin Security Credentials Section */}
              <div className="p-4 rounded-2xl bg-[#161824] border border-[#262A3C] space-y-4">
                <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Lock className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'تغيير معلومات الدخول ولوحة تحكم التاجر' : 'Change Merchant Admin Login Credentials'}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300 flex items-center gap-1">
                      <User className="w-3 h-3 text-orange-400" />
                      <span>{lang === 'ar' ? 'اسم المستخدم للتاجر (Username)' : 'Admin Username'}</span>
                    </label>
                    <input
                      type="text"
                      value={configForm.adminUsername || 'admin'}
                      onChange={(e) => setConfigForm({ ...configForm, adminUsername: e.target.value })}
                      placeholder="admin"
                      required
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-extrabold text-gray-300 flex items-center gap-1">
                      <KeyRound className="w-3 h-3 text-red-400" />
                      <span>{lang === 'ar' ? 'كلمة المرور للتاجر (Password)' : 'Admin Password'}</span>
                    </label>
                    <input
                      type="text"
                      value={configForm.adminPassword || '123456'}
                      onChange={(e) => setConfigForm({ ...configForm, adminPassword: e.target.value })}
                      placeholder="123456"
                      required
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#11131C] border border-[#262A3C] text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/20 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{lang === 'ar' ? 'حفظ تفاصيل الماركت' : 'Save Market Details'}</span>
              </button>
            </form>
          )}

          {/* TAB 2: Products Management */}
          {activeTab === 'products' && (
            <div className="space-y-5">
              
              {/* Product Add / Edit Form Modal or Banner */}
              {(isAddingProduct || editingProduct) && (
                <form
                  onSubmit={handleProductSubmit}
                  className="p-5 rounded-3xl bg-[#161824] border border-[#2E3348] space-y-4 shadow-xl"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#252A3C]">
                    <h3 className="text-sm font-extrabold text-orange-400 flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      <span>
                        {editingProduct
                          ? (lang === 'ar' ? `تعديل السلعة: ${editingProduct.nameAr}` : `Edit Product: ${editingProduct.nameEn}`)
                          : (lang === 'ar' ? 'إضافة سلعة جديدة' : 'Add New Product')}
                      </span>
                    </h3>

                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingProduct(false);
                        setEditingProduct(null);
                      }}
                      className="p-1.5 rounded-xl bg-[#222638] text-gray-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-300">اسم السلعة (بالعربية)</label>
                      <input
                        type="text"
                        value={productForm.nameAr || ''}
                        onChange={(e) => setProductForm({ ...productForm, nameAr: e.target.value })}
                        required
                        className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs focus:border-orange-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-300">اسم السلعة (بالإنكليزية)</label>
                      <input
                        type="text"
                        value={productForm.nameEn || ''}
                        onChange={(e) => setProductForm({ ...productForm, nameEn: e.target.value })}
                        className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs focus:border-orange-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-300">السعر (ل.س)</label>
                      <input
                        type="number"
                        value={productForm.price || ''}
                        onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                        required
                        className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs focus:border-orange-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-300">السعر قبل الخصم (اختياري للعروض)</label>
                      <input
                        type="number"
                        value={productForm.originalPrice || ''}
                        onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value ? Number(e.target.value) : undefined })}
                        className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs focus:border-orange-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-300">القسم / الفئة</label>
                      <select
                        value={productForm.category || categories[0]?.id}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                        className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs focus:border-orange-500 focus:outline-none"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.titleAr} ({c.titleEn})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-300">وحدة البيع (مثال: لكل kg / لكل قطعة)</label>
                      <input
                        type="text"
                        value={productForm.unitAr || ''}
                        onChange={(e) => setProductForm({ ...productForm, unitAr: e.target.value, unitEn: e.target.value })}
                        className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs focus:border-orange-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-300">رابط صورة السلعة (URL)</label>
                    <input
                      type="text"
                      value={productForm.image || ''}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs dir-ltr focus:border-orange-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-amber-400">
                      <input
                        type="checkbox"
                        checked={Boolean(productForm.isOffer)}
                        onChange={(e) => setProductForm({ ...productForm, isOffer: e.target.checked })}
                        className="w-4 h-4 rounded accent-orange-500"
                      />
                      <span>عرض وتخفيض ممتاز 🔥</span>
                    </label>

                    {productForm.isOffer && (
                      <input
                        type="text"
                        placeholder="علامة العرض (مثال: خصم 20%)"
                        value={productForm.offerBadgeAr || ''}
                        onChange={(e) => setProductForm({ ...productForm, offerBadgeAr: e.target.value })}
                        className="flex-1 px-3 py-1.5 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs"
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingProduct(false);
                        setEditingProduct(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#222536] hover:bg-[#2C3046] text-gray-300 text-xs font-bold"
                    >
                      إلغاء
                    </button>

                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold shadow-md flex items-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      <span>{editingProduct ? 'حفظ التعديلات' : 'إضافة السلعة'}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Add Product Button & Reset Defaults */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#141724] p-3.5 rounded-2xl border border-[#222638]">
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setProductForm({
                      nameAr: '',
                      nameEn: '',
                      category: categories[0]?.id || 'fresh-vegetables',
                      price: 5000,
                      originalPrice: 6500,
                      unitAr: 'لكل kg',
                      unitEn: 'per kg',
                      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80',
                      isOffer: false,
                    });
                    setIsAddingProduct(true);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إضافة سلعة جديدة' : 'Add Product'}</span>
                </button>

                <button
                  onClick={() => {
                    if (confirm('هل أنت تأكد من إعادة ضبط قائمة السلع إلى الوضع الافتراضي؟')) {
                      onResetProducts();
                    }
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#1C1F2D] hover:bg-red-500/20 text-gray-400 hover:text-red-400 text-xs font-bold border border-[#2A2E42] transition-all flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'استعادة السلع الافتراضية' : 'Reset to Default Products'}</span>
                </button>
              </div>

              {/* Products Table/Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-[#141622] border border-[#222536] hover:border-[#32364E] transition-all"
                  >
                    <img
                      src={p.image}
                      alt={p.nameAr}
                      className="w-14 h-14 object-cover rounded-xl border border-gray-800 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-white truncate">{p.nameAr}</span>
                        {p.isOffer && (
                          <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold shrink-0">
                            عرض 🔥
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-orange-400 font-extrabold mt-0.5">
                        {p.price.toLocaleString('ar-SY')} ل.س / {p.unitAr}
                      </div>
                      <div className="text-[10px] text-gray-400 truncate">
                        القسم: {categories.find((c) => c.id === p.category)?.titleAr || p.category}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => {
                          setEditingProduct(p);
                          setProductForm({ ...p });
                          setIsAddingProduct(false);
                        }}
                        className="p-2 rounded-xl bg-[#1F2334] hover:bg-orange-500/20 text-orange-400 border border-[#2E334A] transition-all"
                        title="تعديل السلعة"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`هل ترغب بحذف السلعة "${p.nameAr}"؟`)) {
                            onDeleteProduct(p.id);
                          }
                        }}
                        className="p-2 rounded-xl bg-[#1F2334] hover:bg-red-500/20 text-red-400 border border-[#2E334A] transition-all"
                        title="حذف السلعة"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 3: Categories Management */}
          {activeTab === 'categories' && (
            <div className="space-y-4">
              
              {/* Category Add/Edit Form */}
              {(isAddingCategory || editingCategory) && (
                <form
                  onSubmit={handleCategorySubmit}
                  className="p-5 rounded-3xl bg-[#161824] border border-[#2E3348] space-y-4 shadow-xl"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#252A3C]">
                    <h3 className="text-sm font-extrabold text-orange-400">
                      {editingCategory ? 'تعديل القسم' : 'إضافة قسم جديد'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingCategory(false);
                        setEditingCategory(null);
                      }}
                      className="p-1 rounded-xl bg-[#222638] text-gray-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-300">اسم القسم (بالعربية)</label>
                      <input
                        type="text"
                        value={categoryForm.titleAr || ''}
                        onChange={(e) => setCategoryForm({ ...categoryForm, titleAr: e.target.value })}
                        required
                        className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-300">اسم القسم (بالإنكليزية)</label>
                      <input
                        type="text"
                        value={categoryForm.titleEn || ''}
                        onChange={(e) => setCategoryForm({ ...categoryForm, titleEn: e.target.value })}
                        className="w-full mt-1 px-3.5 py-2 rounded-xl bg-[#10121B] border border-[#282D40] text-white text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingCategory(false);
                        setEditingCategory(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#222536] text-gray-300 text-xs font-bold"
                    >
                      إلغاء
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-orange-500 text-white text-xs font-extrabold"
                    >
                      حفظ القسم
                    </button>
                  </div>
                </form>
              )}

              <div className="flex justify-between items-center bg-[#141724] p-3.5 rounded-2xl border border-[#222638]">
                <button
                  onClick={() => {
                    setEditingCategory(null);
                    setCategoryForm({
                      id: `cat-${Date.now()}`,
                      titleAr: '',
                      titleEn: '',
                      subtitleAr: 'طازج وممتاز',
                      subtitleEn: 'Fresh quality',
                      icon: 'Package',
                      bgColor: 'from-orange-500/20 to-amber-500/20 border-orange-500/30',
                    });
                    setIsAddingCategory(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-extrabold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة قسم جديد</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#141622] border border-[#222536]"
                  >
                    <div>
                      <div className="text-xs font-black text-white">{cat.titleAr}</div>
                      <div className="text-[11px] text-gray-400">{cat.titleEn}</div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditingCategory(cat);
                          setCategoryForm({ ...cat });
                          setIsAddingCategory(false);
                        }}
                        className="p-2 rounded-xl bg-[#1F2334] text-orange-400 hover:bg-orange-500/20"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      {categories.length > 1 && (
                        <button
                          onClick={() => {
                            if (confirm(`حذف قسم "${cat.titleAr}"؟`)) {
                              onDeleteCategory(cat.id);
                            }
                          }}
                          className="p-2 rounded-xl bg-[#1F2334] text-red-400 hover:bg-red-500/20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#141622] border-t border-[#202334] flex items-center justify-between text-xs text-gray-400">
          <span>الماركت: {storeConfig.nameAr} — {storeConfig.addressAr}</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-bold"
          >
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
};
