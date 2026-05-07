'use client';

import { useCart } from '@/components/CartContext';
import type { ShopifyProduct } from '@/lib/types';
import { getProductImage } from '@/lib/types';

interface AddToCartButtonProps {
  product: ShopifyProduct;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem, toggleDrawer } = useCart();
  const variant = product.variants.edges[0]?.node;
  const price = parseFloat(product.priceRange.minVariantPrice.amount);
  const image = getProductImage(product.handle) || product.images.edges[0]?.node?.url || null;

  const handleClick = () => {
    if (!variant) return;
    addItem({
      variantId: variant.id,
      productTitle: product.title,
      productHandle: product.handle,
      variantTitle: variant.title,
      price,
      quantity: 1,
      image,
    });
    toggleDrawer(true);
  };

  if (!variant) return null;

  return (
    <button onClick={handleClick} className="btn-primary w-full" disabled={!variant.availableForSale}>
      {variant.availableForSale ? `Add to Cart — ₹${price.toFixed(0)}` : 'Out of Stock'}
    </button>
  );
}
