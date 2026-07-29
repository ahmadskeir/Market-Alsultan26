import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { HeroBanner } from './components/HeroBanner';
import { CategoriesSection } from './components/CategoriesSection';
import { ProductSection } from './components/ProductSection';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CheckoutModal } from './components/CheckoutModal';
import { ProfileModal } from './components/ProfileModal';
import { FavoritesModal } from './components/FavoritesModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminControlPanel } from './components/AdminControlPanel';
import { SmartTrendingBar } from './components/SmartTrendingBar';
import { DownloadAppModal } from './components/DownloadAppModal';
import { LandingPage } from './components/LandingPage';
import { supabase, isSupabaseConfigured } from './lib/supabase';

import { HERO_BANNERS, CATEGORIES, PRODUCTS } from './data/mockData';
import { Language, Product, Category, CartItem, StoreConfig, isStoreCurrentlyOpen } from './types';
import {
  Sparkles,
  ShoppingBag,
  Truck,
  Heart,
  Search,
  Code2,
  Phone,
  MapPin,
  ShieldCheck,
  LogOut,
  Settings,
  Edit3,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Facebook,
  Eye,
} from 'lucide-react';

const DEFAULT_STORE_CONFIG: StoreConfig = {
  nameAr: 'ماركت السلطان',
  nameEn: 'Market Alsultan',
  subtitleAr: 'توصيل إليك • بقالة وخضار طازجة يومياً',
  subtitleEn: 'Delivered to you • Fresh groceries daily',
  addressAr: 'بانياس القصور',
  addressEn: 'Baniyas Al-Qusour',
  marketPhone: '00963940758127',
  secondaryPhone: '00963992158942',
  whatsappNumber: '963940758127',
  facebookUrl: 'https://www.facebook.com/ahmad.abdullah.skeir.2025',
  instagramUrl: 'https://instagram.com',
  freeDeliveryThreshold: 25000,
  deliveryFee: 2500,
  isOpen: true,
  autoScheduleEnabled: false,
  openTime: '08:00',
  closeTime: '23:00',
  promoCode: 'SULTAN10',
  promoDiscountPercent: 10,
  adminUsername: 'admin',
  adminPassword: '123456',
};

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showLandingPage, setShowLandingPage] = useState(true);

  // Store Configuration State (Editable by Merchant)
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => {
    try {
      const saved = localStorage.getItem('market_sultan_store_config');
      return saved ? { ...DEFAULT_STORE_CONFIG, ...JSON.parse(saved) } : DEFAULT_STORE_CONFIG;
    } catch {
      return DEFAULT_STORE_CONFIG;
    }
  });

  // Products State (Editable by Merchant)
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('market_sultan_products');
      if (!saved) return PRODUCTS;
      const parsed: Product[] = JSON.parse(saved);
      
      // Sync default images from PRODUCTS and ensure new items like Mate exist
      const updated = parsed.map((p) => {
        const defaultProd = PRODUCTS.find((d) => d.id === p.id || d.nameAr === p.nameAr);
        if (defaultProd) {
          return { ...p, image: defaultProd.image };
        }
        return p;
      });

      // Check if p0 (Mate) exists, if not add it
      if (!updated.some((p) => p.id === 'p0' || p.nameAr.includes('متة'))) {
        const mate = PRODUCTS.find((d) => d.id === 'p0');
        if (mate) updated.unshift(mate);
      }

      return updated;
    } catch {
      return PRODUCTS;
    }
  });

  // Categories State (Editable by Merchant)
  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const saved = localStorage.getItem('market_sultan_categories');
      return saved ? JSON.parse(saved) : CATEGORIES;
    } catch {
      return CATEGORIES;
    }
  });

  // Merchant Admin Auth & Modals
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('market_sultan_admin_logged') === 'true';
    } catch {
      return false;
    }
  });
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // App States
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('market_sultan_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('market_sultan_favs');
      return saved ? JSON.parse(saved) : ['p1', 'p2', 'p5'];
    } catch {
      return ['p1', 'p2', 'p5'];
    }
  });

  // Schedule Tick for store status re-evaluation
  const [nowTick, setNowTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setNowTick((prev) => prev + 1);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const isStoreOpen = useMemo(() => isStoreCurrentlyOpen(storeConfig), [storeConfig, nowTick]);

  const [activeCity, setActiveCity] = useState('بانياس القصور');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isDownloadAppOpen, setIsDownloadAppOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [appliedDiscountAmount, setAppliedDiscountAmount] = useState(0);

  // Sync RTL / LTR document attributes
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Sync LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('market_sultan_store_config', JSON.stringify(storeConfig));
    } catch (e) {
      console.error(e);
    }
  }, [storeConfig]);

  useEffect(() => {
    try {
      localStorage.setItem('market_sultan_products', JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('market_sultan_categories', JSON.stringify(categories));
    } catch (e) {
      console.error(e);
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem('market_sultan_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('market_sultan_favs', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  // Ref for products to safely match in popstate
  const productsRef = React.useRef(products);
  useEffect(() => {
    productsRef.current = products;
  }, [products]);

  // Helper to push state onto browser history stack
  const pushNavState = React.useCallback(
    (overrides: {
      landing?: boolean;
      category?: string | null;
      search?: string;
      cart?: boolean;
      checkout?: boolean;
      favorites?: boolean;
      profile?: boolean;
      download?: boolean;
      adminLogin?: boolean;
      adminPanel?: boolean;
      productId?: string | null;
    }) => {
      const nextState = {
        landing: showLandingPage,
        category: selectedCategory,
        search: searchQuery,
        cart: isCartOpen,
        checkout: isCheckoutOpen,
        favorites: isFavoritesOpen,
        profile: isProfileOpen,
        download: isDownloadAppOpen,
        adminLogin: isAdminLoginOpen,
        adminPanel: isAdminPanelOpen,
        productId: selectedProduct ? selectedProduct.id : null,
        ...overrides,
      };
      try {
        window.history.pushState(nextState, '');
      } catch (e) {
        console.error(e);
      }
    },
    [
      showLandingPage,
      selectedCategory,
      searchQuery,
      isCartOpen,
      isCheckoutOpen,
      isFavoritesOpen,
      isProfileOpen,
      isDownloadAppOpen,
      isAdminLoginOpen,
      isAdminPanelOpen,
      selectedProduct,
    ]
  );

  // History API popstate handler for phone device Back button / Browser Back
  useEffect(() => {
    const initialState = {
      landing: showLandingPage,
      category: selectedCategory,
      search: searchQuery,
      cart: isCartOpen,
      checkout: isCheckoutOpen,
      favorites: isFavoritesOpen,
      profile: isProfileOpen,
      download: isDownloadAppOpen,
      adminLogin: isAdminLoginOpen,
      adminPanel: isAdminPanelOpen,
      productId: selectedProduct ? selectedProduct.id : null,
    };
    if (!window.history.state) {
      window.history.replaceState(initialState, '');
    }

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state;
      if (state) {
        setShowLandingPage(!!state.landing);
        setSelectedCategory(state.category ?? null);
        setSearchQuery(state.search || '');
        setIsCartOpen(!!state.cart);
        setIsCheckoutOpen(!!state.checkout);
        setIsFavoritesOpen(!!state.favorites);
        setIsProfileOpen(!!state.profile);
        setIsDownloadAppOpen(!!state.download);
        setIsAdminLoginOpen(!!state.adminLogin);
        setIsAdminPanelOpen(!!state.adminPanel);

        if (state.productId) {
          const found = productsRef.current.find((p) => p.id === state.productId);
          setSelectedProduct(found || null);
        } else {
          setSelectedProduct(null);
        }
      } else {
        setShowLandingPage(true);
        setSelectedCategory(null);
        setSearchQuery('');
        setIsCartOpen(false);
        setIsCheckoutOpen(false);
        setIsFavoritesOpen(false);
        setIsProfileOpen(false);
        setIsDownloadAppOpen(false);
        setIsAdminLoginOpen(false);
        setIsAdminPanelOpen(false);
        setSelectedProduct(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Navigation & Modal Action Handlers with History API Sync
  const handleSelectShopNow = () => {
    pushNavState({ landing: false, category: null, search: '' });
    setShowLandingPage(false);
  };

  const handleOpenWelcomePage = () => {
    pushNavState({ landing: true, category: null, search: '' });
    setShowLandingPage(true);
  };

  const handleSelectCategory = (catId: string | null) => {
    if (catId === selectedCategory) return;
    pushNavState({ landing: false, category: catId });
    setSelectedCategory(catId);
  };

  const handleResetFilters = () => {
    if (window.history.state?.category || window.history.state?.search) {
      window.history.back();
    } else {
      setSelectedCategory(null);
      setSearchQuery('');
    }
  };

  const handleOpenProductDetail = (product: Product) => {
    pushNavState({ productId: product.id });
    setSelectedProduct(product);
  };

  const handleCloseProductDetail = () => {
    if (window.history.state?.productId) {
      window.history.back();
    } else {
      setSelectedProduct(null);
    }
  };

  const handleOpenCart = () => {
    pushNavState({ cart: true });
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    if (window.history.state?.cart) {
      window.history.back();
    } else {
      setIsCartOpen(false);
    }
  };

  const handleOpenCheckout = (discount: number) => {
    setAppliedDiscountAmount(discount);
    pushNavState({ cart: false, checkout: true });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    if (window.history.state?.checkout) {
      window.history.back();
    } else {
      setIsCheckoutOpen(false);
    }
  };

  const handleOpenFavorites = () => {
    pushNavState({ favorites: true });
    setIsFavoritesOpen(true);
  };

  const handleCloseFavorites = () => {
    if (window.history.state?.favorites) {
      window.history.back();
    } else {
      setIsFavoritesOpen(false);
    }
  };

  const handleOpenProfile = () => {
    pushNavState({ profile: true });
    setIsProfileOpen(true);
  };

  const handleCloseProfile = () => {
    if (window.history.state?.profile) {
      window.history.back();
    } else {
      setIsProfileOpen(false);
    }
  };

  const handleOpenDownloadApp = () => {
    pushNavState({ download: true });
    setIsDownloadAppOpen(true);
  };

  const handleCloseDownloadApp = () => {
    if (window.history.state?.download) {
      window.history.back();
    } else {
      setIsDownloadAppOpen(false);
    }
  };

  const handleOpenAdminTrigger = () => {
    if (isAdminLoggedIn) {
      pushNavState({ adminPanel: true });
      setIsAdminPanelOpen(true);
    } else {
      pushNavState({ adminLogin: true });
      setIsAdminLoginOpen(true);
    }
  };

  const handleCloseAdminLogin = () => {
    if (window.history.state?.adminLogin) {
      window.history.back();
    } else {
      setIsAdminLoginOpen(false);
    }
  };

  const handleCloseAdminPanel = () => {
    if (window.history.state?.adminPanel) {
      window.history.back();
    } else {
      setIsAdminPanelOpen(false);
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    try {
      sessionStorage.setItem('market_sultan_admin_logged', 'true');
    } catch (e) {
      console.error(e);
    }
    handleCloseAdminLogin();
    handleOpenAdminTrigger();
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    try {
      sessionStorage.removeItem('market_sultan_admin_logged');
    } catch (e) {
      console.error(e);
    }
    setIsAdminPanelOpen(false);
  };

  const handleSaveStoreConfig = (newConfig: StoreConfig) => {
    setStoreConfig(newConfig);
  };

  const handleSaveProduct = (updatedProduct: Product) => {
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === updatedProduct.id);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = updatedProduct;
        return copy;
      }
      return [updatedProduct, ...prev];
    });
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleResetProducts = () => {
    setProducts(PRODUCTS);
    localStorage.removeItem('market_sultan_products');
  };

  const handleSaveCategory = (updatedCat: Category) => {
    setCategories((prev) => {
      const idx = prev.findIndex((c) => c.id === updatedCat.id);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = updatedCat;
        return copy;
      }
      return [...prev, updatedCat];
    });
  };

  const handleDeleteCategory = (catId: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== catId));
  };

  // Handlers
  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleToggleFavorite = (product: Product) => {
    setFavorites((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const handleAddToCart = (product: Product, quantityToAdd = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantityToAdd;
        return updated;
      }
      return [...prev, { product, quantity: quantityToAdd }];
    });
  };

  const handleQuickBundleAdd = (productsToAdd: Product[]) => {
    setCartItems((prev) => {
      let updated = [...prev];
      productsToAdd.forEach((product) => {
        const idx = updated.findIndex((item) => item.product.id === product.id);
        if (idx > -1) {
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        } else {
          updated.push({ product, quantity: 1 });
        }
      });
      return updated;
    });
  };

  const handleUpdateQuantity = (product: Product, delta: number) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex === -1) return prev;

      const updated = [...prev];
      const newQty = updated[existingIndex].quantity + delta;

      if (newQty <= 0) {
        return updated.filter((item) => item.product.id !== product.id);
      }
      updated[existingIndex].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Map cart item quantities
  const cartQuantitiesMap = useMemo(() => {
    const map: { [key: string]: number } = {};
    cartItems.forEach((item) => {
      map[item.product.id] = item.quantity;
    });
    return map;
  }, [cartItems]);

  const totalCartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  // Filtered Products (uses editable state products)
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        p.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.descriptionAr?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.descriptionEn?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat = !selectedCategory || p.category === selectedCategory;

      return matchesSearch && matchesCat;
    });
  }, [products, searchQuery, selectedCategory]);

  // Specific Product Collections
  const todaysDeals = useMemo(() => {
    return filteredProducts.filter((p) => p.isOffer);
  }, [filteredProducts]);

  const produceProducts = useMemo(() => {
    return filteredProducts.filter((p) => p.category === 'produce' || p.category === 'fresh-vegetables');
  }, [filteredProducts]);

  const dairyProducts = useMemo(() => {
    return filteredProducts.filter((p) => p.category === 'dairy' || p.category === 'dairy-eggs');
  }, [filteredProducts]);

  const bakeryProducts = useMemo(() => {
    return filteredProducts.filter((p) => p.category === 'bakery' || p.category === 'baked-goods');
  }, [filteredProducts]);

  const pantryProducts = useMemo(() => {
    return filteredProducts.filter((p) => p.category === 'pantry' || p.category === 'pantry-supplies');
  }, [filteredProducts]);

  const favoriteProducts = useMemo(() => {
    return products.filter((p) => favorites.includes(p.id));
  }, [products, favorites]);

  if (showLandingPage) {
    return (
      <div className="min-h-screen bg-white">
        <LandingPage
          lang={lang}
          onSelectShopNow={handleSelectShopNow}
        />

        {/* Merchant Admin Modals */}
        <AdminLoginModal
          isOpen={isAdminLoginOpen}
          onClose={handleCloseAdminLogin}
          onLoginSuccess={handleAdminLoginSuccess}
          lang={lang}
          storeConfig={storeConfig}
        />

        <AdminControlPanel
          isOpen={isAdminPanelOpen}
          onClose={handleCloseAdminPanel}
          lang={lang}
          storeConfig={storeConfig}
          onSaveStoreConfig={handleSaveStoreConfig}
          products={products}
          onSaveProduct={handleSaveProduct}
          onDeleteProduct={handleDeleteProduct}
          onResetProducts={handleResetProducts}
          categories={categories}
          onSaveCategory={handleSaveCategory}
          onDeleteCategory={handleDeleteCategory}
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#0A0B0E] text-white selection:bg-[#FF2E4D] selection:text-white transition-all duration-300 ${totalCartCount > 0 ? 'pb-36 sm:pb-40' : 'pb-24'}`}>
      
      {/* Merchant Admin Mode Top Bar */}
      {isAdminLoggedIn && (
        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white py-2 px-4 shadow-xl flex items-center justify-between text-xs font-['Cairo'] sticky top-0 z-50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-200 animate-pulse" />
            <span className="font-extrabold">
              {lang === 'ar' ? 'وضع التعديل والتحكم بالماركت مفعل (التاجر)' : 'Merchant Edit Mode Active'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenAdminTrigger}
              className="px-3 py-1 rounded-xl bg-black/40 hover:bg-black/60 text-white font-extrabold flex items-center gap-1 border border-white/20 transition-all cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'لوحة التعديل والسلع' : 'Edit Panel'}</span>
            </button>
            <button
              onClick={handleAdminLogout}
              className="px-2.5 py-1 rounded-xl bg-red-900/60 hover:bg-red-900 text-white font-bold flex items-center gap-1 border border-red-400/30 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'خروج' : 'Logout'}</span>
            </button>
          </div>
        </div>
      )}

      {/* 1. Header Bar */}
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        cartCount={totalCartCount}
        onOpenCart={handleOpenCart}
        favoritesCount={favorites.length}
        onOpenFavorites={handleOpenFavorites}
        onOpenProfile={handleOpenProfile}
        onOpenAdminTrigger={handleOpenAdminTrigger}
        onOpenDownloadApp={handleOpenDownloadApp}
        isAdminLoggedIn={isAdminLoggedIn}
        activeCity={storeConfig.addressAr || activeCity}
        isOpen={isStoreOpen}
        onOpenWelcomePage={handleOpenWelcomePage}
      />

      {/* 2. Top Search Bar with Open/Closed Badge */}
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        lang={lang}
        onOpenDownloadApp={handleOpenDownloadApp}
        isOpen={isStoreOpen}
      />

      {/* Main Content View */}
      <main className="space-y-2">
        {/* 3. Hero Banner */}
        {!searchQuery && !selectedCategory && (
          <>
            <HeroBanner
              banners={HERO_BANNERS}
              lang={lang}
              onShopClick={() => {
                const produceEl = document.getElementById('section-produce');
                if (produceEl) {
                  produceEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />

            {/* Smart Trending Bar & Quick Reorder */}
            <SmartTrendingBar
              products={products}
              lang={lang}
              onAddToCart={handleAddToCart}
              onQuickBundleAdd={handleQuickBundleAdd}
              onOpenCart={handleOpenCart}
            />

            {/* Prominent Mobile App Download Callout Banner */}
            <div className="max-w-md mx-auto sm:max-w-xl md:max-w-3xl px-4 py-1">
              <div
                onClick={handleOpenDownloadApp}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#181B2B] via-[#221A2B] to-[#181B2B] border border-red-500/30 p-3.5 sm:p-4 shadow-xl flex items-center justify-between gap-3 cursor-pointer group hover:border-red-500/60 transition-all font-['Cairo']"
              >
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-red-600/10 rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform" />

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white shrink-0 shadow-md shadow-red-600/30 group-hover:scale-105 transition-transform">
                    <span className="text-xl sm:text-2xl animate-bounce">📱</span>
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-black text-white flex items-center gap-1.5">
                      <span>{lang === 'ar' ? 'تطبيق ماركت السلطان للهواتف' : 'Market Alsultan Mobile App'}</span>
                      <span className="text-[10px] bg-amber-400/20 text-amber-300 font-extrabold px-1.5 py-0.5 rounded-md border border-amber-400/30">
                        {lang === 'ar' ? 'جديد ⚡' : 'New ⚡'}
                      </span>
                    </h3>
                    <p className="text-[10px] sm:text-xs text-gray-300 mt-0.5">
                      {lang === 'ar'
                        ? 'انقر هنا لتحميل تطبيق الماركت واستلام عروض بانياس الحصرية'
                        : 'Click here to download the mobile app & get exclusive offers'}
                    </p>
                  </div>
                </div>

                <button className="px-3.5 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-xs shrink-0 shadow-lg shadow-red-600/40 group-hover:scale-105 transition-all">
                  {lang === 'ar' ? 'حمل التطبيق الآن' : 'Download Now'}
                </button>
              </div>
            </div>
          </>
        )}

        {/* 4. Shop by Category Section */}
        <CategoriesSection
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          lang={lang}
        />

        {/* Active Filter Badge reset button if category or search active */}
        {(selectedCategory || searchQuery) && (
          <div className="max-w-md mx-auto sm:max-w-xl md:max-w-3xl px-4 flex items-center justify-between my-2">
            <span className="text-xs text-gray-400 font-bold font-['Cairo']">
              {lang === 'ar' ? 'نتائج التصفية:' : 'Filtered Results:'}
            </span>
            <button
              onClick={handleResetFilters}
              className="text-xs text-red-400 hover:underline font-bold font-['Cairo']"
            >
              {lang === 'ar' ? 'إعادة عرض الكل' : 'Reset All Filters'}
            </button>
          </div>
        )}

        {/* 5. "Today's Deals" (عروض اليوم) Section */}
        {(!selectedCategory || todaysDeals.length > 0) && (
          <div id="section-deals">
            <ProductSection
              titleAr="عروض اليوم"
              titleEn="Today's Deals"
              subtitleAr="أفضل الأسعار اليومية"
              subtitleEn="Daily Special Offers"
              icon="flame"
              products={todaysDeals}
              lang={lang}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              cartItems={cartQuantitiesMap}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenQuickView={handleOpenProductDetail}
            />
          </div>
        )}

        {/* 6. "Fresh Vegetables & Fruits" (الخضار والفواكه الطازجة) Section */}
        {(!selectedCategory || selectedCategory === 'produce') && (
          <div id="section-produce">
            <ProductSection
              titleAr="الخضار والفواكه الطازجة"
              titleEn="Fresh Vegetables & Fruits"
              products={produceProducts}
              lang={lang}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              cartItems={cartQuantitiesMap}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenQuickView={handleOpenProductDetail}
            />
          </div>
        )}

        {/* 7. "Dairy & Eggs" (الألبان والبيض) Section */}
        {(!selectedCategory || selectedCategory === 'dairy') && (
          <div id="section-dairy">
            <ProductSection
              titleAr="الألبان والبيض"
              titleEn="Dairy & Eggs"
              products={dairyProducts}
              lang={lang}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              cartItems={cartQuantitiesMap}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenQuickView={handleOpenProductDetail}
            />
          </div>
        )}

        {/* 8. "Bakery & Bread" (مخبوزات وخبز) Section */}
        {(!selectedCategory || selectedCategory === 'bakery') && bakeryProducts.length > 0 && (
          <div id="section-bakery">
            <ProductSection
              titleAr="مخبوزات وخبز"
              titleEn="Bakery & Bread"
              products={bakeryProducts}
              lang={lang}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              cartItems={cartQuantitiesMap}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenQuickView={handleOpenProductDetail}
            />
          </div>
        )}

        {/* 9. "Pantry & Staples" (مؤونة وأساسيات) Section */}
        {(!selectedCategory || selectedCategory === 'pantry') && pantryProducts.length > 0 && (
          <div id="section-pantry">
            <ProductSection
              titleAr="مؤونة وأساسيات"
              titleEn="Pantry & Staples"
              products={pantryProducts}
              lang={lang}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              cartItems={cartQuantitiesMap}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenQuickView={handleOpenProductDetail}
            />
          </div>
        )}

        {/* Bottom Search & Definition Boxes (as requested) */}
        <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-3xl my-6 px-4 space-y-3 font-['Cairo']">
          
          {/* Box 1: Store Info Definition Box */}
          <div className="relative flex flex-col bg-[#161820] border border-[#252834] rounded-2xl p-4 shadow-lg space-y-3">
            {/* Store Name & Subtitle Header */}
            <div className="flex items-center justify-between border-b border-[#222533] pb-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleOpenAdminTrigger}
                  className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-500 flex items-center justify-center shrink-0 shadow-md hover:scale-105 active:scale-95 transition-transform group cursor-pointer"
                  title="تعديل الماركت والسلع (تسجيل دخول التاجر)"
                >
                  <span className="text-white text-base font-black">S</span>
                </button>
                <div className="flex flex-col">
                  <span className="text-sm font-extrabold text-white">
                    {storeConfig.nameAr} — {storeConfig.nameEn}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {lang === 'ar' ? storeConfig.subtitleAr : storeConfig.subtitleEn}
                  </span>
                </div>
              </div>

              <div className="p-2 rounded-xl bg-[#222532] text-gray-300">
                <Search className="w-4 h-4 text-gray-300" />
              </div>
            </div>

            {/* Address & Phone Number Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2 bg-[#0E1016] p-2.5 rounded-xl border border-gray-800 text-gray-300">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <span className="font-bold text-white">العنوان:</span>
                <span className="text-gray-300">{storeConfig.addressAr}</span>
              </div>

              <div className="flex items-center gap-2 bg-[#0E1016] p-2.5 rounded-xl border border-gray-800 text-gray-300">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-bold text-white">هاتف الماركت:</span>
                <a href={`tel:${storeConfig.marketPhone}`} className="text-emerald-400 font-extrabold hover:underline dir-ltr">
                  {storeConfig.marketPhone}
                </a>
              </div>
            </div>

            {/* Social Media Links (Facebook, Instagram, WhatsApp) */}
            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 border-t border-[#222533]">
              <span className="text-xs font-bold text-gray-400 shrink-0">
                {lang === 'ar' ? 'روابط التواصل الاجتماعي:' : 'Social Links:'}
              </span>
              
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${storeConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30 transition-all shrink-0 min-w-[90px]"
                  title="WhatsApp"
                >
                  <span className="text-sm">💬</span>
                  <span>واتساب</span>
                </a>

                {/* Facebook */}
                <a
                  href={storeConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-xs font-bold border border-blue-500/30 transition-all shrink-0 min-w-[90px]"
                  title="Facebook"
                >
                  <span className="text-sm">🌐</span>
                  <span>فيسبوك</span>
                </a>

                {/* Instagram */}
                <a
                  href={storeConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 text-xs font-bold border border-pink-500/30 transition-all shrink-0 min-w-[90px]"
                  title="Instagram"
                >
                  <span className="text-sm">📷</span>
                  <span>انستغرام</span>
                </a>
              </div>
            </div>
          </div>

          {/* Box 2: Developer & Programmer Credit Box as requested */}
          <div className="relative flex flex-col bg-gradient-to-r from-[#141622] via-[#1A1C2A] to-[#141622] border border-[#2A2D3E] rounded-2xl p-5 shadow-xl text-white space-y-4">
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-red-500 p-0.5 shrink-0 shadow-lg shadow-orange-500/20">
                <div className="w-full h-full bg-[#10121A] rounded-[14px] flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-orange-400" />
                </div>
              </div>

              <div className="flex flex-col">
                <div className="text-xs text-gray-300 font-bold">
                  مطور ومبرمج من قبل
                </div>
                {/* Large prominent Eng. AHMAD SKEIR */}
                <div className="text-lg sm:text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 tracking-wider font-sans my-0.5">
                  Eng. AHMAD SKEIR
                </div>
                <div className="text-[11px] sm:text-xs text-gray-300 font-bold">
                  تصميم وتطوير مواقع الويب والتطبيقات الالكترونية
                </div>
              </div>
            </div>

            {/* WhatsApp & Facebook Contact Section */}
            <div className="pt-3 border-t border-gray-800/80 space-y-2.5">
              {/* WhatsApp Buttons */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <a
                  href="https://wa.me/963940758127"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-600 hover:text-white text-emerald-400 text-xs sm:text-sm font-black border border-emerald-500/30 transition-all dir-ltr shadow-md group"
                  title="تواصل عبر واتساب"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:text-white transition-colors" />
                  <span>00963940758127</span>
                </a>

                <a
                  href="https://wa.me/963992158942"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-600 hover:text-white text-emerald-400 text-xs sm:text-sm font-black border border-emerald-500/30 transition-all dir-ltr shadow-md group"
                  title="تواصل عبر واتساب"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:text-white transition-colors" />
                  <span>00963992158942</span>
                </a>
              </div>

              {/* Facebook Button */}
              <a
                href="https://www.facebook.com/ahmad.abdullah.skeir.2025"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600/15 hover:bg-blue-600 hover:text-white text-blue-400 text-xs sm:text-sm font-bold border border-blue-500/30 transition-all dir-ltr shadow-md group"
                title="صفحة الفيسبوك"
              >
                <Facebook className="w-4 h-4 text-blue-400 group-hover:text-white transition-colors shrink-0" />
                <span className="font-mono text-xs sm:text-sm tracking-tight">ahmad.abdullah.skeir.2025</span>
              </a>
            </div>

          </div>

        </div>

      </main>

      {/* Floating Sticky Bottom Cart Pill (Smart Floating Cart) */}
      {totalCartCount > 0 && (
        <div className="fixed bottom-4 sm:bottom-6 left-4 right-4 z-40 max-w-md mx-auto pointer-events-none">
          <div className="pointer-events-auto bg-[#12141F]/95 backdrop-blur-xl border border-red-500/40 rounded-3xl p-3 sm:p-3.5 shadow-2xl shadow-red-950/80 flex items-center justify-between gap-3 font-['Cairo'] transition-all animate-slideUp">
            
            {/* Left Info: Cart Icon + Badge + Total Price */}
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-500 flex items-center justify-center text-white font-black shadow-md shadow-red-600/30">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-black font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#12141F] shadow">
                  {totalCartCount}
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold">
                  {lang === 'ar' ? 'مجموع السلة الحالي' : 'Cart Total'}
                </span>
                <span className="text-sm font-black text-white dir-ltr">
                  {new Intl.NumberFormat(lang === 'ar' ? 'ar-SY' : 'en-US').format(
                    cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
                  )}{' '}
                  <span className="text-xs text-amber-400 font-extrabold">{lang === 'ar' ? 'ل.س' : 'L.S'}</span>
                </span>
              </div>
            </div>

            {/* Right Action: Open Drawer Button */}
            <button
              onClick={handleOpenCart}
              className="px-4 sm:px-5 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-lg shadow-red-600/40 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <span>{lang === 'ar' ? 'عرض السلة' : 'View Cart'}</span>
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}

      {/* Footer Branding */}
      <footer className="mt-12 py-8 bg-[#07080B] border-t border-[#151720] text-center font-['Cairo']">
        <div className="max-w-md mx-auto px-4 space-y-2">
          <div className="flex items-center justify-center gap-2">
            <div className="w-7 h-7 rounded-full bg-red-600 text-white font-extrabold text-xs flex items-center justify-center">
              S
            </div>
            <span className="text-white font-extrabold text-base tracking-wider">
              MARKET <span className="text-red-500">ALSULTAN</span>
            </span>
          </div>
          <p className="text-xs text-gray-500">
            توصيل إليك • {storeConfig.nameAr} © {new Date().getFullYear()} — جميع الحقوق محفوظة
          </p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={handleCloseCart}
        cartItems={cartItems}
        lang={lang}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onOpenCheckout={handleOpenCheckout}
        selectedCity={activeCity}
        onSelectCity={setActiveCity}
        storeConfig={storeConfig}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={handleCloseProductDetail}
        lang={lang}
        isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
        onToggleFavorite={handleToggleFavorite}
        cartQuantity={selectedProduct ? cartQuantitiesMap[selectedProduct.id] || 0 : 0}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckout}
        cartItems={cartItems}
        lang={lang}
        discountAmount={appliedDiscountAmount}
        onSuccess={() => {
          handleClearCart();
          handleCloseCheckout();
        }}
        selectedCity={activeCity}
        storeConfig={storeConfig}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={handleCloseProfile}
        lang={lang}
        favoritesCount={favorites.length}
        activeCity={activeCity}
        onSelectCity={setActiveCity}
      />

      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={handleCloseFavorites}
        favorites={favoriteProducts}
        lang={lang}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      {/* Merchant Admin Modals */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={handleCloseAdminLogin}
        onLoginSuccess={handleAdminLoginSuccess}
        lang={lang}
        storeConfig={storeConfig}
      />

      <AdminControlPanel
        isOpen={isAdminPanelOpen}
        onClose={handleCloseAdminPanel}
        lang={lang}
        storeConfig={storeConfig}
        onSaveStoreConfig={handleSaveStoreConfig}
        products={products}
        onSaveProduct={handleSaveProduct}
        onDeleteProduct={handleDeleteProduct}
        onResetProducts={handleResetProducts}
        categories={categories}
        onSaveCategory={handleSaveCategory}
        onDeleteCategory={handleDeleteCategory}
      />

      {/* App Download Modal */}
      <DownloadAppModal
        isOpen={isDownloadAppOpen}
        onClose={handleCloseDownloadApp}
        lang={lang}
        appDownloadUrl={storeConfig.appDownloadUrl}
      />

    </div>
  );
}
