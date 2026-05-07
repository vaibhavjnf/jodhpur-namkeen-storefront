import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-cafe-primary text-cafe-secondary">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl text-white mb-4">Jodhpur Namkeen</h3>
            <p className="text-cafe-secondary/80 text-sm leading-relaxed">
              Authentic Rajasthani kachori, samosa, jalebi & namkeen from the heart of Kota since 1971. Made fresh daily with traditional recipes.
            </p>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-4 text-sm uppercase tracking-wider">Locations</h4>
            <div className="space-y-4 text-sm text-cafe-secondary/80">
              <div>
                <p className="font-medium text-cafe-secondary">Gumanpura (Main)</p>
                <p>399, Gumanpura, Main Road, Chawani, Kota, Rajasthan 324007</p>
                <p className="text-jnf-orange font-mono mt-1">+91 98284 03100</p>
              </div>
              <div>
                <p className="font-medium text-cafe-secondary">Talwandi</p>
                <p>South Side, Talwandi, Kota, Rajasthan</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="text-cafe-secondary/80 hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/collections/fresh-items" className="text-cafe-secondary/80 hover:text-white transition-colors">Fresh Items</Link></li>
              <li><Link href="/collections/packaged-namkeens" className="text-cafe-secondary/80 hover:text-white transition-colors">Packaged Namkeens</Link></li>
              <li><Link href="/collections/combos" className="text-cafe-secondary/80 hover:text-white transition-colors">Combos</Link></li>
              <li><Link href="/about" className="text-cafe-secondary/80 hover:text-white transition-colors">Our Story</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <div className="space-y-3 text-sm text-cafe-secondary/80">
              <p>Open daily: 7:00 AM – 9:00 PM</p>
              <a
                href="https://instagram.com/jodhpurnamkeen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-jnf-orange hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                @jodhpurnamkeen
              </a>
              <a
                href="https://zomato.com/kota/jodhpur-namkeen-chawani"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-cafe-secondary/80 hover:text-white transition-colors"
              >
                ⭐ 4.1 on Zomato
              </a>
              <a
                href="https://google.com/search?q=jodhpur+namkeen+kota"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-cafe-secondary/80 hover:text-white transition-colors"
              >
                ⭐ 4.2 on Google
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cafe-secondary/60">
          <p>© {new Date().getFullYear()} Jodhpur Namkeen, Kota. All rights reserved.</p>
          <p>Made with ❤️ in Kota, Rajasthan • Since 1971</p>
        </div>
      </div>
    </footer>
  );
}
