import { ChatMessage, Order, Product } from '@/types';

export interface SemanticSearchResult {
  matchedProducts: Product[];
  complementaryProducts: Product[];
  intentDetected: boolean;
  bundleTitle?: string;
  bundleDescription?: string;
}

interface IntentPattern {
  keywords: string[];
  title: string;
  description: string;
  productIds: string[];
  complementaryIds: string[];
}

const INTENT_PATTERNS: IntentPattern[] = [
  {
    keywords: ['sup ayam', 'sop ayam', 'bahan sup', 'masak sup', 'kuah hangat'],
    title: 'Paket Rekomendasi AI: Bahan Sup Ayam Hangat',
    description:
      'AI mendeteksi kebutuhan memasak sup ayam. Kami siapkan bahan utama dan bumbu pelengkapnya — termasuk opsi pengganti jika ada stok yang habis.',
    productIds: [
      'ayam-kampung',
      'wortel-brastagi',
      'kentang-dieng',
      'daun-bawang',
      'seledri-segar',
      'bawang-putih',
      'kaldu-jamur',
    ],
    complementaryIds: ['paket-bumbu-sup', 'seledri-lokal', 'tahu-putih', 'beras-pandan'],
  },
  {
    keywords: ['lembur', 'begadang', 'malam', 'ngantuk', 'kerja'],
    title: 'Paket Rekomendasi AI: Teman Lembur Malam',
    description:
      'Kombinasi kopi segar, camilan renyah, dan vitamin untuk menjaga fokus saat lembur.',
    productIds: ['astro-kopi-susu', 'japota-keripik', 'astro-croissant', 'enervon-c'],
    complementaryIds: ['tolak-angin', 'susu-uht'],
  },
  {
    keywords: ['sarapan', 'pagi', 'bekal', 'cepat'],
    title: 'Paket Rekomendasi AI: Sarapan Praktis 15 Menit',
    description:
      'Bahan sarapan cepat dan bernutrisi yang siap diantar sebelum berangkat kerja.',
    productIds: ['eggful-telur', 'astro-croissant', 'susu-uht', 'pisang-cavendish', 'alpukat-mentega'],
    complementaryIds: ['astro-kopi-susu', 'tempe-organik'],
  },
  {
    keywords: ['nasi goreng', 'nasgor', 'tumis'],
    title: 'Paket Rekomendasi AI: Bahan Nasi Goreng Spesial',
    description:
      'Semua bahan dapur untuk membuat nasi goreng rumahan yang gurih.',
    productIds: ['beras-pandan', 'eggful-telur', 'bawang-putih', 'daun-bawang', 'sania-minyak'],
    complementaryIds: ['kaldu-jamur', 'ayam-kampung'],
  },
  {
    keywords: ['flu', 'sakit', 'masuk angin', 'vitamin', 'imun', 'pusing'],
    title: 'Paket Rekomendasi AI: Pemulihan & Daya Tahan Tubuh',
    description:
      'Obat herbal, multivitamin, dan bahan sup hangat untuk membantu pemulihan cepat.',
    productIds: ['tolak-angin', 'enervon-c', 'ayam-kampung', 'wortel-brastagi'],
    complementaryIds: ['pisang-cavendish', 'susu-uht'],
  },
];

