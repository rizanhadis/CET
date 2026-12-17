'use client';

import React from 'react';
import Link from 'next/link';
import styled from '@emotion/styled';
import { Plus, Minus, Sparkles, Star, AlertTriangle } from 'lucide-react';
import { Product } from '@/types';
import { useApp } from '@/context/AppContext';
import { glassCard, glassCardHover, glassPrimaryBtn } from '@/lib/glassStyles';
import ProductThumb from './ProductThumb';

const Card = styled('div', {
  shouldForwardProp: (prop) => prop !== '$outOfStock',
})<{ $outOfStock?: boolean }>`
  ${glassCard}
  ${glassCardHover}
  border: 1px solid ${(p) => (p.$outOfStock ? 'rgba(248, 113, 113, 0.55)' : 'rgba(255, 255, 255, 0.8)')};
  border-radius: 20px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
`;

const BadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
`;

const Pill = styled('span', {
  shouldForwardProp: (prop) => prop !== '$variant',
})<{ $variant?: 'sponsored' | 'fresh' | 'out' | 'discount' }>`
  font-size: 10px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.7);
  background: ${(p) =>
    p.$variant === 'sponsored'
      ? 'rgba(254, 243, 199, 0.8)'
      : p.$variant === 'out'
      ? 'rgba(254, 226, 226, 0.82)'
      : p.$variant === 'discount'
      ? 'rgba(219, 234, 254, 0.82)'
      : 'rgba(236, 253, 245, 0.82)'};
  color: ${(p) =>
    p.$variant === 'sponsored'
      ? '#92400E'
      : p.$variant === 'out'
      ? '#B91C1C'
      : p.$variant === 'discount'
      ? '#1E40AF'
      : '#047857'};
`;

const AddBtn = styled.button`
  ${glassPrimaryBtn}
  width: 100%;
  color: #ffffff;
  border-radius: 12px;
  padding: 9px 12px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
`;

const SubBtn = styled.button`
  width: 100%;
  background: rgba(255, 247, 237, 0.78);
  backdrop-filter: blur(10px);
  color: #c2410c;
  border: 1px solid rgba(253, 186, 116, 0.8);
  border-radius: 12px;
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
  background: rgba(239, 246, 255, 0.75);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(191, 219, 254, 0.85);
  border-radius: 12px;
  padding: 4px 6px;
`;

const QtyBtn = styled.button`
  width: 28px;
  height: 28px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(26, 67, 191, 0.92);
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
    <Card $outOfStock={!product.inStock}>
      <div>
        <Link href={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ opacity: product.inStock ? 1 : 0.65 }}>
            <ProductThumb productId={product.id} category={product.category} size={74} />
          </div>
          <BadgeRow style={{ marginTop: 8 }}>
            {!product.inStock && <Pill $variant="out">Stok Habis</Pill>}
            {product.isSponsored && <Pill $variant="sponsored">Bersponsor</Pill>}
            {product.inStock && product.badgeText && (
              <Pill $variant={product.badgeText.includes('Diskon') ? 'discount' : 'fresh'}>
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
          <div style={{ fontSize: 11.5, color: '#475569', marginBottom: 6 }}>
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
                color: '#64748B',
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
