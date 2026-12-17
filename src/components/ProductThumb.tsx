'use client';

import React from 'react';
import { CategoryId } from '@/types';

interface ProductThumbProps {
  productId: string;
  category: CategoryId;
  size?: number;
}

const CATEGORY_COLORS: Record<CategoryId, { bg: string; accent: string; emoji: string }> = {
  sayur: { bg: 'rgba(236, 253, 245, 0.72)', accent: '#10B981', emoji: '🥬' },
  buah: { bg: 'rgba(255, 251, 235, 0.72)', accent: '#F59E0B', emoji: '🥑' },
  daging: { bg: 'rgba(254, 242, 242, 0.72)', accent: '#EF4444', emoji: '🍗' },
  telur: { bg: 'rgba(254, 249, 195, 0.72)', accent: '#CA8A04', emoji: '🥚' },
  'bahan-masak': { bg: 'rgba(255, 247, 237, 0.72)', accent: '#EA580C', emoji: '🧄' },
  'siap-saji': { bg: 'rgba(239, 246, 255, 0.72)', accent: '#2563EB', emoji: '☕' },
  camilan: { bg: 'rgba(253, 244, 255, 0.72)', accent: '#C026D3', emoji: '🥔' },
  fresh: { bg: 'rgba(240, 253, 244, 0.72)', accent: '#16A34A', emoji: '🧈' },
  kesehatan: { bg: 'rgba(236, 254, 255, 0.72)', accent: '#0891B2', emoji: '💊' },
  'rumah-tangga': { bg: 'rgba(241, 245, 249, 0.72)', accent: '#475569', emoji: '🧴' },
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
        borderRadius: 14,
        background: `linear-gradient(135deg, ${palette.bg} 0%, rgba(255, 255, 255, 0.55) 100%)`,
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.85)',
        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.9)',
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
        style={{ position: 'absolute', opacity: 0.16, right: -8, bottom: -8 }}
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
