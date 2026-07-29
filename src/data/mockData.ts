import { Category, Product, HeroBannerSlide } from '../types';

import heroBannerImg from '../assets/images/hero_banner_green_1784851113107.jpg';
import orangeImg from '../assets/images/orange_fruit_1784851123657.jpg';
import tomatoImg from '../assets/images/fresh_tomato_1784851134656.jpg';
import bananaImg from '../assets/images/fresh_banana_1784851146594.jpg';
import eggImg from '../assets/images/fresh_egg_1784851161554.jpg';
import milkImg from '../assets/images/fresh_milk_1784851171884.jpg';
import mateImg from '../assets/images/mate_tea_1784865215075.jpg';

export const HERO_BANNERS: HeroBannerSlide[] = [
  {
    id: 'b1',
    titleEn: 'Weekend Fresh Deals',
    titleAr: 'عروض نهاية الأسبوع الطازجة',
    subtitleEn: 'Up to 30% off fruits & vegetables',
    subtitleAr: 'خصم يصل إلى 30% على الفواكه والخضار',
    buttonTextEn: 'Shop Fresh',
    buttonTextAr: 'تسوق الآن',
    image: heroBannerImg,
  },
  {
    id: 'b2',
    titleEn: 'Syrian Farm Fresh Dairy',
    titleAr: 'منتجات ألبان بلدية طازجة',
    subtitleEn: 'Pure local milk, labneh & artisanal cheeses',
    subtitleAr: 'حليب نقي، لبنة بلدية وأجبان طازجة يومياً',
    buttonTextEn: 'Discover Dairy',
    buttonTextAr: 'استكشف الألبان',
    image: heroBannerImg,
  },
  {
    id: 'b3',
    titleEn: 'Bakery & Warm Bread',
    titleAr: 'مخبوزات وخبز سياحي طازج',
    subtitleEn: 'Baked fresh every morning for your table',
    subtitleAr: 'مخبوزات طازجة كل صباح لمدتك',
    buttonTextEn: 'Order Bakery',
    buttonTextAr: 'اطلب الخبز',
    image: heroBannerImg,
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'pantry',
    titleAr: 'مؤونة وأساسيات',
    titleEn: 'Pantry & Staples',
    subtitleAr: 'أرز، معكرونة، زيوت وبقوليات',
    subtitleEn: 'Rice, pasta, oils & legumes',
    icon: 'Wheat',
    bgColor: '#F59E0B', // Amber Orange
  },
  {
    id: 'bakery',
    titleAr: 'مخبوزات وخبز',
    titleEn: 'Bakery & Bread',
    subtitleAr: 'خبز سياحي، صمون وكرواسون',
    subtitleEn: 'Fresh bread & pastries',
    icon: 'Croissant',
    bgColor: '#F97316', // Orange
  },
  {
    id: 'dairy',
    titleAr: 'الألبان والبيض',
    titleEn: 'Dairy & Eggs',
    subtitleAr: 'حليب، بيض، لبنة وأجبان',
    subtitleEn: 'Milk, eggs & local cheese',
    icon: 'Milk',
    bgColor: '#EAB308', // Yellow
  },
  {
    id: 'produce',
    titleAr: 'الخضار والفواكه الطازجة',
    titleEn: 'Fresh Vegetables & Fruits',
    subtitleAr: 'خضار وفواكه طازجة يومياً',
    subtitleEn: 'Daily fresh produce',
    icon: 'Apple',
    bgColor: '#10B981', // Emerald Teal
  },
];

