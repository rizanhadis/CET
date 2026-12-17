'use client';

import React from 'react';
import Link from 'next/link';
import styled from '@emotion/styled';

const FooterWrap = styled.footer`
  background: rgba(15, 23, 42, 0.78);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  color: #cbd5e1;
  padding: 36px 16px 104px;
  @media (min-width: 900px) {
    padding-bottom: 36px;
  }
`;

const FooterInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 24px;
`;

export default function Footer() {
  return (
    <FooterWrap>
      <FooterInner>
        <div>
          <div style={{ fontSize: 18, fontWeight: 900, color: '#FFD400', marginBottom: 8 }}>
            ASTRO • Quick Commerce
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, margin: 0, color: '#CBD5E1' }}>
            PT Astro Technologies Indonesia. Pengiriman 15 menit di Jabodetabek dengan lebih dari
            15.000 kebutuhan harian segar, siap saji, dan kesehatan.
          </p>
        </div>

        <div>
          <div style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: 10, fontSize: 14 }}>
            Jalur Pelanggan
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
            <Link href="/search" style={{ textDecoration: 'none' }}>
              Cari &amp; Rekomendasi AI
            </Link>
            <Link href="/tracking" style={{ textDecoration: 'none' }}>
              Pantau Pesanan Real-Time
            </Link>
            <Link href="/help" style={{ textDecoration: 'none' }}>
              Pusat Bantuan &amp; Refund Chatbot
            </Link>
            <Link href="/rewards" style={{ textDecoration: 'none' }}>
              Misi &amp; Poin Rewards
            </Link>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: 10, fontSize: 14 }}>
            Mitra &amp; Brand (B2B)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#CBD5E1' }}>
            <span>Gabung Mitra Kurir &amp; Gudang</span>
            <span>Pasang Produk Bersponsor di Astro</span>
            <span>Kemitraan Pembayaran (QRIS / E-Wallet)</span>
            <span>Unduh Aplikasi iOS &amp; Android</span>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: 10, fontSize: 14 }}>
            Jaminan Layanan
          </div>
          <div style={{ fontSize: 13, color: '#CBD5E1', lineHeight: 1.6 }}>
            ✓ Pengiriman 15 Menit (Jabodetabek)
            <br />✓ Garansi Produk Segar 100%
            <br />✓ Refund ke Rekening, E-Wallet, atau Saldo
          </div>
        </div>
      </FooterInner>
    </FooterWrap>
  );
}
