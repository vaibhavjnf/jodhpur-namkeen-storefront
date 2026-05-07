import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/shopify';

export default async function ProductsPage() {
  const { products: { edges } } = await getProducts(50);
  const products = edges.map((e) => e.node);

  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
      <div className="mb-10">
        <h1 className="font-display text-3xl md:text-4xl text-cafe-primary mb-2">All Products</h1>
        <p className="text-cafe-text/60">Browse our complete menu of fresh snacks & packaged namkeens.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🥟</div>
          <p className="text-cafe-text/60 text-lg">No products found. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
