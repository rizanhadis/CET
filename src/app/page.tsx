'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styled from '@emotion/styled';
import {
  Clock,
  ShieldCheck,
  Sparkles,
  MapPin,
  CheckCircle2,
  XCircle,
  Search,
  ArrowRight,
  Truck,
  MessageSquareHeart,
  Award,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/catalog';
import { SERVICE_AREAS } from '@/data/mockData';
import { glassCard, glassCardHover, glassHero, glassPill } from '@/lib/glassStyles';
import ProductCard from '@/components/ProductCard';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 16px;
`;

const Hero = styled.section`
  ${glassHero}
  border-radius: 28px;
  padding: 28px;
  color: #ffffff;
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  margin-bottom: 24px;
  @media (min-width: 860px) {
    grid-template-columns: 1.3fr 1fr;
    align-items: center;
    padding: 36px;
  }
`;

const HeroSearch = styled.form`
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  box-shadow:
    0 14px 30px rgba(15, 23, 42, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 1);
`;

const Chip = styled.button`
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(10px);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  &:hover {
    background: rgba(255, 212, 0, 0.95);
    color: #0f172a;
    border-color: rgba(255, 255, 255, 0.85);
  }
`;

const CoverageCard = styled.div`
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.36);
  border-radius: 22px;
  padding: 18px;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45);
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
  margin-bottom: 28px;
`;

const FeatureTile = styled(Link)`
  ${glassCard}
  ${glassCardHover}
  border-radius: 20px;
  padding: 16px;
  text-decoration: none;
  display: flex;
  gap: 12px;
  align-items: flex-start;
`;

const CategoryStrip = styled.div`
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 8px;
  margin-bottom: 24px;
