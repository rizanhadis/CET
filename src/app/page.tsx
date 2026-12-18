'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styled from '@emotion/styled';
import { Search, Headset, Menu, X, CheckCircle2, Smartphone, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import MobileMenuDrawer from '@/components/MobileMenuDrawer';
import ProductCard from '@/components/ProductCard';
import { liquidGlassPill } from '@/lib/glassStyles';
import { CATEGORY_TILES, PROMO_SLIDES, SPECIAL_CARDS } from '@/data/homeDesignData';

const PageWrapper = styled.div`
  position: relative;
  min-height: 100%;
  background: transparent;
  overflow: hidden;
`;

const AmbientOrb = styled.div`
  position: absolute;
  border-radius: 999px;
  pointer-events: none;
  filter: blur(42px);
  z-index: 0;
`;

const HeroSection = styled.section`
  position: relative;
  z-index: 1;
  overflow: hidden;
  background: linear-gradient(165deg, #149ce6 0%, #22b3f5 52%, #188ee0 100%);
  border-radius: 0 0 28px 28px;
  padding: 16px 14px 14px;
  color: #0f172a;
  box-shadow:
    0 16px 36px rgba(20, 156, 230, 0.28),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.55);
`;

const HalftoneOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.2;
  background-image: radial-gradient(rgba(255, 255, 255, 0.9) 1.4px, transparent 1.4px);
  background-size: 9px 9px;
  mask-image: linear-gradient(125deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.15) 55%, rgba(0, 0, 0, 0.8) 100%);
  -webkit-mask-image: linear-gradient(125deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.15) 55%, rgba(0, 0, 0, 0.8) 100%);
`;

const TopRow = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
`;

const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

const ChatCsPill = styled(Link)`
  ${liquidGlassPill}
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border-radius: 999px;
  color: #0f172a;
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 700;
`;

const MenuCircleBtn = styled.button`
  ${liquidGlassPill}
  width: 36px;
  height: 36px;
  border-radius: 999px;
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const SearchBox = styled.form`
  position: relative;
  z-index: 2;
  margin-top: 12px;
  height: 46px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(22px) saturate(200%);
  -webkit-backdrop-filter: blur(22px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.92);
  border-radius: 16px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow:
    0 10px 24px rgba(15, 23, 42, 0.12),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.96);
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
  &::placeholder {
    color: #64748b;
  }
`;

const PromoRibbonLink = styled(Link)`
  position: relative;
  z-index: 2;
  display: block;
  margin: 12px 0 0;
  text-decoration: none;
  overflow: hidden;
  border-radius: 20px;
  background: linear-gradient(
    120deg,
    rgba(91, 16, 158, 0.82) 0%,
    rgba(124, 29, 201, 0.74) 50%,
    rgba(79, 70, 229, 0.82) 100%
  );
  backdrop-filter: blur(20px) saturate(200%);
  -webkit-backdrop-filter: blur(20px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.42);
  padding: 18px 16px 18px;
  box-shadow:
    0 14px 30px rgba(46, 16, 101, 0.3),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.48),
    inset 0 -1px 0 rgba(255, 255, 255, 0.18);
