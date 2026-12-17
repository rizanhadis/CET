'use client';

import React from 'react';
import { OrderStatus } from '@/types';

interface TrackingMapProps {
  status: OrderStatus;
  darkStore: string;
  areaName: string;
  delayMode: 'normal' | 'delayed';
}

export default function TrackingMap({
  status,
  darkStore,
  areaName,
  delayMode,
}: TrackingMapProps) {
  const progressMap: Record<OrderStatus, { cx: number; cy: number; label: string }> = {
    'Diproses Gudang': { cx: 88, cy: 175, label: 'Kurir bersiap di Gudang' },
    'Kurir Menjemput': { cx: 185, cy: 145, label: 'Kurir mengambil pesanan' },
    'Dalam Perjalanan': { cx: 345, cy: 105, label: 'Kurir melaju menuju lokasi Anda' },
    'Tiba di Lokasi': { cx: 485, cy: 76, label: 'Kurir tiba di titik pengantaran' },
    Selesai: { cx: 510, cy: 70, label: 'Pesanan diterima' },
    Dibatalkan: { cx: 88, cy: 175, label: 'Pesanan dibatalkan' },
  };

  const courier = progressMap[status] || progressMap['Dalam Perjalanan'];

  return (
    <div
      style={{
        background: 'rgba(255, 255, 255, 0.52)',
        backdropFilter: 'blur(20px)',
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div
        style={{
          padding: '11px 16px',
          background:
            delayMode === 'delayed'
              ? 'rgba(254, 243, 199, 0.78)'
              : 'rgba(239, 246, 255, 0.78)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.7)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
          fontSize: 12.5,
          fontWeight: 700,
          color: delayMode === 'delayed' ? '#92400E' : '#1E3A8A',
        }}
      >
        <span>📍 Live GPS Map • {courier.label}</span>
        <span style={{ fontSize: 11.5, fontWeight: 600 }}>
          {darkStore} → {areaName}
        </span>
      </div>

      <svg
        viewBox="0 0 600 240"
        style={{ width: '100%', height: 'auto', display: 'block', background: 'rgba(238, 242, 246, 0.65)' }}
      >
        <rect x="20" y="20" width="110" height="65" rx="10" fill="rgba(226, 232, 240, 0.8)" />
        <rect x="155" y="20" width="130" height="55" rx="10" fill="rgba(226, 232, 240, 0.8)" />
        <rect x="315" y="20" width="120" height="45" rx="10" fill="rgba(226, 232, 240, 0.8)" />
        <rect x="460" y="125" width="115" height="90" rx="10" fill="rgba(226, 232, 240, 0.8)" />
        <rect x="220" y="140" width="190" height="80" rx="10" fill="rgba(226, 232, 240, 0.8)" />

        <path
          d="M 40 190 L 560 50"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 88 175 Q 230 155 345 105 T 510 70"
          fill="none"
          stroke={delayMode === 'delayed' ? '#F59E0B' : '#1A43BF'}
          strokeWidth="5"
          strokeDasharray="10 6"
        />

        <g transform="translate(88, 175)">
          <circle r="14" fill="#1A43BF" />
          <text x="0" y="4" textAnchor="middle" fill="#FFD400" fontSize="13" fontWeight="bold">
            A
          </text>
          <rect x="-46" y="18" width="92" height="20" rx="6" fill="#0F172A" />
          <text x="0" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="bold">
            Gudang Astro
          </text>
        </g>

        <g transform="translate(510, 70)">
          <circle r="14" fill="#059669" />
          <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="13">
            🏠
          </text>
          <rect x="-42" y="-36" width="84" height="20" rx="6" fill="#059669" />
          <text x="0" y="-23" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="bold">
            Lokasi Anda
          </text>
        </g>

        {status !== 'Dibatalkan' && (
          <g transform={`translate(${courier.cx}, ${courier.cy})`}>
            <circle r="20" fill="#FFD400" opacity="0.35" />
            <circle r="13" fill="#FFD400" stroke="#1A43BF" strokeWidth="3" />
            <text x="0" y="4" textAnchor="middle" fontSize="13">
              🛵
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
