import Image from 'next/image';
import Link from 'next/link';
import type { ShopifyProduct } from '@/lib/types';
import { getProductImage } from '@/lib/types';

interface ProductCardProps {
  product: ShopifyProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const price = parseFloat(product.priceRange.minVariantPrice.amount);
  const compareAt = product.compareAtPriceRange?.minVariantPrice?.amount;
  const isOnSale = compareAt && parseFloat(compareAt) > price;
  const defaultVariant = product.variants.edges[0]?.node;
  const localImage = getProductImage(product.handle);
  const shopifyImage = product.images.edges[0]?.node?.url;
  const imageUrl = localImage || shopifyImage;
  const imageAlt = product.title;

  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="card overflow-hidden">
        {/* Image */}
        <div className="aspect-square bg-cafe-surface overflow-hidden relative">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl bg-cafe-surface">
              🥟
            </div>
          )}
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.tags.includes('fresh') && (
              <span className="bg-semantic-success text-white text-[11px] font-sans font-semibold uppercase tracking-wider px-2 py-1 rounded-sm">Fresh</span>
            )}
            {isOnSale && (
              <span className="bg-jnf-orange text-white text-[11px] font-sans font-semibold uppercase tracking-wider px-2 py-1 rounded-sm">Sale</span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-sans font-semibold text-cafe-primary text-base leading-tight mb-1 group-hover:text-jnf-orange transition-colors line-clamp-2">
            {product.title}
          </h3>
          {defaultVariant && (
            <p className="text-cafe-text/60 text-xs mb-2">{defaultVariant.title}</p>
          )}
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-jnf-orange text-lg">₹{price.toFixed(0)}</span>
            {isOnSale && (
              <span className="font-mono text-cafe-text/40 text-sm line-through">₹{parseFloat(compareAt!).toFixed(0)}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