`;

const PromoInner = styled.div`
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 10px;
`;

const SlantedBlueBadge = styled.div`
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.94) 0%, rgba(29, 78, 216, 0.9) 100%);
  border: 1px solid rgba(255, 255, 255, 0.45);
  color: #ffffff;
  font-size: 11px;
  font-weight: 900;
  line-height: 1.2;
  text-align: center;
  padding: 5px 10px;
  border-radius: 8px;
  transform: rotate(-3deg);
  white-space: pre-line;
  box-shadow:
    0 6px 14px rgba(15, 23, 42, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
`;

const TiltedLimeBox = styled.div`
  margin-top: -3px;
  background: linear-gradient(135deg, #8ee81c 0%, #6fc511 100%);
  border: 1px solid rgba(255, 255, 255, 0.55);
  color: #ffffff;
  font-size: 32px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -1px;
  text-align: center;
  padding: 6px 12px;
  border-radius: 10px;
  transform: rotate(-2deg);
  box-shadow:
    0 8px 18px rgba(15, 23, 42, 0.28),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.65);
`;

const VerticalDivider = styled.div`
  width: 2.5px;
  height: 90px;
  background: linear-gradient(180deg, rgba(142, 232, 28, 0.4) 0%, #84dd18 50%, rgba(142, 232, 28, 0.4) 100%);
  border-radius: 999px;
  transform: rotate(3deg);
`;

const PaginationWrap = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  margin-top: 10px;
`;

const PaginationRow = styled.div`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 999px;
  padding: 4px 10px;
`;

const DotButton = styled.button<{ $active: boolean }>`
  width: 7px;
  height: 7px;
  padding: 0;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  background: ${(p) => (p.$active ? '#2563EB' : 'rgba(255, 255, 255, 0.72)')};
  transition: transform 0.15s ease, background 0.15s ease;
  transform: ${(p) => (p.$active ? 'scale(1.2)' : 'scale(1)')};
`;

const ContentSection = styled.div`
  position: relative;
  z-index: 1;
  padding: 18px 14px 12px;
`;

const SectionTitle = styled.h2`
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.3px;
`;

const FourColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
`;

const SpecialCardLink = styled(Link)`
  position: relative;
  aspect-ratio: 0.92;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  display: block;
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow:
    0 8px 20px rgba(15, 23, 42, 0.09),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.9);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  &:hover {
    transform: translateY(-2px);
    box-shadow:
      0 12px 26px rgba(29, 99, 237, 0.14),
      inset 0 1.5px 0 rgba(255, 255, 255, 0.95);
  }
`;

const CardImg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const SpecialScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.82) 0%,
    rgba(255, 255, 255, 0.52) 42%,
    rgba(255, 255, 255, 0) 74%
  );
  padding: 6px 4px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  text-align: center;
`;

const SpecialTitleBadge = styled.span`
  font-size: 10.2px;
  font-weight: 800;
  line-height: 1.16;
  color: #0f172a;
  white-space: pre-line;
  padding: 2px 4px;
  border-radius: 8px;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
`;

const CardTitle = styled.span`
  font-size: 10.8px;
  font-weight: 800;
  line-height: 1.16;
  color: #0f172a;
  white-space: pre-line;
`;

const CategoryTileLink = styled(Link, {
  shouldForwardProp: (prop) => prop !== '$isBlue' && prop !== '$isFeatured',
})<{ $isBlue?: boolean; $isFeatured?: boolean }>`
  position: relative;
  aspect-ratio: 0.72;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 8px 5px 7px;
  background: ${(p) =>
    p.$isFeatured
      ? 'linear-gradient(180deg, rgba(71, 190, 247, 0.72) 0%, rgba(140, 224, 255, 0.52) 100%)'
      : p.$isBlue
        ? 'rgba(199, 234, 254, 0.56)'
        : 'rgba(246, 229, 212, 0.58)'};
  backdrop-filter: blur(18px) saturate(190%);
  -webkit-backdrop-filter: blur(18px) saturate(190%);
  border: 1px solid rgba(255, 255, 255, 0.88);
  box-shadow:
    0 8px 20px rgba(15, 23, 42, 0.08),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.94);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  &:hover {
    transform: translateY(-2px);
    box-shadow:
      0 12px 24px rgba(29, 99, 237, 0.14),
      inset 0 1.5px 0 rgba(255, 255, 255, 0.98);
  }
`;

const CategoryVisualBox = styled.div`
  width: 84%;
  aspect-ratio: 1;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.42);
  border: 1px solid rgba(255, 255, 255, 0.75);
  box-shadow:
    0 6px 14px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.85);
`;

const InstallBannerWrap = styled.div`
  position: fixed;
  bottom: 82px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 24px);
  max-width: 456px;
  z-index: 85;
`;

const InstallBannerCard = styled.div`
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(224, 242, 254, 0.78) 0%,
    rgba(255, 255, 255, 0.64) 100%
  );
  backdrop-filter: blur(26px) saturate(210%);
  -webkit-backdrop-filter: blur(26px) saturate(210%);
  border: 1px solid rgba(255, 255, 255, 0.92);
  border-radius: 20px;
  padding: 9px 11px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow:
    0 14px 32px rgba(15, 23, 42, 0.14),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.96);
`;

const CloseInstallBtn = styled.button`
  ${liquidGlassPill}
  position: absolute;
  top: -10px;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  color: #475569;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const InstallBtn = styled.button`
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 12px;
  padding: 9px 16px;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow:
    0 6px 16px rgba(37, 99, 235, 0.3),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.48);
