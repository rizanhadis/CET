'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import styled from '@emotion/styled';
import { ArrowLeft, Sparkles, Star, ShieldCheck, AlertTriangle, Plus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getSubstitutes } from '@/lib/aiEngine';
import ProductThumb from '@/components/ProductThumb';
import ProductCard from '@/components/ProductCard';

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px 16px;
`;

const DetailCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 24px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  margin-bottom: 24px;
  @media (min-width: 768px) {
    grid-template-columns: 320px 1fr;
  }
`;

export default function ProductDetailPage() {
  const params = useParams();
  const id = String(params.id || '');
  const { products, reviews, addToCart } = useApp();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Container>
        <div style={{ background: '#FFF', padding: 32, borderRadius: 16, textAlign: 'center' }}>
          <h2>Produk tidak ditemukan</h2>
          <Link href="/search" style={{ color: '#1A43BF', fontWeight: 700 }}>
            Kembali ke Pencarian
          </Link>
        </div>
      </Container>
    );
  }

  const substitutes = !product.inStock ? getSubstitutes(product, products) : [];
  const complementary = product.complementaryIds
    .map((cid) => products.find((p) => p.id === cid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p && p.inStock));

  const productReviews = reviews.filter((r) => r.productId === product.id);

  return (
    <Container>
      <Link
        href="/search"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          textDecoration: 'none',
          color: '#1A43BF',
          fontWeight: 700,
          fontSize: 13.5,
          marginBottom: 14,
        }}
      >
        <ArrowLeft size={16} /> Kembali ke Katalog
      </Link>

      <DetailCard>
        <div>
          <ProductThumb productId={product.id} category={product.category} size={140} />
          <div style={{ marginTop: 12, fontSize: 12.5, color: '#64748B', textAlign: 'center' }}>
            Gudang: <strong>{product.darkStore}</strong>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
            <span
              style={{
                background: '#EFF6FF',
                color: '#1A43BF',
                padding: '4px 10px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {product.categoryLabel}
            </span>
            <span
              style={{
                background: product.inStock ? '#ECFDF5' : '#FEE2E2',
                color: product.inStock ? '#047857' : '#B91C1C',
                padding: '4px 10px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {product.inStock ? `Tersedia (${product.stockCount} stok)` : 'Stok Habis'}
            </span>
          </div>

          <h1 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 900 }}>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#64748B', marginBottom: 14 }}>
            <span>{product.unit}</span>
            <span>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#D97706', fontWeight: 700 }}>
              <Star size={14} fill="#F59E0B" color="#F59E0B" /> {product.rating} ({product.reviewCount} ulasan)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 14 }}>
            <span style={{ fontSize: 28, fontWeight: 900, color: '#1A43BF' }}>
              Rp{product.price.toLocaleString('id-ID')}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: 15, color: '#94A3B8', textDecoration: 'line-through' }}>
                Rp{product.originalPrice.toLocaleString('id-ID')}
              </span>
            )}
          </div>

          <p style={{ margin: '0 0 16px', fontSize: 14, color: '#334155', lineHeight: 1.6 }}>
            {product.description}
          </p>

          {product.freshnessNote && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: '#ECFDF5',
                color: '#047857',
                padding: '8px 12px',
                borderRadius: 10,
                fontSize: 12.5,
                fontWeight: 700,
                marginBottom: 18,
              }}
            >
              <ShieldCheck size={16} /> {product.freshnessNote}
            </div>
          )}

          {product.inStock ? (
            <div>
              <button
                type="button"
                onClick={() => addToCart(product.id, 1)}
                style={{
                  background: '#1A43BF',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 12,
                  padding: '13px 22px',
                  fontWeight: 800,
                  fontSize: 14.5,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Plus size={18} /> Tambah ke Keranjang
              </button>
            </div>
          ) : (
            <div
              style={{
                background: '#FFF7ED',
                border: '1px solid #FDBA74',
                borderRadius: 14,
                padding: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#C2410C', marginBottom: 8 }}>
                <AlertTriangle size={17} /> Stok Habis — Pilih Pengganti AI
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {substitutes.map(({ product: sub, reason }) => (
                  <div
                    key={sub.id}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 10,
                      padding: 12,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 13.5 }}>{sub.name}</div>
                      <div style={{ fontSize: 12, color: '#059669' }}>{reason}</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#1A43BF', marginTop: 2 }}>
                        Rp{sub.price.toLocaleString('id-ID')}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(sub.id, 1)}
                      style={{
                        background: '#1A43BF',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: 9,
                        padding: '8px 14px',
                        fontWeight: 700,
                        fontSize: 12.5,
                        cursor: 'pointer',
                      }}
                    >
                      + Tambah Pengganti
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DetailCard>

      {complementary.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
            <Sparkles size={18} color="#1A43BF" /> Rekomendasi Pelengkap AI
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: 14 }}>
            {complementary.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section style={{ background: '#FFFFFF', borderRadius: 18, padding: 20, border: '1px solid #E2E8F0' }}>
        <h2 style={{ margin: '0 0 12px', fontSize: 17, fontWeight: 800 }}>
          Ulasan Pembeli ({productReviews.length})
        </h2>
        {productReviews.length === 0 ? (
          <p style={{ margin: 0, fontSize: 13.5, color: '#64748B' }}>
            Belum ada ulasan untuk produk ini. Pesan dan tulis ulasan untuk mendapat +50 Poin!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {productReviews.map((r) => (
              <div key={r.id} style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700 }}>
                  <span>{r.userName}</span>
                  <span style={{ color: '#D97706' }}>{'★'.repeat(r.rating)}</span>
                </div>
                <p style={{ margin: '4px 0 2px', fontSize: 13.5, color: '#334155' }}>{r.comment}</p>
                <span style={{ fontSize: 11.5, color: '#94A3B8' }}>{r.createdAt}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </Container>
  );
}
