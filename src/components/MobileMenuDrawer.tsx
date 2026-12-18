'use client';

import React from 'react';
import Link from 'next/link';
import styled from '@emotion/styled';
import {
  X,
  MapPin,
  Home,
  Search,
  ShoppingCart,
  FileText,
  Award,
  Headset,
  User as UserIcon,
  LogIn,
  Clock,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SERVICE_AREAS } from '@/data/mockData';

interface MobileMenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 120;
  display: flex;
  justify-content: center;
`;

const Frame = styled.div`
  width: 100%;
  max-width: 480px;
  height: 100%;
  display: flex;
  justify-content: flex-end;
  pointer-events: none;
`;

const DrawerPanel = styled.aside`
  pointer-events: auto;
  width: 84%;
  max-width: 340px;
  height: 100%;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.78) 0%, rgba(240, 248, 255, 0.68) 100%);
  backdrop-filter: blur(32px) saturate(210%);
  -webkit-backdrop-filter: blur(32px) saturate(210%);
  border-left: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    -14px 0 40px rgba(15, 23, 42, 0.18),
    inset 1px 0 0 rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;

const DrawerHeader = styled.div`
  background: linear-gradient(135deg, rgba(22, 158, 232, 0.92) 0%, rgba(29, 99, 237, 0.9) 100%);
  backdrop-filter: blur(16px);
  color: #ffffff;
  padding: 20px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45);
`;

const CloseBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: rgba(255, 255, 255, 0.24);
  backdrop-filter: blur(10px);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const Section = styled.div`
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.7);
`;

const AreaSelect = styled.select`
  width: 100%;
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.68);
  backdrop-filter: blur(12px);
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
  outline: none;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95);
`;

const MenuList = styled.nav`
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const MenuLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border-radius: 14px;
  text-decoration: none;
  color: #0f172a;
  font-size: 14px;
  font-weight: 700;
  border: 1px solid transparent;
  transition: all 0.16s ease;
  &:hover {
    background: rgba(255, 255, 255, 0.68);
    border-color: rgba(255, 255, 255, 0.9);
    box-shadow:
      0 4px 12px rgba(15, 23, 42, 0.06),
      inset 0 1px 0 rgba(255, 255, 255, 0.9);
  }
`;

const AuthButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  background: linear-gradient(135deg, #1d63ed 0%, #3b82f6 100%);
  color: #ffffff;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  box-shadow:
    0 8px 20px rgba(29, 99, 237, 0.28),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.45);
`;

export default function MobileMenuDrawer({ open, onClose }: MobileMenuDrawerProps) {
  const { selectedArea, setSelectedAreaById, user, setAuthModalOpen, cart } = useApp();

  if (!open) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Backdrop onClick={onClose}>
      <Frame>
        <DrawerPanel onClick={(e) => e.stopPropagation()}>
          <DrawerHeader>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: '-0.4px' }}>ASTRO</div>
              <div style={{ fontSize: 11.5, opacity: 0.92, display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <Clock size={12} /> 15 Menit Sampai • 24 Jam
              </div>
            </div>
            <CloseBtn type="button" onClick={onClose} aria-label="Tutup menu">
              <X size={18} />
            </CloseBtn>
          </DrawerHeader>

          <Section>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: '#475569' }}>
              <MapPin size={14} color="#1D63ED" /> Area Layanan Pengiriman
            </div>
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
          </Section>

          <MenuList>
            <MenuLink href="/" onClick={onClose}>
              <Home size={18} color="#1D63ED" /> Beranda
            </MenuLink>
            <MenuLink href="/search" onClick={onClose}>
              <Search size={18} color="#1D63ED" /> Cari &amp; Rekomendasi AI
            </MenuLink>
            <MenuLink href="/cart" onClick={onClose}>
              <ShoppingCart size={18} color="#1D63ED" /> Keranjang {totalItems > 0 ? `(${totalItems})` : ''}
            </MenuLink>
            <MenuLink href="/tracking" onClick={onClose}>
              <FileText size={18} color="#1D63ED" /> Lacak Pesanan
            </MenuLink>
            <MenuLink href="/rewards" onClick={onClose}>
              <Award size={18} color="#1D63ED" /> Misi &amp; Rewards
            </MenuLink>
            <MenuLink href="/help" onClick={onClose}>
              <Headset size={18} color="#1D63ED" /> Chat CS &amp; Bantuan
            </MenuLink>
            <MenuLink href="/account" onClick={onClose}>
              <UserIcon size={18} color="#1D63ED" /> {user.isLoggedIn ? `Akun (${user.name.split(' ')[0]})` : 'Akun Saya'}
            </MenuLink>
          </MenuList>

          {!user.isLoggedIn && (
            <div style={{ padding: 16, borderTop: '1px solid rgba(255, 255, 255, 0.7)' }}>
              <AuthButton
                type="button"
                onClick={() => {
                  onClose();
                  setAuthModalOpen(true);
                }}
              >
                <LogIn size={16} /> Masuk / Daftar
              </AuthButton>
            </div>
          )}
        </DrawerPanel>
      </Frame>
    </Backdrop>
  );
}