`;

const ToastSheet = styled.div`
  position: fixed;
  bottom: 156px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 28px);
  max-width: 440px;
  background: rgba(15, 23, 42, 0.84);
  backdrop-filter: blur(22px) saturate(180%);
  -webkit-backdrop-filter: blur(22px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #ffffff;
  border-radius: 16px;
  padding: 12px 14px;
  z-index: 95;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.28);
`;

function SafePhoto({
  src,
  alt,
  fallbackEmoji,
  style,
}: {
  src: string;
  alt: string;
  fallbackEmoji: string;
  style?: React.CSSProperties;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        style={{
          fontSize: 32,
          lineHeight: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
        }}
      >
        {fallbackEmoji}
      </span>
    );
  }

  return (
    <CardImg
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      style={style}
    />
  );
}

const BLUE_TILE_IDS = new Set([
  'produk-terbaru',
  'astro-cafe',
  'astro-goods',
  'astro-basics',
  'astro-bakery',
]);

const HOME_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'sayur', label: 'Sayur' },
  { id: 'buah', label: 'Buah' },
  { id: 'daging', label: 'Daging' },
  { id: 'siap-saji', label: 'Siap Saji' },
  { id: 'camilan', label: 'Camilan' },
] as const;

const FilterStrip = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
  margin-bottom: 12px;
`;

const HomeFilterPill = styled('button', {
  shouldForwardProp: (prop) => prop !== '$active',
})<{ $active?: boolean }>`
  ${liquidGlassPill}
  white-space: nowrap;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  color: ${(p) => (p.$active ? '#FFFFFF' : '#0F172A')};
  background: ${(p) =>
    p.$active
      ? 'linear-gradient(135deg, #1D63ED 0%, #3B82F6 100%)'
      : 'rgba(255, 255, 255, 0.68)'};
  border: 1px solid ${(p) => (p.$active ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.9)')};
`;

const HomeProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
`;

const FloatingCartBar = styled.div`
  position: fixed;
  bottom: 82px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 24px);
  max-width: 456px;
  z-index: 86;
`;

const FloatingCartInner = styled.div`
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.84) 0%,
    rgba(224, 242, 254, 0.78) 100%
  );
  backdrop-filter: blur(26px) saturate(210%);
  -webkit-backdrop-filter: blur(26px) saturate(210%);
  border: 1px solid rgba(255, 255, 255, 0.94);
  border-radius: 20px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-shadow:
    0 14px 32px rgba(15, 23, 42, 0.16),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.96);
`;

const CheckoutCtaLink = styled(Link)`
  background: linear-gradient(135deg, #1d63ed 0%, #2563eb 100%);
  color: #ffffff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 14px;
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  box-shadow:
    0 6px 16px rgba(29, 99, 237, 0.3),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.48);