export function searchProductsSemantic(
  query: string,
  products: Product[],
  categoryFilter: string = 'all'
): SemanticSearchResult {
  const cleanQuery = query.trim().toLowerCase();

  let pool = products;
  if (categoryFilter !== 'all') {
    pool = products.filter((p) => p.category === categoryFilter);
  }

  if (!cleanQuery) {
    return {
      matchedProducts: pool,
      complementaryProducts: [],
      intentDetected: false,
    };
  }

  const matchedIntent = INTENT_PATTERNS.find((pattern) =>
    pattern.keywords.some((kw) => cleanQuery.includes(kw))
  );

  if (matchedIntent) {
    const matchedProducts = matchedIntent.productIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p))
      .filter((p) => categoryFilter === 'all' || p.category === categoryFilter);

    const complementaryProducts = matchedIntent.complementaryIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p && p.inStock));

    return {
      matchedProducts,
      complementaryProducts,
      intentDetected: true,
      bundleTitle: matchedIntent.title,
      bundleDescription: matchedIntent.description,
    };
  }

  const tokens = cleanQuery.split(/\s+/).filter(Boolean);
  const scored = pool
    .map((p) => {
      let score = 0;
      const haystack = `${p.name} ${p.categoryLabel} ${p.description} ${p.semanticTags.join(' ')}`.toLowerCase();
      for (const token of tokens) {
        if (p.name.toLowerCase().includes(token)) score += 3;
        if (p.semanticTags.some((t) => t.toLowerCase().includes(token))) score += 2;
        if (haystack.includes(token)) score += 1;
      }
      return { product: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);

  const compIds = new Set<string>();
  scored.slice(0, 3).forEach((p) => p.complementaryIds.forEach((cid) => compIds.add(cid)));
  const complementaryProducts = Array.from(compIds)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p && p.inStock && !scored.some((m) => m.id === p.id)))
    .slice(0, 4);

  return {
    matchedProducts: scored,
    complementaryProducts,
    intentDetected: scored.length > 0 && complementaryProducts.length > 0,
    bundleTitle: scored.length > 0 ? `Hasil Pencarian AI untuk "${query}"` : undefined,
    bundleDescription:
      complementaryProducts.length > 0
        ? 'AI juga merekomendasikan produk pelengkap yang sering dibeli bersama.'
        : undefined,
  };
}

export interface SubstituteOption {
  product: Product;
  reason: string;
  priceDiff: number;
}

export function getSubstitutes(target: Product, allProducts: Product[]): SubstituteOption[] {
  const explicit = target.substituteIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p && p.inStock));

  if (explicit.length > 0) {
    return explicit.map((p) => ({
      product: p,
      reason:
        p.id === 'paket-bumbu-sup'
          ? 'Berisi seledri + bumbu sup lengkap siap masak'
          : 'Pengganti paling mirip dan tersedia di gudang terdekat',
      priceDiff: p.price - target.price,
    }));
  }

  return allProducts
    .filter((p) => p.id !== target.id && p.category === target.category && p.inStock)
    .slice(0, 2)
    .map((p) => ({
      product: p,
      reason: `Alternatif kategori ${target.categoryLabel} yang tersedia`,
      priceDiff: p.price - target.price,
    }));
}

export interface PredictiveEtaResult {
  estimatedMinutes: number;
  confidencePct: number;
  distanceKm: number;
  queueLevel: 'Rendah' | 'Sedang' | 'Padat';
  trafficStatus: 'Lancar' | 'Tersendat' | 'Padat Hujan';
  isDelayed: boolean;
  delayReason?: string;
}

export function computePredictiveEta(
  baseMinutes: number,
  delayMode: 'normal' | 'delayed',
  orderStatus: Order['status']
): PredictiveEtaResult {
  if (orderStatus === 'Selesai') {
    return {
      estimatedMinutes: 0,
      confidencePct: 100,
      distanceKm: 0,
      queueLevel: 'Rendah',
      trafficStatus: 'Lancar',
      isDelayed: false,
    };
  }
  if (delayMode === 'delayed') {
    return {
      estimatedMinutes: baseMinutes + 14,
      confidencePct: 91,
      distanceKm: 2.4,
      queueLevel: 'Padat',
      trafficStatus: 'Padat Hujan',
      isDelayed: true,
      delayReason:
        'Predictive AI mendeteksi hujan deras dan antrean kurir di sekitar Kemang (+14 menit dari estimasi awal).',
    };
  }
  const remaining =
    orderStatus === 'Diproses Gudang'
      ? baseMinutes
      : orderStatus === 'Kurir Menjemput'
      ? Math.max(8, baseMinutes - 3)
      : orderStatus === 'Dalam Perjalanan'
      ? Math.max(4, Math.round(baseMinutes * 0.45))
      : 1;

  return {
    estimatedMinutes: remaining,
    confidencePct: 96,
    distanceKm: orderStatus === 'Tiba di Lokasi' ? 0.1 : 1.3,
    queueLevel: 'Rendah',
    trafficStatus: 'Lancar',
    isDelayed: false,
  };
}