`;

const CatPill = styled(Link)`
  ${glassPill}
  white-space: nowrap;
  border-radius: 999px;
  padding: 10px 16px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  color: #1e293b;
  transition: all 0.15s ease;
  &:hover {
    border-color: rgba(26, 67, 191, 0.45);
    color: #1a43bf;
    background: rgba(255, 255, 255, 0.85);
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
  gap: 14px;
`;

export default function HomePage() {
  const router = useRouter();
  const { products, selectedArea, setSelectedAreaById, user, setAuthModalOpen } = useApp();
  const [heroQuery, setHeroQuery] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(heroQuery.trim() || 'bahan sup ayam')}`);
  };

  const quickTry = (q: string) => {
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const featuredProducts = products.filter((p) => p.inStock).slice(0, 10);

  return (
    <Container>
      <Hero>
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span
              style={{
                background: 'rgba(255, 212, 0, 0.92)',
                color: '#0F172A',
                border: '1px solid rgba(255,255,255,0.8)',
                fontSize: 12,
                fontWeight: 800,
                padding: '5px 12px',
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Clock size={14} /> 15 Menit Sampai • 24 Jam
            </span>
            <span
              style={{
                background: 'rgba(16, 185, 129, 0.25)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(167, 243, 208, 0.55)',
                color: '#ECFDF5',
                fontSize: 12,
                fontWeight: 700,
                padding: '5px 12px',
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <ShieldCheck size={14} /> Garansi Segar &amp; Refund Jelas
            </span>
          </div>

          <h1 style={{ margin: '0 0 10px', fontSize: 30, fontWeight: 900, lineHeight: 1.18 }}>
            Kebutuhan Harian &amp; Bahan Masak Segar Tiba dalam 15 Menit
          </h1>
          <p style={{ margin: 0, fontSize: 14.5, color: '#E0F2FE', lineHeight: 1.55 }}>
            Cukup ketik kebutuhan Anda seperti <strong>&ldquo;bahan sup ayam&rdquo;</strong> — AI Astro langsung menyiapkan daftar produk, pelengkap, dan pengganti otomatis jika stok habis.
          </p>

          <HeroSearch onSubmit={handleHeroSearch}>
            <Search size={18} color="#475569" style={{ marginLeft: 8 }} />
            <input
              value={heroQuery}
              onChange={(e) => setHeroQuery(e.target.value)}
              placeholder='Ketik kebutuhan Anda, misal "bahan sup ayam"...'
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: 14,
                color: '#0F172A',
                background: 'transparent',
              }}
            />
            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #1A43BF 0%, #2563EB 100%)',
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.4)',
                borderRadius: 12,
                padding: '10px 16px',
                fontWeight: 800,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Cari AI
            </button>
          </HeroSearch>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: '#E0F2FE', fontWeight: 600 }}>Coba cepat:</span>
            <Chip type="button" onClick={() => quickTry('bahan sup ayam')}>
              🍲 bahan sup ayam
            </Chip>
            <Chip type="button" onClick={() => quickTry('camilan lembur')}>
              ☕ camilan lembur
            </Chip>
            <Chip type="button" onClick={() => quickTry('sarapan')}>
              🥐 sarapan cepat
            </Chip>
            <Chip type="button" onClick={() => quickTry('obat & vitamin')}>
              💊 obat &amp; vitamin
            </Chip>
          </div>
        </div>

        <CoverageCard>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 15, marginBottom: 10 }}>
            <MapPin size={18} color="#FFD400" /> Cek Area Layanan Jabodetabek
          </div>
          <select
            value={selectedArea.id}
            onChange={(e) => setSelectedAreaById(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 12,
              background: 'rgba(255,255,255,0.88)',
              border: '1px solid rgba(255,255,255,0.95)',
              fontSize: 13.5,
              fontWeight: 700,
              color: '#0F172A',
              marginBottom: 12,
            }}
          >
            {SERVICE_AREAS.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name}
              </option>
            ))}
          </select>

          {selectedArea.covered ? (
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.24)',
                border: '1px solid rgba(167, 243, 208, 0.55)',
                borderRadius: 14,
                padding: 12,
                fontSize: 13,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#A7F3D0' }}>
                <CheckCircle2 size={16} /> Alamat Terjangkau!
              </div>
              <div style={{ marginTop: 4, color: '#ECFDF5', lineHeight: 1.45 }}>
                Dilayani dari <strong>{selectedArea.darkStore}</strong> • Estimasi tiba{' '}
                <strong>±{selectedArea.baseEtaMinutes} menit</strong>.
              </div>
            </div>
          ) : (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.28)',
                border: '1px solid rgba(254, 202, 202, 0.55)',
                borderRadius: 14,
                padding: 12,
                fontSize: 13,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#FECACA' }}>
                <XCircle size={16} /> Belum Terjangkau di {selectedArea.city}
              </div>
              <div style={{ marginTop: 4, color: '#FEE2E2', lineHeight: 1.45 }}>
                Saat ini Astro hanya melayani area Jabodetabek. Silakan pilih area Jakarta, Depok, Tangerang, atau Bekasi.
              </div>
            </div>
          )}

          {!user.isLoggedIn && (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              style={{
                marginTop: 12,
                width: '100%',
                background: 'rgba(255, 212, 0, 0.94)',
                color: '#0F172A',
                border: '1px solid rgba(255,255,255,0.85)',
                borderRadius: 12,
                padding: '10px 14px',
                fontWeight: 800,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Masuk sebagai Dinda (Demo Persona) →
            </button>
          )}
        </CoverageCard>
      </Hero>

      <FeatureGrid>
        <FeatureTile href="/search?q=bahan+sup+ayam">
          <div style={{ background: 'rgba(239, 246, 255, 0.85)', padding: 10, borderRadius: 14, color: '#1A43BF' }}>
            <Sparkles size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14, color: '#0F172A' }}>
              Fitur 1: Cari &amp; Temukan Produk
            </div>
            <div style={{ fontSize: 12.5, color: '#475569', marginTop: 3 }}>
              Pencarian semantik AI, rekomendasi pelengkap, dan pengganti stok habis.
            </div>
          </div>
        </FeatureTile>

        <FeatureTile href="/tracking">
          <div style={{ background: 'rgba(236, 253, 245, 0.85)', padding: 10, borderRadius: 14, color: '#059669' }}>
            <Truck size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14, color: '#0F172A' }}>
              Fitur 2: Pantau Pesanan Langsung
            </div>
            <div style={{ fontSize: 12.5, color: '#475569', marginTop: 3 }}>
              Peta GPS kurir real-time + Predictive AI ETA &amp; opsi jika terlambat.
            </div>
          </div>
        </FeatureTile>

        <FeatureTile href="/help">
          <div style={{ background: 'rgba(254, 243, 199, 0.85)', padding: 10, borderRadius: 14, color: '#D97706' }}>
            <MessageSquareHeart size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14, color: '#0F172A' }}>
              Fitur 3: Selesaikan Keluhan via Chat
            </div>
            <div style={{ fontSize: 12.5, color: '#475569', marginTop: 3 }}>
              AI Chatbot 24 jam + ajukan refund ke Rekening Bank, QRIS, atau Saldo.
            </div>
          </div>
        </FeatureTile>

        <FeatureTile href="/rewards">
          <div style={{ background: 'rgba(253, 244, 255, 0.85)', padding: 10, borderRadius: 14, color: '#9333EA' }}>
            <Award size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14, color: '#0F172A' }}>
              Fitur 4: Misi &amp; Poin Rewards
            </div>
            <div style={{ fontSize: 12.5, color: '#475569', marginTop: 3 }}>
              Selesaikan misi AI, kumpulkan poin transparan, dan tukar voucher.
            </div>
          </div>
        </FeatureTile>
      </FeatureGrid>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>Semua Kategori</h2>
        <Link
          href="/search"
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#1A43BF',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          Lihat Semua <ArrowRight size={14} />
        </Link>
      </div>

      <CategoryStrip>
        {CATEGORIES.map((cat) => (
          <CatPill key={cat.id} href={`/search?category=${cat.id}`}>
            {cat.label}
          </CatPill>
        ))}
      </CategoryStrip>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>Spesial &amp; Segar Hari Ini</h2>
        <span style={{ fontSize: 12.5, color: '#475569' }}>
          Gudang aktif: <strong>{selectedArea.darkStore}</strong>
        </span>
      </div>

      <ProductGrid>
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductGrid>
    </Container>
  );
}
