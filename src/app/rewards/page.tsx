'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styled from '@emotion/styled';
import { Award, Sparkles, CheckCircle2, Ticket, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { glassCard, glassCardHover, glassHero } from '@/lib/glassStyles';

const Container = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 20px 16px;
`;

const HeroBanner = styled.div`
  ${glassHero}
  color: #ffffff;
  border-radius: 24px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 14px;
  margin-bottom: 28px;
`;

const Card = styled.div`
  ${glassCard}
  ${glassCardHover}
  border-radius: 20px;
  padding: 16px;
`;

export default function RewardsPage() {
  const {
    user,
    setAuthModalOpen,
    missions,
    vouchers,
    badges,
    claimMission,
    redeemVoucher,
    setActiveVoucherId,
  } = useApp();

  const [notice, setNotice] = useState<string | null>(null);

  const handleRedeem = (voucherId: string, title: string) => {
    if (!user.isLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    const ok = redeemVoucher(voucherId);
    if (ok) {
      setActiveVoucherId(voucherId);
      setNotice(`Voucher "${title}" berhasil ditukar dan siap dipakai di Keranjang!`);
    } else {
      setNotice('Poin Anda belum cukup untuk menukar voucher ini.');
    }
  };

  return (
    <Container>
      <HeroBanner>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255, 212, 0, 0.94)', color: '#0F172A', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 800, marginBottom: 8 }}>
            <Award size={14} /> Astro Gamification &amp; Rewards
          </div>
          <h1 style={{ margin: '0 0 6px', fontSize: 26, fontWeight: 900 }}>
            {user.isLoggedIn ? `${user.points.toLocaleString('id-ID')} Astro Poin` : 'Masuk untuk Kumpulkan Poin'}
          </h1>
          <div style={{ fontSize: 13.5, color: '#E0E7FF' }}>
            {user.isLoggedIn
              ? `${user.level} • ${user.xp} XP • 1 Poin = Rp1 • Berlaku s.d. ${user.pointsExpiry}`
              : 'Aturan poin transparan: 1 Poin = Rp1 potongan belanja, tanpa syarat tersembunyi.'}
          </div>
        </div>

        {!user.isLoggedIn && (
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            style={{
              background: 'rgba(255, 212, 0, 0.95)',
              color: '#0F172A',
              border: '1px solid rgba(255,255,255,0.85)',
              borderRadius: 14,
              padding: '12px 18px',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            Masuk sebagai Dinda (25.000 Poin)
          </button>
        )}
      </HeroBanner>

      {notice && (
        <div
          style={{
            background: 'rgba(236, 253, 245, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid #6EE7B7',
            color: '#047857',
            padding: '12px 16px',
            borderRadius: 14,
            fontWeight: 700,
            fontSize: 13.5,
            marginBottom: 18,
          }}
        >
          {notice}
        </div>
      )}

      <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
        <Sparkles size={18} color="#1A43BF" /> Misi Mingguan (Dipilih AI)
      </h2>
      <Grid>
        {missions.map((m) => {
          const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
          const ready = m.progress >= m.target && !m.claimed;
          return (
            <Card key={m.id}>
              <div style={{ fontSize: 11, fontWeight: 800, color: '#7C3AED', marginBottom: 4 }}>
                {m.aiTag}
              </div>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{m.title}</div>
              <p style={{ margin: '0 0 12px', fontSize: 12.5, color: '#475569', lineHeight: 1.45 }}>
                {m.description}
              </p>

              <div style={{ background: 'rgba(226, 232, 240, 0.7)', height: 8, borderRadius: 999, overflow: 'hidden', marginBottom: 6 }}>
                <div style={{ width: `${pct}%`, height: '100%', background: m.claimed ? '#059669' : '#1A43BF' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
                <span>Progres: {m.progress}/{m.target}</span>
                <span style={{ color: '#D97706' }}>+{m.rewardPoints.toLocaleString('id-ID')} Poin</span>
              </div>

              {m.claimed ? (
                <div style={{ color: '#059669', fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', gap: 5 }}>
                  <CheckCircle2 size={16} /> Poin Sudah Diklaim
                </div>
              ) : ready ? (
                <button
                  type="button"
                  onClick={() => {
                    if (!user.isLoggedIn) setAuthModalOpen(true);
                    else claimMission(m.id);
                  }}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #059669, #10B981)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 12,
                    padding: '9px 12px',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Klaim +{m.rewardPoints.toLocaleString('id-ID')} Poin
                </button>
              ) : (
                <Link
                  href={m.actionHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#1A43BF',
                    textDecoration: 'none',
                  }}
                >
                  {m.actionLabel} <ArrowRight size={14} />
                </Link>
              )}
            </Card>
          );
        })}
      </Grid>

      <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
        <Ticket size={18} color="#1A43BF" /> Voucher &amp; Syarat Transparan
      </h2>
      <Grid>
        {vouchers.map((v) => (
          <Card key={v.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ background: 'rgba(239, 246, 255, 0.85)', color: '#1A43BF', fontSize: 11.5, fontWeight: 800, padding: '3px 8px', borderRadius: 8 }}>
                {v.code}
              </span>
              <span style={{ fontSize: 11.5, color: '#475569' }}>s.d. {v.expiryDate}</span>
            </div>
            <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{v.title}</div>
            <div style={{ fontSize: 12.5, color: '#475569', marginBottom: 12 }}>{v.categoryRule}</div>
            {v.unlocked ? (
              <Link
                href="/cart"
                onClick={() => setActiveVoucherId(v.id)}
                style={{
                  display: 'inline-block',
                  background: 'rgba(26, 67, 191, 0.92)',
                  color: '#FFFFFF',
                  padding: '8px 14px',
                  borderRadius: 10,
                  textDecoration: 'none',
                  fontSize: 12.5,
                  fontWeight: 700,
                }}
              >
                Pakai di Keranjang
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handleRedeem(v.id, v.title)}
                style={{
                  background: 'rgba(255, 212, 0, 0.94)',
                  color: '#0F172A',
                  border: '1px solid rgba(255,255,255,0.85)',
                  borderRadius: 10,
                  padding: '8px 14px',
                  fontSize: 12.5,
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Tukar {v.pointCost.toLocaleString('id-ID')} Poin
              </button>
            )}
          </Card>
        ))}
      </Grid>

      <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>Lencana (Badges)</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
        {badges.map((b) => (
          <Card key={b.id} style={{ opacity: b.unlocked ? 1 : 0.55, textAlign: 'center' }}>
            <div style={{ fontSize: 30, marginBottom: 6 }}>{b.icon}</div>
            <div style={{ fontWeight: 800, fontSize: 14 }}>{b.name}</div>
            <div style={{ fontSize: 12, color: '#475569', marginTop: 3 }}>{b.description}</div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
