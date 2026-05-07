import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cafe-primary to-cafe-text text-white">
      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-16 md:py-24 lg:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-pill px-4 py-2 mb-6">
              <span className="text-jnf-orange text-lg">🔥</span>
              <span className="text-sm font-sans font-medium text-white/90">Made Fresh Daily</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.75rem] text-white leading-[1.1] mb-4">
              Kota's Favourite Kachori
            </h1>
            <p className="font-sans text-xl md:text-2xl text-jnf-orange font-medium mb-2">Since 1971</p>
            <p className="text-white/80 text-lg font-sans leading-relaxed mb-8 max-w-lg">
              Authentic Rajasthani kachori, crispy samosas, fresh jalebi & traditional namkeen — made daily in the heart of Kota with recipes passed down through generations.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="btn-primary bg-jnf-orange text-white border-2 border-jnf-orange hover:bg-jnf-orange/90">
                Order Now
              </Link>
              <Link href="/collections/fresh-items" className="btn-on-dark border-2 border-white text-white hover:bg-white/10">
                View Menu
              </Link>
            </div>
          </div>

          {/* Hero Image / Visual */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-0 rounded-3xl bg-jnf-orange/20 rotate-6" />
              <div className="absolute inset-0 rounded-3xl bg-white/5 -rotate-3" />
              <div className="relative rounded-3xl overflow-hidden border-4 border-white/20 aspect-square bg-cafe-secondary flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4">🥟</div>
                  <p className="font-display text-2xl text-cafe-primary">Pyaaz Kachori</p>
                  <p className="text-cafe-text/60 text-sm mt-2">Our signature dish</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="bg-black/20 backdrop-blur-sm border-t border-white/10">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm text-white/90 font-sans">
            <div className="flex items-center gap-2">
              <span className="text-jnf-orange font-bold">4.2★</span> Google
            </div>
            <div className="flex items-center gap-2">
              <span className="text-jnf-orange font-bold">4.1★</span> Zomato
            </div>
            <div className="flex items-center gap-2">
              <span className="text-jnf-orange font-bold">1000+</span> Daily Customers
            </div>
            <div className="flex items-center gap-2">
              <span className="text-jnf-orange font-bold">50+</span> Years of Taste
            </div>
            <div className="flex items-center gap-2">
              <span className="text-jnf-orange font-bold">2</span> Kota Locations
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