export function generateChatbotReply(
  userText: string,
  order: Order | undefined,
  hasPhoto: boolean
): Omit<ChatMessage, 'id' | 'timestamp'> {
  const lower = userText.toLowerCase();
  const orderId = order?.id || 'ORD-AST-202601';

  if (lower.includes('petugas') || lower.includes('manusia') || lower.includes('cs') || lower.includes('kompleks')) {
    return {
      sender: 'cs',
      text: `Halo, saya Raka dari tim CS Astro. Saya sudah menerima ringkasan kendala pada pesanan ${orderId} dari AI Assistant. Silakan jelaskan detail tambahannya, atau Anda tetap bisa langsung mengajukan tiket pengembalian dana di bawah ini.`,
      escalatedToHuman: true,
    };
  }

  if (lower.includes('pecah') || lower.includes('rusak') || lower.includes('busuk') || lower.includes('telur')) {
    const eggItem = order?.items.find((i) => i.name.toLowerCase().includes('telur'));
    const itemName = eggItem ? eggItem.name : order?.items[0]?.name || 'Eggful Telur Ayam Negeri Omega';
    const suggestedAmount = eggItem ? Math.round(eggItem.price * 0.3) : 10000;
    return {
      sender: 'ai',
      text: hasPhoto
        ? `Terima kasih atas foto buktinya. AI telah memeriksa pesanan ${orderId} (${itemName}) dan memverifikasi bahwa kondisi produk memenuhi syarat Garansi Segar Astro. Anda dapat memilih tujuan pencairan dana (Rekening Bank, QRIS/Dompet Digital, atau Saldo Astro) langsung melalui form di bawah.`
        : `Maaf atas ketidaknyamanannya pada pesanan ${orderId}. Untuk item ${itemName}, kebijakan Garansi Segar Astro menyetujui pengajuan refund sebagian sebesar Rp${suggestedAmount.toLocaleString('id-ID')} (atau lebih jika melampirkan foto). Silakan pilih tujuan pencairan dana di bawah ini:`,
      refundProposal: {
        orderId,
        itemName,
        suggestedAmount,
        reason: 'Produk rusak / telur pecah saat pengiriman',
      },
    };
  }

  if (lower.includes('kurang') || lower.includes('hilang') || lower.includes('salah')) {
    const targetItem = order?.items[0];
    const itemName = targetItem?.name || 'Produk Pesanan';
    const suggestedAmount = targetItem?.price || 25000;
    return {
      sender: 'ai',
      text: `AI telah mengecek manifest pengemasan gudang untuk ${orderId}. Jika item "${itemName}" tidak ada di dalam paket, Anda berhak mendapat refund penuh sebesar Rp${suggestedAmount.toLocaleString('id-ID')} ke Rekening Bank, Dompet Digital, atau Saldo Astro.`,
      refundProposal: {
        orderId,
        itemName,
        suggestedAmount,
        reason: 'Item kurang / tidak terbawa saat pengantaran',
      },
    };
  }

  if (lower.includes('telat') || lower.includes('terlambat') || lower.includes('lama')) {
    return {
      sender: 'ai',
      text: `Saya telah memeriksa status Predictive AI untuk ${orderId}. Jika pesanan melewati estimasi 15 menit karena kendala armada, Anda dapat mengklaim kompensasi Voucher Rp10.000 atau mengajukan pembatalan & refund penuh ke metode pembayaran asal.`,
      refundProposal: {
        orderId,
        itemName: 'Kompensasi Keterlambatan / Pembatalan',
        suggestedAmount: 15000,
        reason: 'Pesanan melewati estimasi waktu pengiriman',
      },
    };
  }

  return {
    sender: 'ai',
    text: `Halo! Saya Astro AI Assistant. Saya sudah terhubung dengan data pesanan ${orderId} (${order?.darkStore || 'Astro Hub Kemang'}). Ceritakan masalah Anda — misalnya "satu telur pecah", "produk kurang", atau "pesanan terlambat" — dan saya akan langsung memproses solusinya atau menyambungkan ke petugas CS.`,
  };
}
