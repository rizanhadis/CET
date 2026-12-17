'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styled from '@emotion/styled';
import {
  Search,
  ShoppingCart,
  MapPin,
  Clock,
  Award,
  MessageCircleQuestion,
  Truck,
  User as UserIcon,
  Home,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SERVICE_AREAS } from '@/data/mockData';

const Header = styled.header`
  background: rgba(23, 58, 168, 0.72);
  backdrop-filter: blur(24px) saturate(190%);
  -webkit-backdrop-filter: blur(24px) saturate(190%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.28);
  color: #ffffff;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.14);
`;

const TopStrip = styled.div`
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.65);
  color: #0f172a;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`;

const HeaderInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`;

const BrandLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: #ffffff;
  font-weight: 900;
  font-size: 20px;
  letter-spacing: -0.5px;
`;

const AreaSelect = styled.select`
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.36);
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  max-width: 210px;
  option {
    color: #0f172a;
  }
`;

const SearchForm = styled.form`
  flex: 1;
  min-width: 220px;
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 999px;
  padding: 4px 6px 4px 14px;
  gap: 8px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95);
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 13.5px;
  color: #0f172a;
  background: transparent;
`;

const SearchBtn = styled.button`
  background: linear-gradient(135deg, rgba(26, 67, 191, 0.95) 0%, rgba(37, 99, 235, 0.9) 100%);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
`;

const NavLinks = styled.nav`
  display: none;
  @media (min-width: 900px) {
    display: flex;
    align-items: center;
    gap: 6px;
  }
`;

const NavItem = styled(Link, {
  shouldForwardProp: (prop) => prop !== '$active',
})<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 999px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  color: ${(p) => (p.$active ? '#0F172A' : '#FFFFFF')};
  background: ${(p) => (p.$active ? 'rgba(255, 212, 0, 0.92)' : 'rgba(255, 255, 255, 0.08)')};
  border: 1px solid ${(p) => (p.$active ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.16)')};
  backdrop-filter: blur(10px);
  transition: background 0.15s ease;
  &:hover {
    background: ${(p) => (p.$active ? 'rgba(255, 212, 0, 0.98)' : 'rgba(255, 255, 255, 0.22)')};
  }
`;

const CartBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 212, 0, 0.92);
  backdrop-filter: blur(12px);
  color: #0f172a;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.75);
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.14);
  text-decoration: none;
  font-weight: 800;
  font-size: 13px;
`;

const MobileBottomNav = styled.nav`
  position: fixed;
  bottom: 12px;
  left: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.74);
  backdrop-filter: blur(24px) saturate(190%);
  -webkit-backdrop-filter: blur(24px) saturate(190%);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 24px;
  box-shadow:
    0 14px 34px rgba(15, 23, 42, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
  display: flex;
  justify-content: space-around;
  padding: 8px 6px;
  z-index: 99;
  @media (min-width: 900px) {
    display: none;
  }
`;

const MobileNavItem = styled(Link, {
  shouldForwardProp: (prop) => prop !== '$active',
})<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-decoration: none;
  font-size: 10.5px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 14px;
  background: ${(p) => (p.$active ? 'rgba(26, 67, 191, 0.12)' : 'transparent')};
  color: ${(p) => (p.$active ? '#1A43BF' : '#475569')};
`;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, selectedArea, setSelectedAreaById, user, setAuthModalOpen } = useApp();
  const [query, setQuery] = useState('');

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <Header>
        <TopStrip>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#1A43BF' }}>
            <Clock size={13} /> Pengiriman Kilat 15 Menit • Buka 24 Jam
          </span>
          <span style={{ color: '#94A3B8' }}>•</span>
          <span>15.000+ Produk Segar &amp; Harian</span>
          <span style={{ color: '#94A3B8' }}>•</span>
          <span style={{ color: '#047857' }}>Garansi Segar &amp; Refund Transparan</span>
        </TopStrip>
        <HeaderInner>
          <BrandLink href="/">
            <span
              style={{
                background: 'rgba(255, 212, 0, 0.95)',
                color: '#1A43BF',
                width: 30,
                height: 30,
                borderRadius: 10,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
              }}
            >
              A
            </span>
            <span>ASTRO</span>
          </BrandLink>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={15} color="#FFD400" />
            <AreaSelect
              aria-label="Pilih Area Layanan"
              value={selectedArea.id}
              onChange={(e) => setSelectedAreaById(e.target.value)}
            >
              {SERVICE_AREAS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}
                </option>
              ))}
            </AreaSelect>
          </div>

          <SearchForm onSubmit={handleSearch}>
            <Search size={16} color="#475569" />
            <SearchInput
              placeholder='Cari kebutuhan, misal "bahan sup ayam"...'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <SearchBtn type="submit">Cari AI</SearchBtn>
          </SearchForm>

          <NavLinks>
            <NavItem href="/search" $active={pathname.startsWith('/search')}>
              Cari &amp; Kategori
            </NavItem>
            <NavItem href="/tracking" $active={pathname.startsWith('/tracking')}>
              <Truck size={14} /> Lacak
            </NavItem>
            <NavItem href="/help" $active={pathname.startsWith('/help')}>
              <MessageCircleQuestion size={14} /> Bantuan
            </NavItem>
            <NavItem href="/rewards" $active={pathname.startsWith('/rewards')}>
              <Award size={14} /> Rewards
            </NavItem>
            {user.isLoggedIn ? (
              <NavItem href="/account" $active={pathname.startsWith('/account')}>
                <UserIcon size={14} /> {user.name.split(' ')[0]}
              </NavItem>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  backdropFilter: 'blur(10px)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.38)',
                  borderRadius: 999,
                  padding: '7px 12px',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Masuk
              </button>
            )}
          </NavLinks>

          <CartBtn href="/cart">
            <ShoppingCart size={16} />
            <span>{totalItems}</span>
          </CartBtn>
        </HeaderInner>
      </Header>

      <MobileBottomNav>
        <MobileNavItem href="/" $active={pathname === '/'}>
          <Home size={19} /> Beranda
        </MobileNavItem>
        <MobileNavItem href="/search" $active={pathname.startsWith('/search')}>
          <Search size={19} /> Cari AI
        </MobileNavItem>
        <MobileNavItem href="/cart" $active={pathname.startsWith('/cart')}>
          <ShoppingCart size={19} /> Keranjang ({totalItems})
        </MobileNavItem>
        <MobileNavItem href="/tracking" $active={pathname.startsWith('/tracking')}>
          <Truck size={19} /> Lacak
        </MobileNavItem>
        <MobileNavItem href="/rewards" $active={pathname.startsWith('/rewards')}>
          <Award size={19} /> Rewards
        </MobileNavItem>
        <MobileNavItem href="/account" $active={pathname.startsWith('/account')}>
          <UserIcon size={19} /> Akun
        </MobileNavItem>
      </MobileBottomNav>
    </>
  );
}
