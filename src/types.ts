export type Language = 'ar' | 'en';

export interface Category {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  icon: string; // lucide icon name
  bgColor: string; // hex or tailwind class
  textColor?: string;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  category: string;
  price: number; // in Syrian Pounds (L.S / ل.س)
  originalPrice?: number; // for offers
  unitAr: string; // e.g. "لكل kg", "لكل bunch", "لكل طبق"
  unitEn: string; // e.g. "per kg", "per bunch", "per tray"
  image: string;
  isOffer?: boolean;
  offerBadgeAr?: string;
  offerBadgeEn?: string;
  rating?: number;
  descriptionAr?: string;
  descriptionEn?: string;
  stock?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface HeroBannerSlide {
  id: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  buttonTextEn: string;
  buttonTextAr: string;
  image: string;
  badgeEn?: string;
  badgeAr?: string;
}

export interface StoreConfig {
  nameAr: string;
  nameEn: string;
  subtitleAr: string;
  subtitleEn: string;
  addressAr: string;
  addressEn: string;
  marketPhone: string;
  secondaryPhone: string;
  whatsappNumber: string;
  facebookUrl: string;
  instagramUrl: string;
  appDownloadUrl?: string;
  freeDeliveryThreshold: number;
  deliveryFee: number;
  isOpen?: boolean;
  autoScheduleEnabled?: boolean;
  openTime?: string;
  closeTime?: string;
  promoCode?: string;
  promoDiscountPercent?: number;
  adminUsername?: string;
  adminPassword?: string;
}

export function isStoreCurrentlyOpen(config: StoreConfig): boolean {
  if (config?.autoScheduleEnabled) {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const [openH, openM] = (config.openTime || '08:00').split(':').map(Number);
    const [closeH, closeM] = (config.closeTime || '23:00').split(':').map(Number);

    const openMinutes = (openH || 0) * 60 + (openM || 0);
    const closeMinutes = (closeH || 0) * 60 + (closeM || 0);

    if (openMinutes === closeMinutes) {
      return true;
    }

    if (openMinutes < closeMinutes) {
      return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
    } else {
      return currentMinutes >= openMinutes || currentMinutes < closeMinutes;
    }
  }

  return config?.isOpen !== false;
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: 'cod' | 'syriatel_cash' | 'sham_cash';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  createdAt: string;
}
