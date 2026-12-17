import type { Metadata } from 'next';
import './globals.css';
import EmotionRegistry from '@/lib/EmotionRegistry';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import AuthModal from '@/components/AuthModal';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'ASTRO • Belanja Kebutuhan Harian 15 Menit Sampai',
  description:
    'Prototipe website Astro (PT Astro Technologies Indonesia) dengan AI Semantic Search, Predictive AI Tracking, AI CS Chatbot, dan Gamification Rewards.',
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
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
              <Navbar />
              <main style={{ flex: 1, paddingBottom: 84 }}>{children}</main>
              <Footer />
              <AuthModal />
            </div>
          </AppProvider>
        </EmotionRegistry>
      </body>
    </html>
  );
}
