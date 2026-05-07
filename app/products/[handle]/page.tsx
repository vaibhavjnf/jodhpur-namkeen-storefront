import { notFound } from 'next/navigation';
import Image from 'next/image';
import AddToCartButton from '@/components/AddToCartButton';
import { getProduct } from '@/lib/shopify';
import { getProductImage } from '@/lib/types';
import type { ShopifyImage, ShopifyVariant } from '@/lib/types';

interface Props {
  params: Promise<{ handle: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  let product;
  try {
    const data = await getProduct(handle);
    product = data.productByHandle;
  } catch {
    notFound();
  }

  if (!product) notFound();

  const price = parseFloat(product.priceRange.minVariantPrice.amount);
  const compareAt = product.compareAtPriceRange?.minVariantPrice?.amount;
  const isOnSale = compareAt && parseFloat(compareAt) > price;
  const localImage = getProductImage(product.handle);
  const shopifyImage = product.images.edges[0]?.node?.url;
  const imageUrl = localImage || shopifyImage;
  const allImages = product.images.edges.map((e: { node: ShopifyImage | null }) => e.node).filter((n: ShopifyImage | null): n is ShopifyImage => !!n);
  if (localImage && !allImages.find((img: ShopifyImage) => img.url === localImage)) {
    allImages.unshift({ url: localImage, altText: product.title });
  }

  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div>
          <div className="aspect-square bg-cafe-surface rounded-2xl overflow-hidden mb-4">
            {imageUrl ? (
              <Image src={imageUrl} alt={product.title} width={600} height={600} className="w-full h-full object-cover" priority />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-8xl">🥟</div>
            )}
          </div>
          {allImages.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {allImages.slice(0, 4).map((img: ShopifyImage, i: number) => (
                <div key={i} className="aspect-square bg-cafe-surface rounded-lg overflow-hidden">
                  <Image src={img.url} alt={img.altText || product.title} width={150} height={150} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            {product.tags.includes('fresh') && (
              <span className="bg-semantic-success text-white text-[11px] font-sans font-semibold uppercase tracking-wider px-2 py-1 rounded-sm">Fresh</span>
            )}
            {isOnSale && (
              <span className="bg-jnf-orange text-white text-[11px] font-sans font-semibold uppercase tracking-wider px-2 py-1 rounded-sm">Sale</span>
            )}
          </div>

          <h1 className="font-display text-3xl md:text-4xl text-cafe-primary mb-2">{product.title}</h1>

          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono font-bold text-jnf-orange text-2xl">₹{price.toFixed(0)}</span>
            {isOnSale && (
              <span className="font-mono text-cafe-text/40 text-lg line-through">₹{parseFloat(compareAt!).toFixed(0)}</span>
            )}
          </div>

          {product.descriptionHtml && (
            <div className="prose prose-sm text-cafe-text/80 mb-8 leading-relaxed" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
          )}

          {/* Variant selector */}
          {product.variants.edges.length > 1 && (
            <div className="mb-6">
              <label className="block font-sans font-semibold text-cafe-primary text-sm mb-3">Select Size</label>
              <div className="flex flex-wrap gap-2">
                {product.variants.edges.map(({ node: variant }: { node: ShopifyVariant }) => (
                  <button
                    key={variant.id}
                    className={`px-4 py-2 rounded-pill border-2 text-sm font-sans font-medium transition-all ${
                      variant.availableForSale
                        ? 'border-cafe-secondary text-cafe-primary hover:border-cafe-primary'
                        : 'border-cafe-secondary/30 text-cafe-text/30 cursor-not-allowed'
                    }`}
                    disabled={!variant.availableForSale}
                  >
                    {variant.title} — ₹{parseFloat(variant.price.amount).toFixed(0)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <AddToCartButton product={product} />

          {/* Trust */}
          <div className="mt-8 pt-6 border-t border-cafe-secondary space-y-3 text-sm text-cafe-text/60">
            <p className="flex items-center gap-2">
              <span className="text-jnf-orange">✓</span> Made fresh daily
            </p>
            <p className="flex items-center gap-2">
              <span className="text-jnf-orange">✓</span> No artificial preservatives
            </p>
            <p className="flex items-center gap-2">
              <span className="text-jnf-orange">✓</span> Pickup from Gumanpura or Talwandi
            </p>
            <p className="flex items-center gap-2">
              <span className="text-jnf-orange">✓</span> Order by phone: <a href="tel:+919828403100" className="text-jnf-orange font-medium">+91 98284 03100</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
