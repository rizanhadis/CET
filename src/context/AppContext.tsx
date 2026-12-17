'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  Badge,
  CartItem,
  Mission,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  RefundDestination,
  RefundStatus,
  RefundTicket,
  Review,
  ServiceArea,
  User,
  Voucher,
} from '@/types';
import { INITIAL_PRODUCTS } from '@/data/catalog';
import {
  DEMO_USER_DINDA,
  GUEST_USER,
  INITIAL_BADGES,
  INITIAL_MISSIONS,
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
  INITIAL_VOUCHERS,
  SERVICE_AREAS,
} from '@/data/mockData';
import { loadFromStorage, saveToStorage } from '@/lib/firebase';

interface AppContextValue {
  hydrated: boolean;
  user: User;
  selectedArea: ServiceArea;
  addressDetail: string;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  refundTickets: RefundTicket[];
  missions: Mission[];
  vouchers: Voucher[];
  badges: Badge[];
  reviews: Review[];
  activeVoucherId: string | null;
  usePoints: boolean;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  setSelectedAreaById: (areaId: string) => void;
  setAddressDetail: (addr: string) => void;
  loginAsDinda: () => void;
  registerMember: (name: string, email: string, phone: string) => void;
  logout: () => void;
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  swapCartItem: (oldProductId: string, newProductId: string) => void;
  clearCart: () => void;
  setActiveVoucherId: (id: string | null) => void;
  setUsePoints: (val: boolean) => void;
  placeOrder: (paymentMethod: PaymentMethod) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  toggleOrderDelayMode: (orderId: string, mode: 'normal' | 'delayed') => void;
  grantDelayCompensation: (orderId: string) => void;
  cancelDelayedOrder: (orderId: string) => void;
  submitRefund: (payload: {
    orderId: string;
    itemName: string;
    reason: string;
    amount: number;
    destination: RefundDestination;
    accountDetail: string;
    hasPhotoProof: boolean;
  }) => RefundTicket;
  updateRefundStatus: (ticketId: string, status: RefundStatus) => void;
  submitReview: (orderId: string, productId: string, rating: number, comment: string) => void;
  claimMission: (missionId: string) => void;
  redeemVoucher: (voucherId: string) => boolean;
  toggleProductStock: (productId: string) => void;
  markSearchMissionDone: () => void;
  simulateOutOfStockInCart: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<User>(GUEST_USER);
  const [selectedArea, setSelectedArea] = useState<ServiceArea>(SERVICE_AREAS[0]);
  const [addressDetail, setAddressDetail] = useState<string>(SERVICE_AREAS[0].sampleAddress);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [refundTickets, setRefundTickets] = useState<RefundTicket[]>([]);
  const [missions, setMissions] = useState<Mission[]>(INITIAL_MISSIONS);
  const [vouchers, setVouchers] = useState<Voucher[]>(INITIAL_VOUCHERS);
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [activeVoucherId, setActiveVoucherId] = useState<string | null>('v-ongkir');
  const [usePoints, setUsePoints] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);

  useEffect(() => {
    setUser(loadFromStorage('user', GUEST_USER));
    const savedAreaId = loadFromStorage<string>('areaId', SERVICE_AREAS[0].id);
    const foundArea = SERVICE_AREAS.find((a) => a.id === savedAreaId) || SERVICE_AREAS[0];
    setSelectedArea(foundArea);
    setAddressDetail(loadFromStorage('addressDetail', foundArea.sampleAddress));
    setProducts(loadFromStorage('products', INITIAL_PRODUCTS));
    setCart(loadFromStorage('cart', []));
    setOrders(loadFromStorage('orders', INITIAL_ORDERS));
    setRefundTickets(loadFromStorage('refundTickets', []));
    setMissions(loadFromStorage('missions', INITIAL_MISSIONS));
    setVouchers(loadFromStorage('vouchers', INITIAL_VOUCHERS));
    setBadges(loadFromStorage('badges', INITIAL_BADGES));
    setReviews(loadFromStorage('reviews', INITIAL_REVIEWS));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('user', user);
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('areaId', selectedArea.id);
    saveToStorage('addressDetail', addressDetail);
  }, [selectedArea, addressDetail, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('products', products);
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('cart', cart);
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('orders', orders);
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('refundTickets', refundTickets);
  }, [refundTickets, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('missions', missions);
  }, [missions, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('vouchers', vouchers);
  }, [vouchers, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('badges', badges);
  }, [badges, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage('reviews', reviews);
  }, [reviews, hydrated]);

  const setSelectedAreaById = (areaId: string) => {
    const found = SERVICE_AREAS.find((a) => a.id === areaId);
    if (found) {
      setSelectedArea(found);
      setAddressDetail(found.sampleAddress);
    }
  };

  const loginAsDinda = () => {
    setUser(DEMO_USER_DINDA);
    setAuthModalOpen(false);
  };

  const registerMember = (name: string, email: string, phone: string) => {
    setUser({
      isLoggedIn: true,
      name: name || 'Pelanggan Astro',
      email: email || 'member@astro.id',
      phone: phone || '0812-0000-0000',
      role: 'Member',
      points: 15000,
      xp: 250,
      level: 'Astro Newcomer (Level 1)',
      pointsExpiry: '31 Des 2026',
    });
    setAuthModalOpen(false);
  };

  const logout = () => {
    setUser(GUEST_USER);
    setUsePoints(false);
  };

  const addToCart = (productId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const swapCartItem = (oldProductId: string, newProductId: string) => {
    setCart((prev) => {
      const oldItem = prev.find((i) => i.productId === oldProductId);
      const qty = oldItem ? oldItem.quantity : 1;
      const filtered = prev.filter((i) => i.productId !== oldProductId);
      const existingNew = filtered.find((i) => i.productId === newProductId);
      if (existingNew) {
        return filtered.map((i) =>
          i.productId === newProductId ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...filtered, { productId: newProductId, quantity: qty }];
    });
  };

  const clearCart = () => setCart([]);

  const placeOrder = (paymentMethod: PaymentMethod): Order | null => {
    if (cart.length === 0) return null;

    const orderItems = cart
      .map((c) => {
        const prod = products.find((p) => p.id === c.productId);
        if (!prod || !prod.inStock) return null;
        return {
          productId: prod.id,
          name: prod.name,
          price: prod.price,
          quantity: c.quantity,
          unit: prod.unit,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    if (orderItems.length === 0) return null;

    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const rawDeliveryFee = subtotal >= 30000 ? 0 : 12000;
    const voucher = vouchers.find((v) => v.id === activeVoucherId && v.unlocked);
    const voucherDiscount =
      voucher && subtotal >= voucher.minSpend
        ? voucher.id === 'v-ongkir'
          ? rawDeliveryFee
          : voucher.discountAmount
        : 0;
    const deliveryFee = voucher?.id === 'v-ongkir' && subtotal >= 30000 ? 0 : rawDeliveryFee;

    const maxPointsApplicable = Math.max(0, subtotal - voucherDiscount);
    const pointsApplied = usePoints && user.isLoggedIn ? Math.min(user.points, maxPointsApplicable) : 0;
    const total = Math.max(0, subtotal + deliveryFee - voucherDiscount - pointsApplied);

    const newOrder: Order = {
      id: `ORD-AST-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: 'Baru saja',
      items: orderItems,
      subtotal,
      deliveryFee,
      discount: voucherDiscount,
      pointsUsed: pointsApplied,
      total,
      address: addressDetail,
      areaName: selectedArea.name,
      darkStore: selectedArea.darkStore,
      paymentMethod,
      status: 'Diproses Gudang',
      baseEtaMinutes: selectedArea.baseEtaMinutes || 14,
      delayMode: 'normal',
      reviewedProductIds: [],
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Decrement product stock
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = orderItems.find((oi) => oi.productId === p.id);
        if (!ordered) return p;
        const nextStock = Math.max(0, p.stockCount - ordered.quantity);
        return {
          ...p,
          stockCount: nextStock,
          inStock: nextStock > 0,
        };
      })
    );

    // Update user points (+1% cashback points) & mission progress
    const earnedPoints = Math.round(total * 0.02);
    if (user.isLoggedIn) {
      setUser((prev) => ({
        ...prev,
        points: Math.max(0, prev.points - pointsApplied) + earnedPoints,
        xp: prev.xp + 120,
      }));
    }

    const freshItemsCount = orderItems.filter((oi) => {
      const prod = products.find((p) => p.id === oi.productId);
      return prod && ['sayur', 'buah', 'daging'].includes(prod.category);
    }).length;

    setMissions((prev) =>
      prev.map((m) => {
        if (m.id === 'm-fresh-grocery' && freshItemsCount > 0) {
          return { ...m, progress: Math.min(m.target, m.progress + freshItemsCount) };
        }
        if (m.id === 'm-qris-checkout' && (paymentMethod === 'QRIS' || paymentMethod === 'GoPay')) {
          return { ...m, progress: m.target };
        }
        return m;
      })
    );

    setCart([]);
    setUsePoints(false);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const toggleOrderDelayMode = (orderId: string, mode: 'normal' | 'delayed') => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, delayMode: mode } : o)));
  };

  const grantDelayCompensation = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, compensationVoucherGranted: true } : o))
    );
    if (user.isLoggedIn) {
      setUser((prev) => ({ ...prev, points: prev.points + 10000 }));
    }
  };

  const cancelDelayedOrder = (orderId: string) => {
    const target = orders.find((o) => o.id === orderId);
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Dibatalkan' } : o))
    );
    if (target) {
      submitRefund({
        orderId: target.id,
        itemName: 'Seluruh Pesanan (Pembatalan Keterlambatan)',
        reason: 'Dibatalkan oleh pelanggan karena prediksi keterlambatan > 15 menit',
        amount: target.total,
        destination: 'Dompet Digital / QRIS',
        accountDetail: user.phone || '0812-8899-4411',
        hasPhotoProof: false,
      });
    }
  };

  const submitRefund = (payload: {
    orderId: string;
    itemName: string;
    reason: string;
    amount: number;
    destination: RefundDestination;
    accountDetail: string;
    hasPhotoProof: boolean;
  }): RefundTicket => {
    const ticket: RefundTicket = {
      id: `RFD-${Math.floor(1000 + Math.random() * 9000)}`,
      ...payload,
      status: payload.hasPhotoProof ? 'Diverifikasi AI' : 'Diajukan',
      createdAt: 'Baru saja',
    };
    setRefundTickets((prev) => [ticket, ...prev]);
    return ticket;
  };

  const updateRefundStatus = (ticketId: string, status: RefundStatus) => {
    setRefundTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status } : t))
    );
  };

  const submitReview = (orderId: string, productId: string, rating: number, comment: string) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName: user.isLoggedIn ? user.name : 'Pelanggan Astro',
      rating,
      comment,
      createdAt: 'Baru saja',
    };
    setReviews((prev) => [newRev, ...prev]);
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, reviewedProductIds: [...o.reviewedProductIds, productId] }
          : o
      )
    );
    if (user.isLoggedIn) {
      setUser((prev) => ({ ...prev, points: prev.points + 50, xp: prev.xp + 40 }));
    }
    setMissions((prev) =>
      prev.map((m) => (m.id === 'm-review-product' ? { ...m, progress: m.target } : m))
    );
    setBadges((prev) =>
      prev.map((b) => (b.id === 'b-reviewer' ? { ...b, unlocked: true } : b))
    );
  };

  const claimMission = (missionId: string) => {
    const target = missions.find((m) => m.id === missionId);
    if (!target || target.claimed || target.progress < target.target) return;
    setMissions((prev) =>
      prev.map((m) => (m.id === missionId ? { ...m, claimed: true } : m))
    );
    if (user.isLoggedIn) {
      setUser((prev) => ({
        ...prev,
        points: prev.points + target.rewardPoints,
        xp: prev.xp + target.rewardXp,
      }));
    }
  };

  const redeemVoucher = (voucherId: string): boolean => {
    const v = vouchers.find((x) => x.id === voucherId);
    if (!v || v.unlocked || !user.isLoggedIn || user.points < v.pointCost) return false;
    setUser((prev) => ({ ...prev, points: prev.points - v.pointCost }));
    setVouchers((prev) =>
      prev.map((x) => (x.id === voucherId ? { ...x, unlocked: true } : x))
    );
    return true;
  };

  const toggleProductStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextInStock = !p.inStock;
        return {
          ...p,
          inStock: nextInStock,
          stockCount: nextInStock ? 20 : 0,
        };
      })
    );
  };

  const markSearchMissionDone = useCallback(() => {
    setMissions((prev) => {
      const target = prev.find((m) => m.id === 'm-ai-search');
      if (!target || target.progress >= target.target) {
        return prev;
      }
      return prev.map((m) => (m.id === 'm-ai-search' ? { ...m, progress: m.target } : m));
    });
  }, []);

  const simulateOutOfStockInCart = () => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === 'seledri-segar' ? { ...p, inStock: false, stockCount: 0 } : p
      )
    );
    setCart((prev) => {
      const hasSeledri = prev.some((i) => i.productId === 'seledri-segar');
      if (hasSeledri) return prev;
      return [...prev, { productId: 'seledri-segar', quantity: 1 }];
    });
  };

  return (
    <AppContext.Provider
      value={{
        hydrated,
        user,
        selectedArea,
        addressDetail,
        products,
        cart,
        orders,
        refundTickets,
        missions,
        vouchers,
        badges,
        reviews,
        activeVoucherId,
        usePoints,
        authModalOpen,
        setAuthModalOpen,
        setSelectedAreaById,
        setAddressDetail,
        loginAsDinda,
        registerMember,
        logout,
        addToCart,
        updateCartQty,
        swapCartItem,
        clearCart,
        setActiveVoucherId,
        setUsePoints,
        placeOrder,
        updateOrderStatus,
        toggleOrderDelayMode,
        grantDelayCompensation,
        cancelDelayedOrder,
        submitRefund,
        updateRefundStatus,
        submitReview,
        claimMission,
        redeemVoucher,
        toggleProductStock,
        markSearchMissionDone,
        simulateOutOfStockInCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
