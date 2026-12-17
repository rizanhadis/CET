'use client';

import React from 'react';
import Link from 'next/link';
import styled from '@emotion/styled';
import { Plus, Minus, Sparkles, Star, AlertTriangle } from 'lucide-react';
import { Product } from '@/types';
import { useApp } from '@/context/AppContext';
import ProductThumb from './ProductThumb';

const Card = styled.div<{ outOfStock?: boolean }>`
  background: #ffffff;
  border: 1px solid ${(p) => (p.outOfStock ? '#FECACA' : '#E2E8F0')};
  border-radius: 16px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  position: relative;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
  }
`;

const BadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
`;

const Pill = styled.span<{ variant?: 'sponsored' | 'fresh' | 'out' | 'discount' }>`
  font-size: 10px;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: 999px;
  background: ${(p) =>
    p.variant === 'sponsored'
      ? '#FEF3C7'
      : p.variant === 'out'
      ? '#FEE2E2'
      : p.variant === 'discount'
      ? '#DBEAFE'
      : '#ECFDF5'};
  color: ${(p) =>
    p.variant === 'sponsored'
      ? '#92400E'
      : p.variant === 'out'
      ? '#B91C1C'
      : p.variant === 'discount'
      ? '#1E40AF'
      : '#047857'};
`;

const AddBtn = styled.button`
  width: 100%;
  background: #1a43bf;
  color: #ffffff;
  border: none;
  border-radius: 10px;
  padding: 9px 12px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  &:hover {
    background: #143496;
  }
`;

const SubBtn = styled.button`
  width: 100%;
  background: #fff7ed;
  color: #c2410c;
  border: 1px solid #fdba74;
  border-radius: 10px;
  padding: 8px 10px;
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
`;

const QtyRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 10px;
  padding: 4px 6px;
`;

const QtyBtn = styled.button`
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: none;
  background: #1a43bf;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

interface ProductCardProps {
  product: Product;
  onOpenSubstitute?: (product: Product) => void;
}

export default function ProductCard({ product, onOpenSubstitute }: ProductCardProps) {
  const { cart, addToCart, updateCartQty } = useApp();
  const cartItem = cart.find((c) => c.productId === product.id);
  const qty = cartItem?.quantity || 0;

  return (
    <Card outOfStock={!product.inStock}>
      <div>
        <Link href={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ opacity: product.inStock ? 1 : 0.65 }}>
            <ProductThumb productId={product.id} category={product.category} size={74} />
          </div>
          <BadgeRow style={{ marginTop: 8 }}>
            {!product.inStock && (
              <Pill variant="out">Stok Habis</Pill>
            )}
            {product.isSponsored && (
              <Pill variant="sponsored">Bersponsor</Pill>
            )}
            {product.inStock && product.badgeText && (
              <Pill variant={product.badgeText.includes('Diskon') ? 'discount' : 'fresh'}>
                {product.badgeText}
              </Pill>
            )}
          </BadgeRow>
          <div
            style={{
              fontSize: 13.5,
              fontWeight: 700,
              color: '#0F172A',
              lineHeight: 1.35,
              marginBottom: 3,
            }}
          >
            {product.name}
          </div>
          <div style={{ fontSize: 11.5, color: '#64748B', marginBottom: 6 }}>
            {product.unit} •{' '}
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, color: '#D97706' }}>
              <Star size={11} fill="#F59E0B" color="#F59E0B" /> {product.rating}
            </span>
          </div>
        </Link>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: '#1A43BF' }}>
            Rp{product.price.toLocaleString('id-ID')}
          </span>
          {product.originalPrice && (
            <span
              style={{
                fontSize: 11.5,
                color: '#94A3B8',
                textDecoration: 'line-through',
              }}
            >
              Rp{product.originalPrice.toLocaleString('id-ID')}
            </span>
          )}
        </div>

        {!product.inStock ? (
          onOpenSubstitute ? (
            <SubBtn type="button" onClick={() => onOpenSubstitute(product)}>
              <Sparkles size={13} /> Pilih Pengganti AI
            </SubBtn>
          ) : (
            <Link href={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
              <SubBtn type="button">
                <AlertTriangle size={13} /> Lihat Pengganti
              </SubBtn>
            </Link>
          )
        ) : qty > 0 ? (
          <QtyRow>
            <QtyBtn onClick={() => updateCartQty(product.id, qty - 1)} aria-label="Kurangi">
              <Minus size={14} />
            </QtyBtn>
            <span style={{ fontWeight: 800, fontSize: 14, color: '#1E293B' }}>{qty}</span>
            <QtyBtn onClick={() => addToCart(product.id, 1)} aria-label="Tambah">
              <Plus size={14} />
            </QtyBtn>
          </QtyRow>
        ) : (
          <AddBtn type="button" onClick={() => addToCart(product.id, 1)}>
            <Plus size={15} /> Tambah
          </AddBtn>
        )}
      </div>
    </Card>
  );
}
