'use client';

import React, { useState } from 'react';
import styled from '@emotion/styled';
import { User as UserIcon, Star, Shield, LogOut, Package, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px 16px;
`;

const Tabs = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 18px;
  flex-wrap: wrap;
`;

const TabBtn = styled.button<{ active?: boolean }>`
  padding: 9px 16px;
  border-radius: 10px;
  border: 1px solid ${(p) => (p.active ? '#1A43BF' : '#CBD5E1')};
  background: ${(p) => (p.active ? '#1A43BF' : '#FFFFFF')};
  color: ${(p) => (p.active ? '#FFFFFF' : '#334155')};
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
`;

const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 18px;
  margin-bottom: 14px;
`;

export default function AccountPage() {
  const {
    user,
    setAuthModalOpen,
    logout,
    orders,
    products,
    refundTickets,
    submitReview,
    toggleProductStock,
    updateRefundStatus,
  } = useApp();

  const [tab, setTab] = useState<'orders' | 'admin'>('orders');
  const [reviewTarget, setReviewTarget] = useState<{
    orderId: string;
    productId: string;
    name: string;
  } | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTarget) return;
    submitReview(reviewTarget.orderId, reviewTarget.productId, rating, comment);
    setReviewTarget(null);
    setComment('');
  };

  return (
    <Container>
      <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              background: '#EFF6FF',
              color: '#1A43BF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <UserIcon size={26} />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 900 }}>{user.name}</h1>
            <div style={{ fontSize: 13, color: '#64748B' }}>
              {user.isLoggedIn
                ? `${user.email} • ${user.points.toLocaleString('id-ID')} Astro Poin • ${user.level}`
                : 'Mode Tamu (Guest) — Masuk untuk akses penuh'}
            </div>
          </div>
        </div>

        {user.isLoggedIn ? (
          <button
            type="button"
            onClick={logout}
            style={{
              background: '#FEE2E2',
              color: '#B91C1C',
              border: 'none',
              borderRadius: 10,
              padding: '9px 14px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <LogOut size={15} /> Keluar
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            style={{
              background: '#1A43BF',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 10,
              padding: '10px 16px',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            Masuk / Daftar
          </button>
        )}
      </Card>

      <Tabs>
        <TabBtn active={tab === 'orders'} onClick={() => setTab('orders')}>
          <Package size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          Riwayat Pesanan &amp; Ulasan
        </TabBtn>
        <TabBtn active={tab === 'admin'} onClick={() => setTab('admin')}>
          <Shield size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          Panel Admin / CS (Demo)
        </TabBtn>
      </Tabs>

      {tab === 'orders' ? (
        <div>
          {orders.map((o) => (
            <Card key={o.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                <div>
                  <span style={{ fontWeight: 900, fontSize: 15 }}>{o.id}</span>{' '}
                  <span style={{ fontSize: 12.5, color: '#64748B' }}>• {o.createdAt}</span>
                </div>
                <span
                  style={{
                    background: '#EFF6FF',
                    color: '#1A43BF',
                    fontSize: 12,
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  {o.status}
                </span>
              </div>

              {o.items.map((item) => {
                const alreadyReviewed = o.reviewedProductIds.includes(item.productId);
                return (
                  <div
                    key={item.productId}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '8px 0',
                      borderBottom: '1px solid #F1F5F9',
                      gap: 10,
                    }}
                  >
                    <div style={{ fontSize: 13.5 }}>
                      {item.quantity}x <strong>{item.name}</strong>
                    </div>
                    {alreadyReviewed ? (
                      <span style={{ fontSize: 12, color: '#059669', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={14} /> Sudah Diulas
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setReviewTarget({
                            orderId: o.id,
                            productId: item.productId,
                            name: item.name,
                          })
                        }
                        style={{
                          background: '#FEF3C7',
                          color: '#92400E',
                          border: '1px solid #FCD34D',
                          borderRadius: 8,
                          padding: '5px 10px',
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Star size={13} /> Tulis Ulasan (+50 Poin)
                      </button>
                    )}
                  </div>
                );
              })}
            </Card>
          ))}
        </div>
      ) : (
        <div>
          <Card>
            <h2 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 800 }}>
              Manage Catalog &amp; Stock (Admin Gudang)
            </h2>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#64748B' }}>
              Ubah ketersediaan stok secara langsung untuk menguji fitur Pengganti Stok Habis AI.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 10 }}>
              {products.slice(0, 8).map((p) => (
                <div
                  key={p.id}
                  style={{
                    border: '1px solid #E2E8F0',
                    borderRadius: 10,
                    padding: 10,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 12.5 }}>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ color: p.inStock ? '#059669' : '#B91C1C', fontWeight: 700 }}>
                      {p.inStock ? `Tersedia (${p.stockCount})` : 'Stok Habis'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleProductStock(p.id)}
                    style={{
                      background: p.inStock ? '#FEE2E2' : '#ECFDF5',
                      color: p.inStock ? '#B91C1C' : '#047857',
                      border: 'none',
                      borderRadius: 8,
                      padding: '6px 10px',
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {p.inStock ? 'Set Habis' : 'Isi Stok'}
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 800 }}>
              Antrean Kasus Refund (CS)
            </h2>
            {refundTickets.length === 0 ? (
              <p style={{ margin: 0, fontSize: 13, color: '#64748B' }}>
                Belum ada pengajuan refund. Buat tiket di halaman Bantuan untuk mengelolanya di sini.
              </p>
            ) : (
              refundTickets.map((t) => (
                <div
                  key={t.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 10,
                    padding: '10px 0',
                    borderBottom: '1px solid #F1F5F9',
                  }}
                >
                  <div style={{ fontSize: 13 }}>
                    <strong>{t.id}</strong> • {t.itemName} (Rp{t.amount.toLocaleString('id-ID')}) → {t.destination}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => updateRefundStatus(t.id, 'Disetujui CS')}
                      style={{
                        background: '#EFF6FF',
                        color: '#1A43BF',
                        border: 'none',
                        borderRadius: 8,
                        padding: '6px 10px',
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Setujui CS
                    </button>
                    <button
                      type="button"
                      onClick={() => updateRefundStatus(t.id, 'Dana Dikirim')}
                      style={{
                        background: '#ECFDF5',
                        color: '#047857',
                        border: 'none',
                        borderRadius: 8,
                        padding: '6px 10px',
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Kirim Dana
                    </button>
                  </div>
                </div>
              ))
            )}
          </Card>
        </div>
      )}

      {reviewTarget && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15,23,42,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            zIndex: 250,
          }}
          onClick={() => setReviewTarget(null)}
        >
          <div
            style={{ background: '#FFF', borderRadius: 18, padding: 22, maxWidth: 420, width: '100%' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: '0 0 6px' }}>Ulas {reviewTarget.name}</h3>
            <p style={{ margin: '0 0 12px', fontSize: 12.5, color: '#64748B' }}>
              Dapatkan +50 Astro Poin dan lencana Reviewer Andal!
            </p>
            <form onSubmit={handleReviewSubmit}>
              <div style={{ marginBottom: 10 }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      fontSize: 24,
                      cursor: 'pointer',
                      color: star <= rating ? '#F59E0B' : '#CBD5E1',
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Bagaimana kesegaran dan kecepatan pengirimannya?"
                required
                style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #CBD5E1', marginBottom: 12 }}
              />
              <button
                type="submit"
                style={{
                  width: '100%',
                  background: '#1A43BF',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 10,
                  padding: '11px 14px',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Kirim Ulasan &amp; Klaim +50 Poin
              </button>
            </form>
          </div>
        </div>
      )}
    </Container>
  );
}
