'use client';

import React from 'react';
import { CategoryId } from '@/types';

interface ProductThumbProps {
  productId: string;
  category: CategoryId;
  size?: number;
}

const CATEGORY_COLORS: Record<CategoryId, { bg: string; accent: string; emoji: string }> = {
  sayur: { bg: '#ECFDF5', accent: '#10B981', emoji: '🥬' },
  buah: { bg: '#FFFBEB', accent: '#F59E0B', emoji: '🥑' },
  daging: { bg: '#FEF2F2', accent: '#EF4444', emoji: '🍗' },
  telur: { bg: '#FEF9C3', accent: '#CA8A04', emoji: '🥚' },
  'bahan-masak': { bg: '#FFF7ED', accent: '#EA580C', emoji: '🧄' },
  'siap-saji': { bg: '#EFF6FF', accent: '#2563EB', emoji: '☕' },
  camilan: { bg: '#FDF4FF', accent: '#C026D3', emoji: '🥔' },
  fresh: { bg: '#F0FDF4', accent: '#16A34A', emoji: '🧈' },
  kesehatan: { bg: '#ECFEFF', accent: '#0891B2', emoji: '💊' },
  'rumah-tangga': { bg: '#F1F5F9', accent: '#475569', emoji: '🧴' },
};

const PRODUCT_EMOJI: Record<string, string> = {
  'ayam-kampung': '🍗',
  'wortel-brastagi': '🥕',
  'kentang-dieng': '🥔',
  'daun-bawang': '🧅',
  'seledri-segar': '🌿',
  'seledri-lokal': '🌿',
  'paket-bumbu-sup': '🍲',
  'bawang-putih': '🧄',
  'kaldu-jamur': '🧂',
  'eggful-telur': '🥚',
  'alpukat-mentega': '🥑',
  'pisang-cavendish': '🍌',
  'japota-keripik': '🍟',
  'astro-kopi-susu': '🧋',
  'astro-croissant': '🥐',
  'susu-uht': '🥛',
  'sania-minyak': '🫗',
  'beras-pandan': '🌾',
  'daging-sapi-slice': '🥩',
  'tahu-putih': '🧊',
  'tempe-organik': '🟨',
  'enervon-c': '💊',
  'tolak-angin': '🍯',
};

export default function ProductThumb({ productId, category, size = 84 }: ProductThumbProps) {
  const palette = CATEGORY_COLORS[category] || CATEGORY_COLORS.fresh;
  const emoji = PRODUCT_EMOJI[productId] || palette.emoji;

  return (
    <div
      style={{
        width: '100%',
        height: size + 24,
        borderRadius: 12,
        background: `linear-gradient(135deg, ${palette.bg} 0%, #FFFFFF 100%)`,
        border: `1px solid ${palette.accent}22`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        style={{ position: 'absolute', opacity: 0.14, right: -8, bottom: -8 }}
      >
        <circle cx="40" cy="40" r="36" fill={palette.accent} />
      </svg>
      <span
        role="img"
        aria-label={productId}
        style={{ fontSize: Math.round(size * 0.52), lineHeight: 1, zIndex: 1 }}
      >
        {emoji}
      </span>
    </div>
  );
}
