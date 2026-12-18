import type { Metadata } from 'next';
import './globals.css';
import EmotionRegistry from '@/lib/EmotionRegistry';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import AuthModal from '@/components/AuthModal';

export const metadata: Metadata = {
  title: 'ASTRO • Belanja Kebutuhan Harian 15 Menit Sampai',
  description:
    'Prototipe aplikasi mobile-web Astro (PT Astro Technologies Indonesia) dengan desain Liquid Glass, AI Semantic Search, Predictive AI Tracking, AI CS Chatbot, dan Gamification Rewards.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <EmotionRegistry>
          <AppProvider>
            <div
              style={{
                maxWidth: 480,
                width: '100%',
                minHeight: '100dvh',
                margin: '0 auto',
                background: 'linear-gradient(180deg, #eff6ff 0%, #f5f3ff 45%, #f0f9ff 100%)',
                borderLeft: '1px solid rgba(255, 255, 255, 0.85)',
                borderRight: '1px solid rgba(255, 255, 255, 0.85)',
                position: 'relative',
                boxShadow: '0 20px 60px rgba(15, 23, 42, 0.14)',
                display: 'flex',
                flexDirection: 'column',
                overflowX: 'clip',
              }}
            >
              <Navbar />
              <main style={{ flex: 1, paddingBottom: 156 }}>{children}</main>
              <AuthModal />
            </div>
          </AppProvider>
        </EmotionRegistry>
      </body>
    </html>
  );
}