export const PRODUCTS: Product[] = [
  // Today's Deals (عروض اليوم)
  {
    id: 'p0',
    nameAr: 'متة الخارطة الخضراء',
    nameEn: 'Yerba Mate Kharta',
    category: 'pantry',
    price: 16500,
    originalPrice: 19000,
    unitAr: 'لكل علبة 250g',
    unitEn: 'per 250g pack',
    image: mateImg,
    isOffer: true,
    offerBadgeAr: 'OFFER',
    offerBadgeEn: 'OFFER',
    rating: 5.0,
    descriptionAr: 'متة الخارطة الخضراء الأرجنتينية الأصلية الممتازة، النكهة الأكثر طلباً في سوريا وبانياس.',
    descriptionEn: 'Authentic green Kharta Yerba Mate tea, top favorite beverage in Syria.',
    stock: 250
  },
  {
    id: 'p1',
    nameAr: 'برتقال أبو صرة',
    nameEn: 'Navel Oranges',
    category: 'produce',
    price: 10000,
    originalPrice: 14000,
    unitAr: 'لكل kg',
    unitEn: 'per kg',
    image: orangeImg,
    isOffer: true,
    offerBadgeAr: 'OFFER',
    offerBadgeEn: 'OFFER',
    rating: 4.9,
    descriptionAr: 'برتقال أبو صرة شامية طازج، عالي الجودة وغني بفيتامين C.',
    descriptionEn: 'Fresh juicy Syrian navel oranges, rich in Vitamin C and sweet flavor.',
    stock: 150
  },
  {
    id: 'p2',
    nameAr: 'طماطم طازجة',
    nameEn: 'Fresh Tomatoes',
    category: 'produce',
    price: 9000,
    originalPrice: 12000,
    unitAr: 'لكل kg',
    unitEn: 'per kg',
    image: tomatoImg,
    isOffer: true,
    offerBadgeAr: 'OFFER',
    offerBadgeEn: 'OFFER',
    rating: 4.9,
    descriptionAr: 'طماطم حمراء طازجة مقطوفة حديثاً من المزارع المحلية.',
    descriptionEn: 'Farm fresh ripe red tomatoes, perfect for salads and cooking.',
    stock: 200
  },

  // Fresh Vegetables & Fruits (الخضار والفواكه الطازجة)
  {
    id: 'p3',
    nameAr: 'موز',
    nameEn: 'Bananas',
    category: 'produce',
    price: 11000,
    unitAr: 'لكل bunch',
    unitEn: 'per bunch',
    image: bananaImg,
    rating: 4.7,
    descriptionAr: 'موز أصفر طازج وحلو المذاق، غني بالبوتاسيوم والطاقة.',
    descriptionEn: 'Sweet yellow ripe bananas, rich in potassium and healthy energy.',
    stock: 120
  },
  {
    id: 'p4',
    nameAr: 'طماطم طازجة',
    nameEn: 'Fresh Tomatoes',
    category: 'produce',
    price: 9000,
    originalPrice: 12000,
    unitAr: 'لكل kg',
    unitEn: 'per kg',
    image: tomatoImg,
    isOffer: true,
    offerBadgeAr: 'OFFER',
    offerBadgeEn: 'OFFER',
    rating: 4.9,
    descriptionAr: 'طماطم حمراء طازجة ممتازة للسلطة والطبخ.',
    descriptionEn: 'Fresh local tomatoes, bright red and full of natural flavor.',
    stock: 180
  },

  // Dairy & Eggs (الألبان والبيض)
  {
    id: 'p5',
    nameAr: 'بيض طازج',
    nameEn: 'Fresh Eggs',
    category: 'dairy',
    price: 28000,
    originalPrice: 32000,
    unitAr: 'لكل طبق',
    unitEn: 'per tray',
    image: eggImg,
    isOffer: true,
    offerBadgeAr: 'OFFER',
    offerBadgeEn: 'OFFER',
    rating: 4.9,
    descriptionAr: 'طبق بيض بلدي طازج 30 بيضة من مزارع صحية.',
    descriptionEn: 'Farm fresh eggs (30 pieces tray), rich in protein.',
    stock: 90
  },
  {
    id: 'p6',
    nameAr: 'حليب طازج',
    nameEn: 'Fresh Milk',
    category: 'dairy',
    price: 8500,
    unitAr: 'لكل L',
    unitEn: 'per L',
    image: milkImg,
    rating: 4.8,
    descriptionAr: 'حليب بقر طازج مبستر، غني بالكالسيوم والنكهة الغنية.',
    descriptionEn: 'Pure fresh pasteurized cow milk, rich in calcium and natural taste.',
    stock: 100
  },

  // Extra items for completeness & rich experience
  {
    id: 'p7',
    nameAr: 'لبنة بلدية',
    nameEn: 'Local Labneh',
    category: 'dairy',
    price: 18000,
    unitAr: 'لكل 500g',
    unitEn: 'per 500g',
    image: milkImg,
    rating: 4.9,
    descriptionAr: 'لبنة غنم سورية بلدية مصفاة ومتبلة بزيت الزيتون.',
    descriptionEn: 'Traditional strained Syrian labneh made with pure local milk.',
    stock: 60
  },
  {
    id: 'p8',
    nameAr: 'خبز سياحي طازج',
    nameEn: 'Syrian Flatbread',
    category: 'bakery',
    price: 3500,
    unitAr: 'لكل ربطة',
    unitEn: 'per pack',
    image: bananaImg, // clear clean preview fallback
    rating: 5.0,
    descriptionAr: 'ربطة خبز سياحي أبيض طازج 8 أرغفة مخبوزة يومياً.',
    descriptionEn: 'Pack of 8 fresh Syrian white pita flatbreads baked daily.',
    stock: 300
  },
  {
    id: 'p9',
    nameAr: 'أرز قصير الحبة',
    nameEn: 'Short Grain Rice',
    category: 'pantry',
    price: 18000,
    unitAr: 'لكل kg',
    unitEn: 'per kg',
    image: orangeImg,
    rating: 4.8,
    descriptionAr: 'أرز مصري ممتاز قصير الحبة للمحاشي والطبخ الشامي.',
    descriptionEn: 'Premium short grain rice, ideal for traditional dishes.',
    stock: 250
  }
];

export const SYRIAN_CITIES = [
  { id: 'damascus', nameAr: 'دمشق', nameEn: 'Damascus' },
  { id: 'aleppo', nameAr: 'حلب', nameEn: 'Aleppo' },
  { id: 'homs', nameAr: 'حمص', nameEn: 'Homs' },
  { id: 'latakia', nameAr: 'اللاذقية', nameEn: 'Latakia' },
  { id: 'tartous', nameAr: 'طرطوس', nameEn: 'Tartous' },
  { id: 'hama', nameAr: 'حماة', nameEn: 'Hama' },
  { id: 'sweida', nameAr: 'السويداء', nameEn: 'Sweida' },
  { id: 'daraa', nameAr: 'درعا', nameEn: 'Daraa' },
];
