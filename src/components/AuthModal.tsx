'use client';

import React, { useState } from 'react';
import styled from '@emotion/styled';
import { X, Sparkles, UserCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { glassModal, glassPrimaryBtn } from '@/lib/glassStyles';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.42);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const ModalCard = styled.div`
  ${glassModal}
  border-radius: 24px;
  max-width: 440px;
  width: 100%;
  padding: 24px;
  position: relative;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 999px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #475569;
`;

const DemoBtn = styled.button`
  ${glassPrimaryBtn}
  width: 100%;
  color: #ffffff;
  border-radius: 14px;
  padding: 13px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
`;

const Input = styled.input`
  width: 100%;
  padding: 11px 14px;
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(203, 213, 225, 0.85);
  border-radius: 12px;
  font-size: 14px;
  margin-bottom: 10px;
  box-sizing: border-box;
`;

const SubmitBtn = styled.button`
  width: 100%;
  background: rgba(255, 212, 0, 0.92);
  color: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 14px;
  padding: 12px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.1);
`;

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, loginAsDinda, registerMember } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMember(name, email, phone);
  };

  return (
    <Overlay onClick={() => setAuthModalOpen(false)}>
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <CloseBtn onClick={() => setAuthModalOpen(false)} aria-label="Tutup">
          <X size={18} />
        </CloseBtn>
        <div style={{ marginBottom: 14 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(239, 246, 255, 0.85)',
              border: '1px solid rgba(191, 219, 254, 0.8)',
              color: '#1A43BF',
              fontSize: 12,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            <Sparkles size={13} /> Masuk / Daftar Member Astro
          </span>
          <h2 style={{ margin: '10px 0 4px', fontSize: 20, color: '#0F172A' }}>
            Lanjutkan Belanja 15 Menit
          </h2>
          <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>
            Masuk untuk checkout, melacak kurir real-time, mengumpulkan poin, dan klaim garansi refund.
          </p>
        </div>

        <DemoBtn type="button" onClick={loginAsDinda}>
          <UserCheck size={17} /> Masuk 1-Klik sebagai Dinda (Demo Persona)
        </DemoBtn>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            margin: '10px 0 14px',
            color: '#64748B',
            fontSize: 12,
          }}
        >
          <div style={{ flex: 1, height: 1, background: 'rgba(148, 163, 184, 0.4)' }} />
          <span>atau daftar akun baru</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(148, 163, 184, 0.4)' }} />
        </div>

        <form onSubmit={handleSubmit}>
          <Input
            placeholder="Nama Lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            type="email"
            placeholder="Email (misal: nama@email.com)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            placeholder="Nomor WhatsApp (misal: 0812xxxx)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <SubmitBtn type="submit">Daftar &amp; Dapat 15.000 Poin</SubmitBtn>
        </form>
      </ModalCard>
    </Overlay>
  );
}
