'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartContext';

const NAV_LINKS = [
  { label: 'Fresh Items', href: '/collections/fresh-items' },
  { label: 'Packaged Namkeens', href: '/collections/packaged-namkeens' },
  { label: 'Combos', href: '/collections/combos' },
  { label: 'Our Story', href: '/about' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-cafe-secondary">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 h-[72px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="font-display text-2xl md:text-3xl text-cafe-primary">Jodhpur Namkeen</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="font-sans font-medium text-cafe-primary hover:text-jnf-orange transition-colors text-[15px] tracking-wide">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={() => { const evt = new CustomEvent('toggle-cart'); window.dispatchEvent(evt); }} className="relative p-2 text-cafe-primary hover:text-jnf-orange transition-colors" aria-label="Cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-jnf-orange text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{itemCount}</span>
            )}
          </button>

          <button className="lg:hidden p-2 text-cafe-primary" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden absolute top-[72px] left-0 right-0 bg-white border-b border-cafe-secondary shadow-lg z-50">
          <nav className="flex flex-col p-6 gap-4">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="font-sans font-medium text-cafe-primary text-lg py-2 border-b border-cafe-secondary" onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
