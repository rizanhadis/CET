'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import styled from '@emotion/styled';
import {
  Send,
  Camera,
  Sparkles,
  CheckCircle2,
  Headphones,
  Receipt,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { generateChatbotReply } from '@/lib/aiEngine';
import { glassCard, glassPrimaryBtn } from '@/lib/glassStyles';
import { ChatMessage, RefundDestination } from '@/types';

const Container = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 20px 16px;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  @media (min-width: 860px) {
    grid-template-columns: 1.45fr 1fr;
    align-items: start;
  }
`;

const Card = styled.div`
  ${glassCard}
  border-radius: 22px;
  padding: 18px;
  margin-bottom: 16px;
`;

const ChatWindow = styled.div`
  height: 360px;
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.48);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 16px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
`;

const SubmitBtn = styled.button`
  ${glassPrimaryBtn}
  color: #ffffff;
  border-radius: 12px;
  padding: 11px 14px;
  font-weight: 800;
  cursor: pointer;
`;

function HelpContent() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get('orderId');
  const { orders, refundTickets, submitRefund } = useApp();

  const [selectedOrderId, setSelectedOrderId] = useState(
    initialOrderId || orders[0]?.id || 'ORD-AST-202601'
  );
  const activeOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Halo! Saya Astro AI Assistant (LLM) 24 jam. Saya sudah terhubung dengan pesanan ${selectedOrderId}. Pilih keluhan cepat di bawah atau ketik masalah Anda.`,
      timestamp: 'Sekarang',
    },
  ]);

  const [input, setInput] = useState('');
  const [hasPhoto, setHasPhoto] = useState(false);

  const [destination, setDestination] = useState<RefundDestination>('Rekening Bank (BCA / Mandiri)');
  const [accountDetail, setAccountDetail] = useState('BCA 5210-8899-11 a.n. Dinda Larasati');
  const [refundAmount, setRefundAmount] = useState(10000);
  const [refundItem, setRefundItem] = useState('Eggful Telur Ayam Negeri Omega');
  const [refundReason, setRefundReason] = useState('Satu telur pecah saat pengiriman');
  const [submittedBanner, setSubmittedBanner] = useState<string | null>(null);

  const sendMessage = (textOverride?: string, photoOverride?: boolean) => {
    const text = (textOverride ?? input).trim();
    if (!text) return;
    const photoFlag = photoOverride ?? hasPhoto;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      hasPhoto: photoFlag,
      timestamp: 'Baru saja',
    };

    const reply = generateChatbotReply(text, activeOrder, photoFlag);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      ...reply,
      timestamp: 'Baru saja',
    };

    if (reply.refundProposal) {
      setRefundItem(reply.refundProposal.itemName);
      setRefundAmount(reply.refundProposal.suggestedAmount);
      setRefundReason(reply.refundProposal.reason);
    }

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!textOverride) setInput('');
    setHasPhoto(false);
  };

  const handleCreateRefund = (e: React.FormEvent) => {
    e.preventDefault();
    const ticket = submitRefund({
      orderId: selectedOrderId,
      itemName: refundItem,
      reason: refundReason,
      amount: Number(refundAmount),
      destination,
      accountDetail,
      hasPhotoProof: true,
    });
    setSubmittedBanner(
      `Tiket ${ticket.id} berhasil diajukan! Dana Rp${ticket.amount.toLocaleString('id-ID')} akan dikirim ke ${ticket.destination}.`
    );
  };

  return (
    <Container>
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ margin: '0 0 4px', fontSize: 23, fontWeight: 900 }}>
          Pusat Bantuan • AI Chatbot &amp; Refund Transparan
        </h1>
        <p style={{ margin: 0, fontSize: 13.5, color: '#475569' }}>
          Laporkan kendala kapan saja, lampirkan foto, dan pilih tujuan pengembalian dana (Rekening Bank, QRIS/Dompet Digital, atau Saldo Astro).
        </p>
      </div>

      <Layout>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 10, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#1A43BF' }}>
              <Sparkles size={17} /> Astro AI Support (24/7)
            </div>
            <select
              value={selectedOrderId}
              onChange={(e) => setSelectedOrderId(e.target.value)}
              style={{
                padding: '7px 10px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.8)',
                border: '1px solid rgba(255,255,255,0.9)',
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              {orders.map((o) => (
                <option key={o.id} value={o.id}>
                  Pesanan {o.id}
                </option>
              ))}
            </select>
          </div>

          <ChatWindow>
            {messages.map((m) => {
              const isUser = m.sender === 'user';
              return (
                <div
                  key={m.id}
                  style={{
                    alignSelf: isUser ? 'flex-end' : 'flex-start',
                    maxWidth: '84%',
                    background: isUser
                      ? 'linear-gradient(135deg, rgba(26, 67, 191, 0.92), rgba(37, 99, 235, 0.88))'
                      : m.sender === 'cs'
                      ? 'rgba(236, 253, 245, 0.85)'
                      : 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(12px)',
                    color: isUser ? '#FFFFFF' : '#0F172A',
                    border: '1px solid rgba(255,255,255,0.85)',
                    borderRadius: 16,
                    padding: '10px 13px',
                    fontSize: 13.5,
                    lineHeight: 1.5,
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                  }}
                >
                  {!isUser && (
                    <div style={{ fontSize: 11, fontWeight: 800, color: m.sender === 'cs' ? '#047857' : '#1A43BF', marginBottom: 3 }}>
                      {m.sender === 'cs' ? '🎧 Petugas CS Manusia' : '🤖 Astro AI Assistant'}
                    </div>
                  )}
                  {m.hasPhoto && (
                    <div
                      style={{
                        background: 'rgba(255,255,255,0.22)',
                        borderRadius: 8,
                        padding: '4px 8px',
                        fontSize: 11.5,
                        marginBottom: 6,
                      }}
                    >
                      📷 Foto Bukti Terlampir (telur_pecah.jpg)
                    </div>
                  )}
                  <div>{m.text}</div>
                </div>
              );
            })}
          </ChatWindow>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {[
              { label: '🥚 Satu telur pecah + Foto', text: 'Satu telur pecah saat diterima', photo: true },
              { label: '📦 Produk kurang', text: 'Ada produk yang kurang di paket saya', photo: false },
              { label: '⏱️ Pesanan terlambat', text: 'Pesanan saya terlambat jauh dari estimasi', photo: false },
              { label: '🎧 Hubungi Petugas CS', text: 'Sambungkan saya ke petugas CS manusia', photo: false },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => sendMessage(chip.text, chip.photo)}
                style={{
                  background: 'rgba(239, 246, 255, 0.8)',
                  color: '#1E3A8A',
                  border: '1px solid rgba(191, 219, 254, 0.9)',
                  borderRadius: 999,
                  padding: '6px 11px',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            style={{ display: 'flex', gap: 8, alignItems: 'center' }}
          >
            <button
              type="button"
              onClick={() => setHasPhoto((p) => !p)}
              title="Lampirkan foto bukti"
              style={{
                background: hasPhoto ? 'rgba(236, 253, 245, 0.88)' : 'rgba(255, 255, 255, 0.72)',
                color: hasPhoto ? '#059669' : '#475569',
                border: `1px solid ${hasPhoto ? '#6EE7B7' : 'rgba(203, 213, 225, 0.85)'}`,
                borderRadius: 12,
                padding: '10px 12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              <Camera size={16} /> {hasPhoto ? 'Foto Siap' : 'Foto'}
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis keluhan Anda di sini..."
              style={{
                flex: 1,
                padding: '10px 12px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.78)',
                border: '1px solid rgba(203, 213, 225, 0.85)',
                fontSize: 13.5,
              }}
            />
            <button
              type="submit"
              style={{
                background: 'rgba(26, 67, 191, 0.92)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 12,
                padding: '10px 14px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Send size={15} /> Kirim
            </button>
          </form>
        </Card>

        <div>
          <Card>
            <h2 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Receipt size={17} color="#1A43BF" /> Form Pengajuan Refund
            </h2>
            {submittedBanner && (
              <div
                style={{
                  background: 'rgba(236, 253, 245, 0.88)',
                  border: '1px solid #6EE7B7',
                  color: '#047857',
                  padding: 10,
                  borderRadius: 12,
                  fontSize: 12.5,
                  fontWeight: 700,
                  marginBottom: 12,
                  display: 'flex',
                  gap: 6,
                }}
              >
                <CheckCircle2 size={16} /> {submittedBanner}
              </div>
            )}
            <form onSubmit={handleCreateRefund} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>Item Bermasalah</label>
                <input
                  value={refundItem}
                  onChange={(e) => setRefundItem(e.target.value)}
                  style={{ width: '100%', padding: 9, borderRadius: 10, background: 'rgba(255,255,255,0.78)', border: '1px solid rgba(203, 213, 225, 0.85)', marginTop: 4 }}
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>Nominal Refund (Rp)</label>
                <input
                  type="number"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(Number(e.target.value))}
                  style={{ width: '100%', padding: 9, borderRadius: 10, background: 'rgba(255,255,255,0.78)', border: '1px solid rgba(203, 213, 225, 0.85)', marginTop: 4 }}
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>
                  Pilih Tujuan Pengembalian Dana
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
                  {(
                    [
                      'Rekening Bank (BCA / Mandiri)',
                      'Dompet Digital / QRIS',
                      'Saldo Astro',
                    ] as RefundDestination[]
                  ).map((dest) => (
                    <label
                      key={dest}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 10px',
                        borderRadius: 10,
                        border: `1px solid ${destination === dest ? '#1A43BF' : 'rgba(255,255,255,0.85)'}`,
                        background: destination === dest ? 'rgba(239, 246, 255, 0.82)' : 'rgba(255,255,255,0.58)',
                        fontSize: 12.5,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        name="refundDest"
                        checked={destination === dest}
                        onChange={() => setDestination(dest)}
                      />
                      {dest}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>
                  Nomor Rekening / E-Wallet Tujuan
                </label>
                <input
                  value={accountDetail}
                  onChange={(e) => setAccountDetail(e.target.value)}
                  style={{ width: '100%', padding: 9, borderRadius: 10, background: 'rgba(255,255,255,0.78)', border: '1px solid rgba(203, 213, 225, 0.85)', marginTop: 4 }}
                  required
                />
              </div>
              <SubmitBtn type="submit">Ajukan Refund Sekarang</SubmitBtn>
            </form>
          </Card>

          <Card>
            <h2 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Headphones size={17} color="#1A43BF" /> Status Tiket Refund ({refundTickets.length})
            </h2>
            {refundTickets.length === 0 ? (
              <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>
                Belum ada tiket refund. Ajukan lewat form di atas untuk melihat pelacakan status secara real-time.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {refundTickets.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      background: 'rgba(255,255,255,0.62)',
                      border: '1px solid rgba(255,255,255,0.9)',
                      borderRadius: 12,
                      padding: 10,
                      fontSize: 12.5,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                      <span>{t.id} • {t.orderId}</span>
                      <span style={{ color: '#059669' }}>{t.status}</span>
                    </div>
                    <div style={{ color: '#1E293B', marginTop: 3 }}>
                      {t.itemName} — Rp{t.amount.toLocaleString('id-ID')}
                    </div>
                    <div style={{ color: '#475569', fontSize: 11.5, marginTop: 2 }}>
                      Tujuan: {t.destination} ({t.accountDetail})
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </Layout>
    </Container>
  );
}

export default function HelpPage() {
  return (
    <Suspense fallback={<div style={{ padding: 24 }}>Memuat Pusat Bantuan...</div>}>
      <HelpContent />
    </Suspense>
  );
}
