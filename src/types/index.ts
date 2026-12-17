export type CategoryId =
  | 'fresh'
  | 'sayur'
  | 'buah'
  | 'daging'
  | 'telur'
  | 'bahan-masak'
  | 'siap-saji'
  | 'camilan'
  | 'kesehatan'
  | 'rumah-tangga';

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  unit: string;
  description: string;
  inStock: boolean;
  stockCount: number;
  darkStore: string;
  rating: number;
  reviewCount: number;
  semanticTags: string[];
  complementaryIds: string[];
  substituteIds: string[];
  isSponsored?: boolean;
  freshnessNote?: string;
  badgeText?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type OrderStatus =
  | 'Diproses Gudang'
  | 'Kurir Menjemput'
  | 'Dalam Perjalanan'
  | 'Tiba di Lokasi'
  | 'Selesai'
  | 'Dibatalkan';

export type PaymentMethod = 'QRIS' | 'GoPay' | 'OVO' | 'Virtual Account BCA';

export interface Order {
  id: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    price: number;
    quantity: number;
    unit: string;
  }>;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  pointsUsed: number;
  total: number;
  address: string;
  areaName: string;
  darkStore: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  baseEtaMinutes: number;
  delayMode: 'normal' | 'delayed';
  compensationVoucherGranted?: boolean;
  reviewedProductIds: string[];
}

export type RefundDestination =
  | 'Rekening Bank (BCA / Mandiri)'
  | 'Dompet Digital / QRIS'
  | 'Saldo Astro';

export type RefundStatus = 'Diajukan' | 'Diverifikasi AI' | 'Disetujui CS' | 'Dana Dikirim';

export interface RefundTicket {
  id: string;
  orderId: string;
  itemName: string;
  reason: string;
  amount: number;
  destination: RefundDestination;
  accountDetail: string;
  hasPhotoProof: boolean;
  status: RefundStatus;
  createdAt: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  rewardPoints: number;
  rewardXp: number;
  progress: number;
  target: number;
  claimed: boolean;
  aiTag: string;
  actionHref: string;
  actionLabel: string;
}

export interface Voucher {
  id: string;
  code: string;
  title: string;
  discountAmount: number;
  minSpend: number;
  categoryRule: string;
  expiryDate: string;
  pointCost: number;
  unlocked: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  icon: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface User {
  isLoggedIn: boolean;
  name: string;
  email: string;
  phone: string;
  role: 'Guest' | 'Member';
  points: number;
  xp: number;
  level: string;
  pointsExpiry: string;
}

export interface ServiceArea {
  id: string;
  name: string;
  city: string;
  covered: boolean;
  darkStore: string;
  baseEtaMinutes: number;
  sampleAddress: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'cs';
  text: string;
  timestamp: string;
  hasPhoto?: boolean;
  refundProposal?: {
    orderId: string;
    itemName: string;
    suggestedAmount: number;
    reason: string;
  };
  escalatedToHuman?: boolean;
}