`;

export default function HomePage() {
  const router = useRouter();
  const { products, cart } = useApp();
  const [query, setQuery] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(true);
  const [showInstallToast, setShowInstallToast] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const prod = products.find((p) => p.id === item.productId);
    return sum + (prod && prod.inStock ? prod.price * item.quantity : 0);
  }, 0);

  const visibleProducts = products
    .filter((p) => p.inStock && (selectedFilter === 'all' || p.category === selectedFilter))
    .slice(0, 8);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const slide = PROMO_SLIDES[activeSlide];

  return (
    <PageWrapper>
      {/* Ambient Color Orbs refracted by Liquid Glass cards */}
      <AmbientOrb
        style={{
          width: 220,
          height: 220,
          top: 320,
          left: -50,
          background: 'rgba(56, 189, 248, 0.28)',
        }}
      />
      <AmbientOrb
        style={{
          width: 240,
          height: 240,
          top: 460,
          right: -60,
          background: 'rgba(167, 139, 250, 0.26)',
        }}
      />
      <AmbientOrb
        style={{
          width: 240,
          height: 240,
          bottom: 120,
          left: -40,
          background: 'rgba(251, 191, 36, 0.2)',
        }}
      />
      <AmbientOrb
        style={{
          width: 210,
          height: 210,
          bottom: 40,
          right: -30,
          background: 'rgba(45, 212, 191, 0.22)',
        }}
      />

      {/* Hero Cyan Header + Liquid Glass Search + Liquid Glass Promo Ribbon */}
      <HeroSection>
        <HalftoneOverlay />

        {/* Geometric Accents */}
        <svg
          width="110"
          height="90"
          viewBox="0 0 110 90"
          fill="none"
          aria-hidden="true"
          style={{ position: 'absolute', top: -18, left: -14, pointerEvents: 'none', zIndex: 1, opacity: 0.9 }}
        >
          <path d="M18 0L58 46L0 68L18 0Z" fill="#89D317" />
          <path d="M52 -6L92 14L38 22L52 -6Z" fill="#FF5D2A" />
        </svg>

        <svg
          width="120"
          height="110"
          viewBox="0 0 120 110"
          fill="none"
          aria-hidden="true"
          style={{ position: 'absolute', top: 14, right: -22, pointerEvents: 'none', zIndex: 1, opacity: 0.9 }}
        >
          <path d="M64 10L98 62L30 76L64 10Z" fill="#89D317" />
          <path d="M92 38L120 12L118 70L92 38Z" fill="#FF5D2A" />
        </svg>

        <svg
          width="96"
          height="64"
          viewBox="0 0 96 64"
          fill="none"
          aria-hidden="true"
          style={{ position: 'absolute', bottom: -8, right: -8, pointerEvents: 'none', zIndex: 1, opacity: 0.9 }}
        >
          <path d="M40 64L84 10L96 64H40Z" fill="#89D317" />
        </svg>

        <TopRow>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#0F172A' }}>Tiba dalam</div>
            <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.08, color: '#0F172A' }}>
              15 Menit
            </div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#0F172A', marginTop: 3 }}>
              Buka 24 jam &amp; tersedia &gt;15.000 produk
            </div>
          </div>

          <ActionGroup>
            <ChatCsPill href="/help">
              <Headset size={15} /> Chat CS
            </ChatCsPill>
            <MenuCircleBtn
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
            >
              <Menu size={18} />
            </MenuCircleBtn>
          </ActionGroup>
        </TopRow>

        <SearchBox onSubmit={handleSearch}>
          <Search size={19} color="#334155" />
          <SearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari produk disini"
            aria-label="Cari produk disini"
          />
        </SearchBox>

        <PromoRibbonLink
          href={slide.href}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 8,
              bottom: 6,
              color: 'rgba(255,255,255,0.88)',
              fontSize: 24,
              fontWeight: 900,
              transform: 'rotate(20deg)',
              lineHeight: 1,
            }}
          >
            ×
          </span>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: 10,
              bottom: 10,
              color: 'rgba(255,255,255,0.88)',
              fontSize: 22,
              fontWeight: 900,
              transform: 'rotate(14deg)',
              lineHeight: 1,
            }}
          >
            +
          </span>

          <PromoInner>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <SlantedBlueBadge>{slide.topBadge}</SlantedBlueBadge>
              <TiltedLimeBox>{slide.leftHighlight}</TiltedLimeBox>
            </div>

            <VerticalDivider />

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: '#FFFFFF',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 900,
                  lineHeight: 1.02,
                  fontStyle: 'italic',
                  whiteSpace: 'pre-line',
                  letterSpacing: '-0.3px',
                }}
              >
                {slide.rightTitle}
              </div>
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  lineHeight: 0.95,
                  fontStyle: 'italic',
                  marginTop: 2,
                  letterSpacing: '-1.5px',
                }}
              >
                {slide.rightBig}
              </div>
            </div>
          </PromoInner>
        </PromoRibbonLink>

        <PaginationWrap>
          <PaginationRow role="tablist" aria-label="Pilih slide promo">
            {PROMO_SLIDES.map((item, idx) => (
              <DotButton
                key={item.id}
                type="button"
                $active={idx === activeSlide}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => {
                  setPaused(true);
                  setActiveSlide(idx);
                }}
              />
            ))}
          </PaginationRow>
        </PaginationWrap>
      </HeroSection>

      {/* Main Content Area with Liquid Glass Cards */}
      <ContentSection>
        <SectionTitle>Spesial di Astro</SectionTitle>
        <FourColGrid>
          {SPECIAL_CARDS.map((card) => (
            <SpecialCardLink
              key={card.id}
              href={card.href}
              style={{ background: card.bgGradient }}
            >
              <SafePhoto
                src={card.imageUrl}
                alt={card.title.replace('\n', ' ')}
                fallbackEmoji={card.fallbackEmoji}
              />
              <SpecialScrim>
                <SpecialTitleBadge>{card.title}</SpecialTitleBadge>
              </SpecialScrim>
            </SpecialCardLink>
          ))}
        </FourColGrid>

        <SectionTitle style={{ marginTop: 22 }}>Semua Kategori</SectionTitle>
        <FourColGrid>
          {CATEGORY_TILES.map((cat) => (
            <CategoryTileLink
              key={cat.id}
              href={cat.href}
              $isBlue={BLUE_TILE_IDS.has(cat.id)}
              $isFeatured={cat.isFeaturedBlue}
            >
              <CardTitle style={{ textAlign: 'center', fontSize: 10.8 }}>{cat.title}</CardTitle>
              <CategoryVisualBox>
                <SafePhoto
                  src={cat.imageUrl}
                  alt={cat.title.replace('\n', ' ')}
                  fallbackEmoji={cat.fallbackEmoji}
                  style={{ position: 'static', borderRadius: 10 }}
                />
              </CategoryVisualBox>
            </CategoryTileLink>
          ))}
        </FourColGrid>

        {/* Interactive Product Catalog right on Home */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 24,
            marginBottom: 12,
          }}
        >
          <SectionTitle style={{ margin: 0 }}>Pilihan Terlaris</SectionTitle>
          <Link
            href="/search"
            style={{
              fontSize: 12.5,
              fontWeight: 700,
              color: '#1D63ED',
              textDecoration: 'none',
            }}
          >
            Lihat semua
          </Link>
        </div>

        <FilterStrip className="hide-scrollbar">
          {HOME_FILTERS.map((f) => (
            <HomeFilterPill
              key={f.id}
              type="button"
              $active={selectedFilter === f.id}
              onClick={() => setSelectedFilter(f.id)}
            >
              {f.label}
            </HomeFilterPill>
          ))}
        </FilterStrip>

        <HomeProductGrid>
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </HomeProductGrid>
      </ContentSection>

      {/* Floating Cart Summary Bar (when cart has items) OR Install Promo Banner */}
      {totalItems > 0 ? (
        <FloatingCartBar>
          <FloatingCartInner>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'rgba(29, 99, 237, 0.14)',
                  border: '1px solid rgba(255, 255, 255, 0.85)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ShoppingBag size={19} color="#1D63ED" />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11.5, color: '#475569', fontWeight: 700 }}>
                  {totalItems} Item di Keranjang
                </div>
                <div style={{ fontSize: 15, color: '#0F172A', fontWeight: 900 }}>
                  Rp{cartSubtotal.toLocaleString('id-ID')}
                </div>
              </div>
            </div>

            <CheckoutCtaLink href="/cart">
              Lanjut Bayar <ArrowRight size={15} />
            </CheckoutCtaLink>
          </FloatingCartInner>
        </FloatingCartBar>
      ) : (
        showInstallBanner && (
          <InstallBannerWrap>
          <InstallBannerCard>
            <CloseInstallBtn
              type="button"
              aria-label="Tutup banner install"
              onClick={() => setShowInstallBanner(false)}
            >
              <X size={14} />
            </CloseInstallBtn>

            <div
              style={{
                width: 46,
                height: 44,
                borderRadius: 12,
                background: 'rgba(255, 255, 255, 0.72)',
                border: '1px solid rgba(255, 255, 255, 0.9)',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.95)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                flexShrink: 0,
              }}
            >
              🛍️
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11.5, color: '#334155', fontWeight: 600, lineHeight: 1.2 }}>
                Dapatkan promo spesial
              </div>
              <div
                style={{
                  fontSize: 12.5,
                  color: '#0F172A',
                  fontWeight: 800,
                  lineHeight: 1.25,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                Voucher s.d 100rb &amp; Gratis Ongkir
              </div>
              <div style={{ fontSize: 11, color: '#475569', fontWeight: 600, lineHeight: 1.2 }}>
                Hanya di Aplikasi Astro!
              </div>
            </div>

            <InstallBtn
              type="button"
              onClick={() => {
                setShowInstallToast(true);
                setTimeout(() => setShowInstallToast(false), 3500);
              }}
            >
              Install
            </InstallBtn>
          </InstallBannerCard>
        </InstallBannerWrap>
        )
      )}

      {showInstallToast && (
        <ToastSheet role="status">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Smartphone size={18} color="#60A5FA" />
            <div style={{ fontSize: 12.5, lineHeight: 1.35 }}>
              <strong>Aplikasi Astro siap dipasang!</strong> Tambahkan ke Home Screen browser atau buka App Store / Play Store.
            </div>
          </div>
          <CheckCircle2 size={18} color="#34D399" style={{ flexShrink: 0 }} />
        </ToastSheet>
      )}

      <MobileMenuDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </PageWrapper>
  );
}
