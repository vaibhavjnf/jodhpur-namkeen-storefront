import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { getCollection } from '@/lib/shopify';
import type { ShopifyProduct } from '@/lib/types';

interface Props {
  params: Promise<{ handle: string }>;
}

export default async function CollectionPage({ params }: Props) {
  const { handle } = await params;
  let collection;
  try {
    const data = await getCollection(handle);
    collection = data.collectionByHandle;
  } catch {
    notFound();
  }

  if (!collection) notFound();

  const products = collection.products.edges.map((e: { node: ShopifyProduct }) => e.node);

  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
      <div className="mb-10">
        <h1 className="font-display text-3xl md:text-4xl text-cafe-primary mb-2">{collection.title}</h1>
        {collection.description && <p className="text-cafe-text/60 max-w-2xl">{collection.description}</p>}
        <p className="text-cafe-text/40 text-sm mt-2">{products.length} products</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {products.map((product: ShopifyProduct) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🥟</div>
          <p className="text-cafe-text/60 text-lg">No products in this collection yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
