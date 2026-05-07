import type { Metadata } from 'next';
import { Poppins, Limelight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartContext';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

const limelight = Limelight({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-limelight',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Jodhpur Namkeen — Kota's Favourite Kachori Since 1971",
  description: 'Authentic Rajasthani kachori, samosa, jalebi & namkeen from Kota, Rajasthan. Order online for pickup or delivery. Made fresh daily since 1971.',
  keywords: ['jodhpur namkeen', 'kota kachori', 'pyaaz kachori', 'rajasthani food', 'kota snacks', 'indian namkeen', 'jodhpur kachori'],
  openGraph: {
    title: "Jodhpur Namkeen — Kota's Favourite Kachori Since 1971",
    description: 'Authentic Rajasthani kachori, samosa, jalebi & namkeen from Kota, Rajasthan.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${poppins.variable} ${limelight.variable} ${jetbrains.variable}`}>
      <body className="font-sans bg-cafe-surface text-cafe-text antialiased min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
