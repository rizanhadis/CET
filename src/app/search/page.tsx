'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import styled from '@emotion/styled';
import { Sparkles, Search, PlusCircle, X, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/catalog';
import { getSubstitutes, searchProductsSemantic } from '@/lib/aiEngine';
import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 16px;
`;

const SearchBar = styled.form`
  display: flex;
  gap: 8px;
  background: #ffffff;
  border: 2px solid #1a43bf;
  border-radius: 14px;
  padding: 6px 8px 6px 14px;
  margin-bottom: 16px;
`;

const FilterRow = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
  margin-bottom: 18px;
`;

const FilterPill = styled.button<{ active?: boolean }>`
  white-space: nowrap;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid ${(p) => (p.active ? '#1A43BF' : '#CBD5E1')};
  background: ${(p) => (p.active ? '#1A43BF' : '#FFFFFF')};
  color: ${(p) => (p.active ? '#FFFFFF' : '#334155')};
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
`;

const AiBanner = styled.div`
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border: 1px solid #93c5fd;
  border-radius: 16px;
  padding: 16px 18px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
  gap: 14px;
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const ModalBox = styled.div`
  background: #ffffff;
  border-radius: 18px;
  max-width: 480px;
  width: 100%;
  padding: 22px;
  position: relative;
`;

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const initialCat = searchParams.get('category') || 'all';

  const { products, addToCart, markSearchMissionDone } = useApp();
  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState(initialCat);
  const [subTarget, setSubTarget] = useState<Product | null>(null);
  const [bundleAdded, setBundleAdded] = useState(false);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  useEffect(() => {
    if (query.trim().length > 2) {
      markSearchMissionDone();
    }
  }, [query, markSearchMissionDone]);

  const result = searchProductsSemantic(query, products, category);
  const substitutes = subTarget ? getSubstitutes(subTarget, products) : [];

  const handleAddBundle = () => {
    result.matchedProducts
      .filter((p) => p.inStock)
      .forEach((p) => addToCart(p.id, 1));
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 2500);
  };

  return (
    <Container>
      <div style={{ marginBottom: 14 }}>
        <h1 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 900 }}>
          Cari &amp; Temukan Produk dengan AI
        </h1>
        <p style={{ margin: 0, fontSize: 13.5, color: '#64748B' }}>
          Ketik nama produk atau kebutuhan sehari-hari (misal: <strong>&ldquo;bahan sup ayam&rdquo;</strong>,{' '}
          <strong>&ldquo;camilan lembur&rdquo;</strong>, <strong>&ldquo;sarapan&rdquo;</strong>).
        </p>
      </div>

      <SearchBar
        onSubmit={(e) => {
          e.preventDefault();
          markSearchMissionDone();
        }}
      >
        <Search size={18} color="#64748B" style={{ alignSelf: 'center' }} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Cari "bahan sup ayam", "telur", "kopi", atau "vitamin"...'
          style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14 }}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            style={{
              background: '#F1F5F9',
              border: 'none',
              borderRadius: 8,
              padding: '6px 10px',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        )}
      </SearchBar>

      <FilterRow>
        {CATEGORIES.map((c) => (
          <FilterPill
            key={c.id}
            active={category === c.id}
            onClick={() => setCategory(c.id)}
          >
            {c.label}
          </FilterPill>
        ))}
      </FilterRow>

      {result.intentDetected && result.bundleTitle && (
        <AiBanner>
          <div style={{ maxWidth: 720 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 800,
                fontSize: 14.5,
                color: '#1E3A8A',
              }}
            >
              <Sparkles size={16} /> {result.bundleTitle}
            </div>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#1E40AF', lineHeight: 1.5 }}>
              {result.bundleDescription}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddBundle}
            style={{
              background: bundleAdded ? '#059669' : '#1A43BF',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 12,
              padding: '10px 16px',
              fontWeight: 800,
              fontSize: 13,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {bundleAdded ? (
              <>
                <CheckCircle2 size={16} /> Paket Ditambahkan ke Keranjang
              </>
            ) : (
              <>
                <PlusCircle size={16} /> Tambah Semua yang Tersedia
              </>
            )}
          </button>
        </AiBanner>
      )}

      {result.matchedProducts.length === 0 ? (
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            padding: 32,
            textAlign: 'center',
            border: '1px solid #E2E8F0',
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>
            Produk tidak ditemukan untuk &ldquo;{query}&rdquo;
          </div>
          <div style={{ fontSize: 13.5, color: '#64748B', marginBottom: 14 }}>
            Coba kata kunci kebutuhan seperti &ldquo;bahan sup ayam&rdquo;, &ldquo;sarapan&rdquo;, atau &ldquo;lembur&rdquo;.
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery('bahan sup ayam');
              setCategory('all');
            }}
            style={{
              background: '#1A43BF',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 10,
              padding: '10px 16px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Coba &ldquo;bahan sup ayam&rdquo;
          </button>
        </div>
      ) : (
        <Grid>
          {result.matchedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenSubstitute={(p) => setSubTarget(p)}
            />
          ))}
        </Grid>
      )}

      {result.complementaryProducts.length > 0 && (
        <section style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={18} color="#1A43BF" /> Rekomendasi Pelengkap AI
          </h2>
          <Grid>
            {result.complementaryProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Grid>
        </section>
      )}

      {subTarget && (
        <ModalOverlay onClick={() => setSubTarget(null)}>
          <ModalBox onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setSubTarget(null)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                border: 'none',
                background: '#F1F5F9',
                borderRadius: 999,
                width: 30,
                height: 30,
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#C2410C', marginBottom: 4 }}>
              STOK HABIS • REKOMENDASI PENGGANTI AI
            </div>
            <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>{subTarget.name}</h3>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: '#64748B' }}>
              Produk ini sedang habis di {subTarget.darkStore}. Pilih pengganti berikut agar masak tetap lancar:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {substitutes.map(({ product, reason, priceDiff }) => (
                <div
                  key={product.id}
                  style={{
                    border: '1px solid #CBD5E1',
                    borderRadius: 12,
                    padding: 12,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{product.name}</div>
                    <div style={{ fontSize: 12, color: '#059669', marginTop: 2 }}>{reason}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#1A43BF', marginTop: 4 }}>
                      Rp{product.price.toLocaleString('id-ID')}{' '}
                      <span style={{ fontSize: 11.5, color: '#64748B', fontWeight: 500 }}>
                        ({priceDiff <= 0 ? `Lebih hemat Rp${Math.abs(priceDiff).toLocaleString('id-ID')}` : `+Rp${priceDiff.toLocaleString('id-ID')}`})
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product.id, 1);
                      setSubTarget(null);
                    }}
                    style={{
                      background: '#1A43BF',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 10,
                      padding: '9px 14px',
                      fontWeight: 700,
                      fontSize: 12.5,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    + Pilih
                  </button>
                </div>
              ))}
            </div>
          </ModalBox>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div style={{ padding: 24 }}>Memuat pencarian AI...</div>}>
      <SearchContent />
    </Suspense>
  );
}
