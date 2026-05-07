import Link from 'next/link';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { getProducts, getCollections } from '@/lib/shopify';


const COLLECTION_ORDER = ['fresh-items', 'packaged-namkeens', 'combos', 'bulk-orders'];

const COLLECTION_EMOJIS: Record<string, string> = {
  'fresh-items': '🔥',
  'packaged-namkeens': '📦',
  'combos': '🎁',
  'bulk-orders': '🛒',
};

export default async function HomePage() {
  const [{ products: { edges: productEdges } }, { collections: { edges: collectionEdges } }] = await Promise.all([
    getProducts(8),
    getCollections(),
  ]);

  const products = productEdges.map((e) => e.node);
  const collections = collectionEdges.map((e) => e.node);

  // Sort collections by our preferred order
  const sortedCollections = COLLECTION_ORDER.map((handle) => collections.find((c) => c.handle === handle)).filter(Boolean);

  return (
    <>
      <Hero />

      {/* Collection Categories */}
      <section className="section-padding">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-cafe-primary text-center mb-3">Order by Category</h2>
          <p className="text-cafe-text/60 text-center mb-10 max-w-lg mx-auto">From fresh-made kachoris to packaged namkeens — everything made with love in Kota.</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {sortedCollections.map((col) => (
              <Link
                key={col!.id}
                href={`/collections/${col!.handle}`}
                className="card p-6 md:p-8 text-center group hover:bg-cafe-primary transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl mb-3">{COLLECTION_EMOJIS[col!.handle] || '🥟'}</div>
                <h3 className="font-sans font-semibold text-cafe-primary group-hover:text-white transition-colors text-base md:text-lg mb-1">
                  {col!.title}
                </h3>
                <p className="text-cafe-text/60 group-hover:text-white/70 text-sm transition-colors">
                  {col!.productsCount ?? ''} items
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-cafe-secondary/30">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-cafe-primary mb-2">Fresh Today</h2>
              <p className="text-cafe-text/60">Our most popular items, made fresh this morning.</p>
            </div>
            <Link href="/products" className="hidden md:inline-flex btn-secondary text-sm">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link href="/products" className="btn-secondary text-sm">View All Products →</Link>
          </div>
        </div>
      </section>

      {/* Our Story Teaser */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-jnf-orange/10 rounded-pill px-3 py-1 text-sm font-sans font-semibold text-jnf-orange mb-4">
                🏪 Our Story
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-cafe-primary mb-4">
                A Legacy of Taste Since 1971
              </h2>
              <p className="text-cafe-text/70 text-lg leading-relaxed mb-6">
                For over 50 years, Jodhpur Namkeen has been Kota's most beloved kachori shop. What started as a small stall in Gumanpura has become a local institution — known for our signature Pyaaz Kachori, crispy Jodhpuri Samosa, and the sweetest Kesar Jalebi in Rajasthan.
              </p>
              <p className="text-cafe-text/70 leading-relaxed mb-6">
                Every morning, we start fresh. No shortcuts. No artificial anything. Just traditional recipes, quality ingredients, and the same commitment to taste that made us famous five decades ago.
              </p>
              <Link href="/about" className="btn-secondary">Read Our Full Story →</Link>
            </div>
            <div className="bg-cafe-primary rounded-2xl p-8 md:p-12 text-center">
              <div className="text-6xl mb-6">👨‍🍳</div>
              <blockquote className="font-sans text-white/90 text-lg italic leading-relaxed mb-4">
                "We don&apos;t just make kachori. We make the kachori your grandmother would be proud of."
              </blockquote>
              <p className="text-jnf-orange font-sans font-semibold">— Jodhpur Namkeen Family</p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div>
                  <p className="font-display text-3xl text-jnf-orange">50+</p>
                  <p className="text-white/60 text-sm">Years</p>
                </div>
                <div>
                  <p className="font-display text-3xl text-jnf-orange">30+</p>
                  <p className="text-white/60 text-sm">Products</p>
                </div>
                <div>
                  <p className="font-display text-3xl text-jnf-orange">2</p>
                  <p className="text-white/60 text-sm">Locations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-cafe-primary py-12">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
          <h2 className="font-display text-2xl md:text-3xl text-white mb-4">Ready to taste the tradition?</h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">Order online for pickup or find us at our Gumanpura or Talwandi locations.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/products" className="btn-primary bg-jnf-orange text-white border-2 border-jnf-orange">
              Order Online
            </Link>
            <a href="tel:+919828403100" className="btn-on-dark border-2 border-white text-white hover:bg-white/10">
              📞 Call: +91 98284 03100
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
