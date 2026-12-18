'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styled from '@emotion/styled';
import {
  ShoppingBag,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  MapPin,
  Plus,
  Minus,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getSubstitutes } from '@/lib/aiEngine';
import { glassCard, glassModal, glassPrimaryBtn } from '@/lib/glassStyles';
import { PaymentMethod } from '@/types';

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px 16px;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
`;

const Card = styled.div`
  ${glassCard}
  border-radius: 22px;
  padding: 18px;
  margin-bottom: 16px;
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.42);
  backdrop-filter: blur(10px);
  z-index: 250;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const ModalBox = styled.div`
  ${glassModal}
  border-radius: 24px;
  max-width: 420px;
  width: 100%;
  padding: 24px;
  text-align: center;
`;

const PayBtn = styled.button`
  ${glassPrimaryBtn}
  width: 100%;
  color: #ffffff;
  border-radius: 14px;
  padding: 13px 16px;
  font-weight: 800;
  font-size: 14.5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    products,
    selectedArea,
    addressDetail,
    setAddressDetail,
    user,
    setAuthModalOpen,
    updateCartQty,
    swapCartItem,
    vouchers,
    activeVoucherId,
    setActiveVoucherId,
    usePoints,
    setUsePoints,
    placeOrder,
    simulateOutOfStockInCart,
  } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('QRIS');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const detailedItems = cart
    .map((c) => ({
      cartItem: c,
      product: products.find((p) => p.id === c.productId),
    }))
    .filter((x): x is { cartItem: typeof x.cartItem; product: NonNullable<typeof x.product> } =>
      Boolean(x.product)
    );

  const outOfStockItems = detailedItems.filter((x) => !x.product.inStock);
  const inStockItems = detailedItems.filter((x) => x.product.inStock);

  const subtotal = inStockItems.reduce(
    (sum, x) => sum + x.product.price * x.cartItem.quantity,
    0
  );
  const rawDeliveryFee = subtotal >= 30000 || subtotal === 0 ? 0 : 12000;
  const selectedVoucher = vouchers.find((v) => v.id === activeVoucherId && v.unlocked);
  const voucherDiscount =
    selectedVoucher && subtotal >= selectedVoucher.minSpend
      ? selectedVoucher.id === 'v-ongkir'
        ? rawDeliveryFee
        : selectedVoucher.discountAmount
      : 0;

  const pointsApplied =
    usePoints && user.isLoggedIn
      ? Math.min(user.points, Math.max(0, subtotal - voucherDiscount))
      : 0;
  const total = Math.max(0, subtotal + rawDeliveryFee - voucherDiscount - pointsApplied);

  const handleCheckoutClick = () => {
    if (!selectedArea.covered || outOfStockItems.length > 0 || inStockItems.length === 0) {
      return;
    }
    setPaymentError(null);
    setIsProcessing(false);
    setPaymentSuccess(false);
    setPaymentModalOpen(true);
  };

  const confirmPayment = () => {
    if (isProcessing || paymentSuccess) return;
    setPaymentError(null);
    setIsProcessing(true);
    setTimeout(() => {
      const created = placeOrder(paymentMethod);
      setIsProcessing(false);
      if (created) {
        setPaymentSuccess(true);
        setTimeout(() => {
          setPaymentModalOpen(false);
          router.push(`/tracking?orderId=${created.id}`);
        }, 550);
      } else {
        setPaymentModalOpen(false);
      }
    }, 800);
  };

  return (
    <Container>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <h1 style={{ margin: 0, fontSize: 23, fontWeight: 900 }}>Keranjang &amp; Checkout</h1>
        <button
          type="button"
          onClick={simulateOutOfStockInCart}
          style={{
            background: 'rgba(255, 247, 237, 0.8)',
            backdropFilter: 'blur(10px)',
            color: '#C2410C',
            border: '1px solid rgba(253, 186, 116, 0.85)',
            borderRadius: 12,
            padding: '7px 12px',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Simulasikan 1 Item Stok Habis (Demo AI)
        </button>
      </div>

      {detailedItems.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: 40 }}>
          <ShoppingBag size={40} color="#64748B" style={{ marginBottom: 10 }} />
          <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>Keranjang Anda masih kosong</div>
          <p style={{ margin: '0 0 16px', fontSize: 13.5, color: '#475569' }}>
            Mulai cari bahan masak segar atau camilan lembur dengan AI Search.
          </p>
          <Link
            href="/search?q=bahan+sup+ayam"
            style={{
              display: 'inline-block',
              background: 'rgba(26, 67, 191, 0.92)',
              color: '#FFFFFF',
              padding: '11px 18px',
              borderRadius: 14,
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: 13.5,
            }}
          >
            Cari &ldquo;bahan sup ayam&rdquo; Sekarang
          </Link>
        </Card>
      ) : (
        <Layout>
          <div>
            <Card>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, marginBottom: 10 }}>
                <MapPin size={17} color="#1A43BF" /> Tujuan Pengiriman ({selectedArea.darkStore})
              </div>
              {!selectedArea.covered && (
                <div
                  style={{
                    background: 'rgba(254, 226, 226, 0.85)',
                    color: '#B91C1C',
                    padding: 10,
                    borderRadius: 12,
                    fontSize: 12.5,
                    fontWeight: 700,
                    marginBottom: 10,
                  }}
                >
                  Area {selectedArea.name} belum terjangkau. Ubah area di header ke wilayah Jabodetabek.
                </div>
              )}
              <textarea
                rows={2}
                value={addressDetail}
                onChange={(e) => setAddressDetail(e.target.value)}
                style={{
                  width: '100%',
                  padding: 10,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.75)',
                  border: '1px solid rgba(203, 213, 225, 0.85)',
                  fontSize: 13.5,
                }}
              />
            </Card>

            {outOfStockItems.length > 0 && (
              <Card style={{ borderColor: 'rgba(253, 186, 116, 0.9)', background: 'rgba(255, 247, 237, 0.72)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#C2410C', marginBottom: 10 }}>
                  <AlertTriangle size={17} /> Ada Produk Stok Habis — Pilih Pengganti AI
                </div>
                {outOfStockItems.map(({ product }) => {
                  const subs = getSubstitutes(product, products);
                  return (
                    <div key={product.id} style={{ background: 'rgba(255,255,255,0.82)', borderRadius: 14, padding: 12, marginBottom: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ fontWeight: 800, fontSize: 13.5, color: '#B91C1C' }}>
                          {product.name} (Habis)
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, 0)}
                          style={{ border: 'none', background: 'transparent', color: '#475569', fontSize: 12, cursor: 'pointer' }}
                        >
                          Hapus
                        </button>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {subs.map(({ product: sub }) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => swapCartItem(product.id, sub.id)}
                            style={{
                              background: 'rgba(239, 246, 255, 0.88)',
                              border: '1px solid rgba(147, 197, 253, 0.9)',
                              color: '#1E3A8A',
                              borderRadius: 10,
                              padding: '7px 11px',
                              fontSize: 12,
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 5,
                            }}
                          >
                            <Sparkles size={13} /> Ganti ke {sub.name} (Rp{sub.price.toLocaleString('id-ID')})
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </Card>
            )}

            <Card>
              <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800 }}>
                Daftar Belanja ({inStockItems.length} item tersedia)
              </h2>
              {inStockItems.map(({ cartItem, product }) => (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 0',
                    borderBottom: '1px solid rgba(148, 163, 184, 0.25)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{product.name}</div>
                    <div style={{ fontSize: 12, color: '#475569' }}>
                      {product.unit} • Rp{product.price.toLocaleString('id-ID')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      type="button"
                      onClick={() => updateCartQty(product.id, cartItem.quantity - 1)}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 9,
                        border: '1px solid rgba(203, 213, 225, 0.9)',
                        background: 'rgba(255,255,255,0.8)',
                        cursor: 'pointer',
                      }}
                    >
                      {cartItem.quantity === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                    </button>
                    <span style={{ fontWeight: 800, minWidth: 18, textAlign: 'center' }}>
                      {cartItem.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(product.id, cartItem.quantity + 1)}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 9,
                        border: 'none',
                        background: 'rgba(26, 67, 191, 0.92)',
                        color: '#FFF',
                        cursor: 'pointer',
                      }}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </Card>
          </div>

          <div>
            <Card>
              <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800 }}>Voucher &amp; Astro Poin</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                {vouchers
                  .filter((v) => v.unlocked)
                  .map((v) => {
                    const eligible = subtotal >= v.minSpend;
                    const active = activeVoucherId === v.id;
                    return (
                      <label
                        key={v.id}
                        style={{
                          border: `1px solid ${active ? '#1A43BF' : 'rgba(255,255,255,0.85)'}`,
                          background: active ? 'rgba(239, 246, 255, 0.8)' : 'rgba(255,255,255,0.55)',
                          borderRadius: 12,
                          padding: 10,
                          cursor: eligible ? 'pointer' : 'not-allowed',
                          opacity: eligible ? 1 : 0.55,
                          display: 'flex',
                          gap: 8,
                          alignItems: 'flex-start',
                        }}
                      >
                        <input
                          type="radio"
                          name="voucher"
                          checked={active}
                          disabled={!eligible}
                          onChange={() => setActiveVoucherId(v.id)}
                        />
                        <div style={{ fontSize: 12.5 }}>
                          <div style={{ fontWeight: 800 }}>{v.title}</div>
                          <div style={{ color: '#475569', fontSize: 11.5 }}>{v.categoryRule}</div>
                        </div>
                      </label>
                    );
                  })}
              </div>

              {user.isLoggedIn ? (
                <label
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'rgba(254, 252, 232, 0.82)',
                    border: '1px solid rgba(253, 224, 71, 0.85)',
                    borderRadius: 12,
                    padding: 10,
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <span>Gunakan Astro Poin ({user.points.toLocaleString('id-ID')} Poin)</span>
                  <input
                    type="checkbox"
                    checked={usePoints}
                    onChange={(e) => setUsePoints(e.target.checked)}
                  />
                </label>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: 'rgba(239, 246, 255, 0.8)',
                    border: '1px solid rgba(191, 219, 254, 0.9)',
                    borderRadius: 12,
                    padding: '10px 12px',
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: '#1D63ED',
                    cursor: 'pointer',
                  }}
                >
                  Masuk untuk pakai Astro Poin (opsional) →
                </button>
              )}
            </Card>

            <Card>
              <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800 }}>Metode Pembayaran</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
                {(['QRIS', 'GoPay', 'OVO', 'Virtual Account BCA'] as PaymentMethod[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPaymentMethod(m)}
                    style={{
                      padding: '10px 8px',
                      borderRadius: 12,
                      border: `2px solid ${paymentMethod === m ? '#1A43BF' : 'rgba(255,255,255,0.85)'}`,
                      background: paymentMethod === m ? 'rgba(239, 246, 255, 0.85)' : 'rgba(255,255,255,0.6)',
                      fontWeight: 700,
                      fontSize: 12.5,
                      cursor: 'pointer',
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div style={{ fontSize: 13.5, display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal Produk</span>
                  <span>Rp{subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Ongkos Kirim (15 Menit)</span>
                  <span>{rawDeliveryFee === 0 ? 'Gratis' : `Rp${rawDeliveryFee.toLocaleString('id-ID')}`}</span>
                </div>
                {voucherDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669' }}>
                    <span>Diskon Voucher</span>
                    <span>-Rp{voucherDiscount.toLocaleString('id-ID')}</span>
                  </div>
                )}
                {pointsApplied > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669' }}>
                    <span>Potongan Astro Poin</span>
                    <span>-Rp{pointsApplied.toLocaleString('id-ID')}</span>
                  </div>
                )}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderTop: '1px solid rgba(148, 163, 184, 0.35)',
                    paddingTop: 10,
                    fontWeight: 900,
                    fontSize: 16,
                    color: '#1A43BF',
                  }}
                >
                  <span>Total Bayar</span>
                  <span>Rp{total.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <PayBtn
                type="button"
                onClick={handleCheckoutClick}
                disabled={!selectedArea.covered || outOfStockItems.length > 0 || inStockItems.length === 0}
                style={{
                  opacity:
                    !selectedArea.covered || outOfStockItems.length > 0 || inStockItems.length === 0
                      ? 0.55
                      : 1,
                }}
              >
                <CreditCard size={18} />
                Bayar Sekarang ({paymentMethod})
              </PayBtn>
            </Card>
          </div>
        </Layout>
      )}

      {paymentModalOpen && (
        <ModalOverlay onClick={() => !isProcessing && !paymentSuccess && setPaymentModalOpen(false)}>
          <ModalBox onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#1A43BF', marginBottom: 6 }}>
              PAYMENT GATEWAY • {paymentMethod}
            </div>
            <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 900 }}>
              Rp{total.toLocaleString('id-ID')}
            </h3>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: '#475569' }}>
              Konfirmasi pembayaran untuk mengirim pesanan ke {selectedArea.darkStore}.
            </p>

            {/* Payment Method Visual Details */}
            {paymentMethod === 'QRIS' && (
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: 16,
                  padding: 12,
                  marginBottom: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <svg width="112" height="112" viewBox="0 0 100 100" aria-label="QRIS Code">
                  <rect width="100" height="100" fill="#ffffff" rx="6" />
                  <rect x="8" y="8" width="26" height="26" fill="none" stroke="#0f172a" strokeWidth="5" />
                  <rect x="15" y="15" width="12" height="12" fill="#0f172a" />
                  <rect x="66" y="8" width="26" height="26" fill="none" stroke="#0f172a" strokeWidth="5" />
                  <rect x="73" y="15" width="12" height="12" fill="#0f172a" />
                  <rect x="8" y="66" width="26" height="26" fill="none" stroke="#0f172a" strokeWidth="5" />
                  <rect x="15" y="73" width="12" height="12" fill="#0f172a" />
                  <rect x="42" y="12" width="6" height="6" fill="#0f172a" />
                  <rect x="52" y="18" width="8" height="8" fill="#0f172a" />
                  <rect x="42" y="28" width="10" height="6" fill="#0f172a" />
                  <rect x="12" y="42" width="8" height="8" fill="#0f172a" />
                  <rect x="26" y="46" width="10" height="6" fill="#0f172a" />
                  <rect x="44" y="44" width="14" height="14" fill="#1D63ED" rx="2" />
                  <rect x="64" y="42" width="8" height="10" fill="#0f172a" />
                  <rect x="78" y="46" width="10" height="6" fill="#0f172a" />
                  <rect x="44" y="66" width="8" height="8" fill="#0f172a" />
                  <rect x="58" y="68" width="10" height="10" fill="#0f172a" />
                  <rect x="74" y="66" width="14" height="8" fill="#0f172a" />
                  <rect x="42" y="82" width="14" height="8" fill="#0f172a" />
                  <rect x="66" y="82" width="22" height="8" fill="#0f172a" />
                </svg>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: '#475569' }}>
                  Scan QRIS atau tekan Konfirmasi di bawah
                </span>
              </div>
            )}

            {paymentMethod === 'Virtual Account BCA' && (
              <div
                style={{
                  background: 'rgba(239, 246, 255, 0.85)',
                  border: '1px solid rgba(191, 219, 254, 0.9)',
                  borderRadius: 14,
                  padding: 12,
                  marginBottom: 14,
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#475569' }}>
                  Nomor Virtual Account BCA
                </div>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#1E3A8A', letterSpacing: 1, marginTop: 4 }}>
                  8801 0812 9900 1234
                </div>
              </div>
            )}

            {(paymentMethod === 'GoPay' || paymentMethod === 'OVO') && (
              <div
                style={{
                  background: 'rgba(236, 253, 245, 0.85)',
                  border: '1px solid rgba(167, 243, 208, 0.9)',
                  borderRadius: 14,
                  padding: 12,
                  marginBottom: 14,
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: '#065F46',
                }}
              >
                Pembayaran instan via {paymentMethod} terhubung (Demo Quick-Pay).
              </div>
            )}

            {paymentSuccess && (
              <div
                style={{
                  background: 'rgba(209, 250, 229, 0.95)',
                  color: '#047857',
                  padding: 12,
                  borderRadius: 12,
                  fontSize: 13.5,
                  fontWeight: 800,
                  marginBottom: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <CheckCircle2 size={18} /> Pembayaran Berhasil! Mengalihkan ke pelacakan...
              </div>
            )}

            {paymentError && (
              <div
                style={{
                  background: 'rgba(254, 226, 226, 0.85)',
                  color: '#B91C1C',
                  padding: 10,
                  borderRadius: 12,
                  fontSize: 12.5,
                  fontWeight: 700,
                  marginBottom: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  textAlign: 'left',
                }}
              >
                <XCircle size={16} /> {paymentError}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                type="button"
                onClick={confirmPayment}
                disabled={isProcessing || paymentSuccess}
                style={{
                  background: 'linear-gradient(135deg, #059669, #10B981)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.4)',
                  borderRadius: 14,
                  padding: '12px 16px',
                  fontWeight: 800,
                  cursor: isProcessing || paymentSuccess ? 'wait' : 'pointer',
                  opacity: isProcessing || paymentSuccess ? 0.8 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <CheckCircle2 size={17} />
                {isProcessing
                  ? 'Memproses pembayaran...'
                  : paymentSuccess
                    ? 'Pembayaran Berhasil!'
                    : 'Konfirmasi Pembayaran Berhasil'}
              </button>
              {!isProcessing && !paymentSuccess && (
                <button
                  type="button"
                  onClick={() =>
                    setPaymentError(
                      'Pembayaran gagal diproses oleh penyedia. Silakan coba lagi atau pilih metode lain (misal GoPay / Virtual Account).'
                    )
                  }
                  style={{
                    background: 'rgba(241, 245, 249, 0.85)',
                    color: '#475569',
                    border: '1px solid rgba(203,213,225,0.8)',
                    borderRadius: 14,
                    padding: '10px 16px',
                    fontWeight: 700,
                    fontSize: 12.5,
                    cursor: 'pointer',
                  }}
                >
                  Simulasi Pembayaran Gagal (Uji Alur Alternatif)
                </button>
              )}
            </div>
          </ModalBox>
        </ModalOverlay>
      )}
    </Container>
  );
}
