'use client';

import { useCart } from '@/components/CartContext';
import Image from 'next/image';

export default function CartDrawer() {
  const { items, subtotal, isOpen, toggleDrawer, updateQuantity, removeItem } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={() => toggleDrawer(false)} />
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-cafe-surface z-50 shadow-modal flex flex-col" style={{ backgroundColor: '#F9F7F5' }}>
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: '#E9E3DD' }}>
          <h2 className="font-sans font-semibold text-lg" style={{ color: '#5D4432' }}>Your Order</h2>
          <button onClick={() => toggleDrawer(false)} className="p-2" style={{ color: '#5D4432' }} aria-label="Close cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-16">
              <div className="text-6xl mb-4">🥟</div>
              <p className="font-sans font-semibold text-lg mb-2" style={{ color: '#5D4432' }}>Your cart is empty</p>
              <p className="text-sm mb-6" style={{ color: '#3E2B1E' }}>Add some delicious kachori to get started!</p>
              <button onClick={() => toggleDrawer(false)} className="btn-secondary text-sm">Browse Menu</button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.variantId} className="flex gap-4 bg-white rounded-lg p-3 border" style={{ borderColor: '#E9E3DD' }}>
                  <div className="w-16 h-16 rounded-md overflow-hidden shrink-0" style={{ backgroundColor: '#F9F7F5' }}>
                    {item.image ? (
                      <Image src={item.image} alt={item.productTitle} width={64} height={64} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">🥟</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-sans font-medium text-sm truncate" style={{ color: '#5D4432' }}>{item.productTitle}</p>
                    <p className="text-xs" style={{ color: '#3E2B1E', opacity: 0.6 }}>{item.variantTitle}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="w-7 h-7 rounded-full border flex items-center justify-center text-sm" style={{ borderColor: '#E9E3DD', color: '#5D4432' }}>−</button>
                        <span className="font-mono text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="w-7 h-7 rounded-full border flex items-center justify-center text-sm" style={{ borderColor: '#E9E3DD', color: '#5D4432' }}>+</button>
                      </div>
                      <span className="font-mono font-semibold text-sm" style={{ color: '#ff6700' }}>₹{(item.price * item.quantity).toFixed(0)}</span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.variantId)} className="self-start" style={{ color: '#3E2B1E', opacity: 0.4 }} aria-label="Remove">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t px-6 py-4 space-y-4" style={{ borderColor: '#E9E3DD' }}>
            <div className="flex justify-between items-center">
              <span className="font-sans font-medium" style={{ color: '#5D4432' }}>Subtotal</span>
              <span className="font-mono font-bold text-lg" style={{ color: '#5D4432' }}>₹{subtotal.toFixed(0)}</span>
            </div>
            <p className="text-xs text-center" style={{ color: '#3E2B1E', opacity: 0.6 }}>Delivery & taxes calculated at checkout</p>
            <button onClick={() => alert('Checkout will connect to Shopify on deploy')} className="btn-primary w-full text-center">
              Checkout — ₹{subtotal.toFixed(0)}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
