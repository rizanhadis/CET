'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styled from '@emotion/styled';
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  Bike,
  ShieldAlert,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { computePredictiveEta } from '@/lib/aiEngine';
import { glassCard, glassPrimaryBtn } from '@/lib/glassStyles';
import { OrderStatus } from '@/types';
import TrackingMap from '@/components/TrackingMap';

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px 16px;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  @media (min-width: 860px) {
    grid-template-columns: 1.4fr 1fr;
    align-items: start;
  }
`;

const Card = styled.div`
  ${glassCard}
  border-radius: 22px;
  padding: 18px;
  margin-bottom: 16px;
`;

const CourierBtn = styled.button`
  ${glassPrimaryBtn}
  flex: 1;
  color: #ffffff;
  border-radius: 12px;
  padding: 8px 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
`;

const STATUS_FLOW: OrderStatus[] = [
  'Diproses Gudang',
  'Kurir Menjemput',
  'Dalam Perjalanan',
  'Tiba di Lokasi',
  'Selesai',
];

function TrackingContent() {
  const searchParams = useSearchParams();
  const requestedId = searchParams.get('orderId');
  const {
    orders,
    updateOrderStatus,
    toggleOrderDelayMode,
    grantDelayCompensation,
    cancelDelayedOrder,
  } = useApp();

  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    requestedId || orders[0]?.id || ''
  );

  const order = orders.find((o) => o.id === selectedOrderId) || orders[0];

  if (!order) {
    return (
      <Container>
        <Card style={{ textAlign: 'center', padding: 40 }}>
          <h2>Belum ada pesanan aktif</h2>
          <Link href="/search" style={{ color: '#1A43BF', fontWeight: 700 }}>
            Belanja Sekarang
          </Link>
        </Card>
      </Container>
    );
  }

  const prediction = computePredictiveEta(order.baseEtaMinutes, order.delayMode, order.status);
  const currentStepIdx = STATUS_FLOW.indexOf(order.status);

  const advanceCourier = () => {
    if (currentStepIdx >= 0 && currentStepIdx < STATUS_FLOW.length - 1) {
      updateOrderStatus(order.id, STATUS_FLOW[currentStepIdx + 1]);
    }
  };

  return (
    <Container>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: 23, fontWeight: 900 }}>
            Pantau Pesanan Secara Langsung
          </h1>
          <p style={{ margin: 0, fontSize: 13.5, color: '#475569' }}>
            Predictive AI menghitung estimasi tiba dari jarak, antrean gudang, dan kondisi lalu lintas.
          </p>
        </div>
        <select
          value={order.id}
          onChange={(e) => setSelectedOrderId(e.target.value)}
          style={{
            padding: '9px 12px',
            borderRadius: 12,
            background: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.9)',
            fontWeight: 700,
            fontSize: 13,
          }}
        >
          {orders.map((o) => (
            <option key={o.id} value={o.id}>
              {o.id} • {o.status}
            </option>
          ))}
        </select>
      </div>

      <Layout>
        <div>
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <TrackingMap
              status={order.status}
              darkStore={order.darkStore}
              areaName={order.areaName}
              delayMode={order.delayMode}
            />
          </Card>

          {prediction.isDelayed && order.status !== 'Dibatalkan' && order.status !== 'Selesai' && (
            <Card style={{ background: 'rgba(255, 251, 235, 0.78)', borderColor: 'rgba(245, 158, 11, 0.7)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 900, color: '#B45309', marginBottom: 6 }}>
                <AlertTriangle size={18} /> Peringatan Dini Predictive AI: Potensi Terlambat
              </div>
              <p style={{ margin: '0 0 12px', fontSize: 13.5, color: '#78350F', lineHeight: 1.5 }}>
                {prediction.delayReason} Anda memegang kendali penuh:
              </p>
              {order.compensationVoucherGranted ? (
                <div style={{ background: 'rgba(236, 253, 245, 0.85)', color: '#047857', padding: 10, borderRadius: 12, fontWeight: 700, fontSize: 13 }}>
                  ✓ Anda memilih menunggu. Kompensasi +10.000 Poin telah ditambahkan ke akun Anda!
                </div>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    onClick={() => grantDelayCompensation(order.id)}
                    style={{
                      background: 'rgba(26, 67, 191, 0.92)',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 12,
                      padding: '10px 14px',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    Tetap Menunggu (+10.000 Poin Kompensasi)
                  </button>
                  <button
                    type="button"
                    onClick={() => cancelDelayedOrder(order.id)}
                    style={{
                      background: 'rgba(254, 226, 226, 0.85)',
                      color: '#B91C1C',
                      border: '1px solid rgba(252, 165, 165, 0.85)',
                      borderRadius: 12,
                      padding: '10px 14px',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    Batalkan &amp; Refund Instan
                  </button>
                </div>
              )}
            </Card>
          )}

          <Card>
            <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800 }}>
              Timeline Pengiriman
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {STATUS_FLOW.map((step, idx) => {
                const done = currentStepIdx >= idx;
                const active = currentStepIdx === idx;
                return (
                  <div
                    key={step}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      opacity: done ? 1 : 0.45,
                      fontWeight: active ? 800 : 600,
                      fontSize: 13.5,
                      color: active ? '#1A43BF' : '#0F172A',
                    }}
                  >
                    <CheckCircle2 size={18} color={done ? '#059669' : '#94A3B8'} />
                    <span>{step}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: '#1A43BF', marginBottom: 6 }}>
              <Sparkles size={15} /> PREDICTIVE AI ETA
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, color: prediction.isDelayed ? '#D97706' : '#059669' }}>
              {order.status === 'Dibatalkan'
                ? 'Dibatalkan'
                : order.status === 'Selesai'
                ? 'Sudah Tiba'
                : `±${prediction.estimatedMinutes} Menit`}
            </div>
            <div style={{ fontSize: 12.5, color: '#475569', marginBottom: 14 }}>
              Akurasi Prediksi AI: <strong>{prediction.confidencePct}%</strong>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
                background: 'rgba(255, 255, 255, 0.58)',
                border: '1px solid rgba(255, 255, 255, 0.85)',
                padding: 12,
                borderRadius: 14,
                fontSize: 12.5,
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ color: '#64748B' }}>Jarak Kurir</div>
                <div style={{ fontWeight: 800 }}>{prediction.distanceKm} km</div>
              </div>
              <div>
                <div style={{ color: '#64748B' }}>Antrean Gudang</div>
                <div style={{ fontWeight: 800 }}>{prediction.queueLevel}</div>
              </div>
              <div>
                <div style={{ color: '#64748B' }}>Lalu Lintas</div>
                <div style={{ fontWeight: 800 }}>{prediction.trafficStatus}</div>
              </div>
              <div>
                <div style={{ color: '#64748B' }}>Metode Bayar</div>
                <div style={{ fontWeight: 800 }}>{order.paymentMethod}</div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.28)', paddingTop: 12, marginBottom: 14 }}>
              <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 6 }}>
                Simulasi Demo (Kurir &amp; Kondisi)
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() =>
                    toggleOrderDelayMode(
                      order.id,
                      order.delayMode === 'normal' ? 'delayed' : 'normal'
                    )
                  }
                  style={{
                    flex: 1,
                    background: order.delayMode === 'delayed' ? 'rgba(254, 243, 199, 0.85)' : 'rgba(255, 255, 255, 0.72)',
                    color: '#0F172A',
                    border: '1px solid rgba(255, 255, 255, 0.9)',
                    borderRadius: 12,
                    padding: '8px 10px',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                  }}
                >
                  <ShieldAlert size={14} />
                  {order.delayMode === 'delayed' ? 'Mode: Terlambat' : 'Simulasi Terlambat'}
                </button>
                <CourierBtn
                  type="button"
                  onClick={advanceCourier}
                  disabled={order.status === 'Selesai' || order.status === 'Dibatalkan'}
                >
                  <Bike size={14} /> Majukan Kurir
                </CourierBtn>
              </div>
            </div>

            <Link
              href={`/help?orderId=${order.id}`}
              style={{
                width: '100%',
                background: 'rgba(239, 246, 255, 0.8)',
                color: '#1A43BF',
                border: '1px solid rgba(191, 219, 254, 0.9)',
                borderRadius: 14,
                padding: '11px 14px',
                textDecoration: 'none',
                fontWeight: 800,
                fontSize: 13,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <MessageSquare size={16} /> Ada Masalah? Chat AI / Ajukan Refund
            </Link>
          </Card>

          <Card>
            <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={16} color="#1A43BF" /> Detail Item ({order.items.length})
            </div>
            {order.items.map((item) => (
              <div
                key={item.productId}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 13,
                  padding: '6px 0',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
                }}
              >
                <span>
                  {item.quantity}x {item.name}
                </span>
                <span style={{ fontWeight: 700 }}>
                  Rp{(item.price * item.quantity).toLocaleString('id-ID')}
                </span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, marginTop: 10 }}>
              <span>Total Dibayar</span>
              <span style={{ color: '#1A43BF' }}>Rp{order.total.toLocaleString('id-ID')}</span>
            </div>
          </Card>
        </div>
      </Layout>
    </Container>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<div style={{ padding: 24 }}>Memuat pelacakan pesanan...</div>}>
      <TrackingContent />
    </Suspense>
  );
}
