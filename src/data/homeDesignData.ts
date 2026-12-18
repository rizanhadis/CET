export interface PromoSlide {
  id: string;
  variant: 'voucher-100rb' | 'flash-sale' | 'astro-cafe' | 'payday';
  topBadge: string;
  leftHighlight: string;
  rightTitle: string;
  rightBig: string;
  href: string;
}

export interface SpecialCardItem {
  id: string;
  title: string;
  href: string;
  imageUrl: string;
  bgGradient: string;
  fallbackEmoji: string;
}

export interface CategoryTileItem {
  id: string;
  title: string;
  href: string;
  imageUrl: string;
  bgGradient: string;
  fallbackEmoji: string;
  isFeaturedBlue?: boolean;
}

export const PROMO_SLIDES: PromoSlide[] = [
  {
    id: 'voucher-100rb',
    variant: 'voucher-100rb',
    topBadge: 'RAIH VOUCHER\nDISKON s.d.',
    leftHighlight: '100RB',
    rightTitle: 'GRATIS\nONGKIR',
    rightBig: '5x',
    href: '/rewards',
  },
  {
    id: 'flash-sale',
    variant: 'flash-sale',
    topBadge: 'FLASH SALE\nSEGAR HARI INI',
    leftHighlight: '50%',
    rightTitle: 'TIBA\nDALAM',
    rightBig: '15m',
    href: '/search?category=sayur',
  },
  {
    id: 'astro-cafe',
    variant: 'astro-cafe',
    topBadge: 'ASTRO CAFE\nSIAP SAJI',
    leftHighlight: '19RB',
    rightTitle: 'KOPI &\nSNACK',
    rightBig: '24j',
    href: '/search?category=siap-saji',
  },
  {
    id: 'payday',
    variant: 'payday',
    topBadge: 'PAKET HEMAT\nAKHIR TAHUN',
    leftHighlight: '75RB',
    rightTitle: 'EKSTRA\nPOIN',
    rightBig: '2x',
    href: '/search?q=hemat',
  },
];

export const SPECIAL_CARDS: SpecialCardItem[] = [
  {
    id: 'buah-favorit',
    title: 'Buah Favorit,\nStok Berlimpah',
    href: '/search?category=buah',
    imageUrl:
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #FBF6EE 0%, #EFE2CE 100%)',
    fallbackEmoji: '🍎',
  },
  {
    id: 'kombo-hemat',
    title: 'Kombo Hemat',
    href: '/search?q=hemat',
    imageUrl:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #FFF7E6 0%, #F5DFB8 100%)',
    fallbackEmoji: '📦',
  },
  {
    id: 'travel-must-haves',
    title: 'Your Travel\nMust-Haves',
    href: '/search?category=kesehatan',
    imageUrl:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #E8F4FF 0%, #CBE3FA 100%)',
    fallbackEmoji: '🧳',
  },
  {
    id: 'treat-akhir-tahun',
    title: 'Treat Spesial\nAkhir Tahun',
    href: '/search?category=camilan',
    imageUrl:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #EDF6FF 0%, #D5E8FA 100%)',
    fallbackEmoji: '🐾',
  },
  {
    id: 'party-tahun-baru',
    title: 'Stok Buat Party\nTahun Baru',
    href: '/search?category=daging',
    imageUrl:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F5EFEA 0%, #E7D8CC 100%)',
    fallbackEmoji: '🥩',
  },
  {
    id: 'year-end-snack',
    title: 'Your Year-End\nSnack Fix',
    href: '/search?category=camilan',
    imageUrl:
      'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #EEF6FF 0%, #D8E9FC 100%)',
    fallbackEmoji: '🍿',
  },
  {
    id: 'homemade-fancy',
    title: 'Homemade, But\nMake It Fancy',
    href: '/search?category=bahan-masak',
    imageUrl:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F7F1E8 0%, #E8DDD0 100%)',
    fallbackEmoji: '🥗',
  },
  {
    id: 'clean-skin',
    title: 'Clean Skin,\nFresh Start',
    href: '/search?category=kesehatan',
    imageUrl:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #FDF0F3 0%, #F5DAE1 100%)',
    fallbackEmoji: '🧴',
  },
];

export const CATEGORY_TILES: CategoryTileItem[] = [
  {
    id: 'produk-terbaru',
    title: 'Produk Terbaru',
    href: '/search?q=terbaru',
    imageUrl:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #47BEF7 0%, #8CE0FF 100%)',
    fallbackEmoji: '✨',
    isFeaturedBlue: true,
  },
  {
    id: 'astro-cafe',
    title: 'Astro Cafe',
    href: '/search?category=siap-saji',
    imageUrl:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #D3EEFC 0%, #EAF6FD 100%)',
    fallbackEmoji: '☕',
  },
  {
    id: 'astro-goods',
    title: 'Astro Goods',
    href: '/search?category=camilan',
    imageUrl:
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #D3EEFC 0%, #EAF6FD 100%)',
    fallbackEmoji: '🍪',
  },
  {
    id: 'astro-basics',
    title: 'Astro Basics',
    href: '/search?category=kesehatan',
    imageUrl:
      'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #D3EEFC 0%, #EAF6FD 100%)',
    fallbackEmoji: '🧻',
  },
  {
    id: 'astro-bakery',
    title: 'Astro Bakery',
    href: '/search?category=siap-saji',
    imageUrl:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #D3EEFC 0%, #EAF6FD 100%)',
    fallbackEmoji: '🥐',
  },
  {
    id: 'buah-segar',
    title: 'Buah Segar',
    href: '/search?category=buah',
    imageUrl:
      'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F2E2D0 0%, #FAF2EA 100%)',
    fallbackEmoji: '🥭',
  },
  {
    id: 'ayam-unggas',
    title: 'Ayam & Unggas',
    href: '/search?category=daging',
    imageUrl:
      'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F2E2D0 0%, #FAF2EA 100%)',
    fallbackEmoji: '🍗',
  },
  {
    id: 'sayur-segar',
    title: 'Sayur Segar',
    href: '/search?category=sayur',
    imageUrl:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F2E2D0 0%, #FAF2EA 100%)',
    fallbackEmoji: '🥦',
  },
  {
    id: 'daging-beku',
    title: 'Daging Beku',
    href: '/search?category=daging',
    imageUrl:
      'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F2E2D0 0%, #FAF2EA 100%)',
    fallbackEmoji: '🥩',
  },
  {
    id: 'telur-tahu-tempe',
    title: 'Telur, Tahu &\nTempe',
    href: '/search?category=fresh',
    imageUrl:
      'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F2E2D0 0%, #FAF2EA 100%)',
    fallbackEmoji: '🥚',
  },
  {
    id: 'susu-olahan',
    title: 'Susu & Olahan\nSusu',
    href: '/search?category=telur',
    imageUrl:
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F2E2D0 0%, #FAF2EA 100%)',
    fallbackEmoji: '🥛',
  },
  {
    id: 'seafood',
    title: 'Seafood',
    href: '/search?category=daging',
    imageUrl:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80',
    bgGradient: 'linear-gradient(180deg, #F2E2D0 0%, #FAF2EA 100%)',
    fallbackEmoji: '🐟',
  },
];
