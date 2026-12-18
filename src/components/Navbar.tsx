'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styled from '@emotion/styled';
import {
  ArrowLeft,
  Home,
  ShoppingCart,
  FileText,
  User as UserIcon,
  Headset,
  Menu,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { liquidGlassDock, liquidGlassPill } from '@/lib/glassStyles';
import MobileMenuDrawer from '@/components/MobileMenuDrawer';

const SubTopBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 80;
  height: 56px;
  background: rgba(255, 255, 255, 0.64);
  backdrop-filter: blur(24px) saturate(195%);
  -webkit-backdrop-filter: blur(24px) saturate(195%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow:
    0 6px 20px rgba(15, 23, 42, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`;

const IconBtn = styled.button`
  ${liquidGlassPill}
  width: 36px;
  height: 36px;
  border-radius: 999px;
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
`;

const PageTitle = styled.div`
  font-size: 16px;
  font-weight: 800;
  color: #0f172a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

const CsPill = styled(Link)`
  ${liquidGlassPill}
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 999px;
  color: #0f172a;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
`;

const BottomNav = styled.nav`
  ${liquidGlassDock}
  position: fixed;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 24px);
  max-width: 456px;
  height: 62px;
  border-radius: 999px;
  z-index: 90;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
  padding: 0 6px;
`;

const BottomTab = styled(Link, {
  shouldForwardProp: (prop) => prop !== '$active',
})<{ $active?: boolean }>`
  height: 44px;
  width: 64px;
  margin: 0 auto;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  text-decoration: none;
  color: ${(p) => (p.$active ? '#1D63ED' : '#64748B')};
  background: ${(p) =>
    p.$active
      ? 'linear-gradient(135deg, rgba(29, 99, 237, 0.16) 0%, rgba(56, 189, 248, 0.24) 100%)'
      : 'transparent'};
  border: ${(p) => (p.$active ? '1px solid rgba(255, 255, 255, 0.85)' : '1px solid transparent')};
  box-shadow: ${(p) =>
    p.$active
      ? 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 4px 12px rgba(29, 99, 237, 0.14)'
      : 'none'};
  transition: all 0.2s ease;
`;

const CartBadge = styled.span`
  position: absolute;
  top: 4px;
  right: 12px;
  min-width: 17px;
  height: 17px;
  padding: 0 5px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ef4444 0%, #f97316 100%);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 6px rgba(239, 68, 68, 0.35);
`;

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/search')) return 'Cari Produk';
  if (pathname.startsWith('/cart')) return 'Keranjang';
  if (pathname.startsWith('/tracking')) return 'Pesanan';
  if (pathname.startsWith('/help')) return 'Chat CS';
  if (pathname.startsWith('/rewards')) return 'Rewards';
  if (pathname.startsWith('/account')) return 'Akun';
  if (pathname.startsWith('/product')) return 'Detail Produk';
  return 'ASTRO';
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isHome = pathname === '/';
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {!isHome && (
        <SubTopBar>
          <LeftGroup>
            <IconBtn type="button" onClick={() => router.back()} aria-label="Kembali">
              <ArrowLeft size={18} />
            </IconBtn>
            <PageTitle>{getPageTitle(pathname)}</PageTitle>
          </LeftGroup>

          <RightGroup>
            <CsPill href="/help">
              <Headset size={14} /> Chat CS
            </CsPill>
            <IconBtn type="button" onClick={() => setDrawerOpen(true)} aria-label="Buka menu">
              <Menu size={18} />
            </IconBtn>
          </RightGroup>
        </SubTopBar>
      )}

      <BottomNav aria-label="Navigasi Utama">
        <BottomTab href="/" $active={isHome} aria-label="Beranda">
          <Home size={22} strokeWidth={isHome ? 2.4 : 2} fill={isHome ? '#1D63ED' : 'none'} />
        </BottomTab>

        <BottomTab
          href="/cart"
          $active={pathname.startsWith('/cart')}
          aria-label="Keranjang"
        >
          <ShoppingCart size={22} strokeWidth={pathname.startsWith('/cart') ? 2.4 : 2} />
          {totalItems > 0 && <CartBadge>{totalItems}</CartBadge>}
        </BottomTab>

        <BottomTab
          href="/tracking"
          $active={pathname.startsWith('/tracking')}
          aria-label="Pesanan"
        >
          <FileText size={22} strokeWidth={pathname.startsWith('/tracking') ? 2.4 : 2} />
        </BottomTab>

        <BottomTab
          href="/account"
          $active={pathname.startsWith('/account') || pathname.startsWith('/rewards')}
          aria-label="Akun"
        >
          <UserIcon
            size={22}
            strokeWidth={pathname.startsWith('/account') || pathname.startsWith('/rewards') ? 2.4 : 2}
          />
        </BottomTab>
      </BottomNav>

      <MobileMenuDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
