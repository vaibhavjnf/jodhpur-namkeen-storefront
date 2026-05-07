export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl text-cafe-primary mb-6">Our Story</h1>
        <div className="prose prose-lg text-cafe-text/80 leading-relaxed space-y-6">
          <p>
            Since 1971, Jodhpur Namkeen has been a cornerstone of Kota's food culture. What started as a humble kachori stall in Gumanpura has grown into one of Rajasthan's most beloved snack institutions — known not just across Kota, but by visitors who make it a point to stop by whenever they're in town.
          </p>
          <p>
            Our founder began with a simple promise: make every kachori as if it were for your own family. No shortcuts. No artificial ingredients. Just fresh oil, quality flour, and the same spicing recipes that have been passed down through generations.
          </p>
          <p>
            Today, we operate two locations in Kota — our original Gumanpura branch on Kotri Road, and our Talwandi outlet — serving over a thousand customers daily. Our menu has grown from just kachori to include crispy Jodhpuri Samosas, golden Kesar Jalebi, tangy Dahi Kachori, wholesome Khaman, and a range of packaged namkeens that let you take the taste of Kota home with you.
          </p>
          <p>
            Every morning at 5 AM, our team begins preparing the day's fresh items. The dough is made fresh. The potato filling is spiced by hand. The jalebi batter is fermented overnight. Because that's how it's supposed to be done — and our customers can taste the difference.
          </p>
          <p>
            Whether you&apos;re a Kota local who's been coming here since childhood or a first-time visitor who discovered us through a friend, we want every bite to feel like coming home.
          </p>
          <p className="text-cafe-primary font-semibold">
            This is Kota's kachori. This is Jodhpur Namkeen. Since 1971.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="font-display text-xl text-cafe-primary mb-3">📍 Gumanpura (Main)</h3>
            <p className="text-cafe-text/70 text-sm mb-2">399, Gumanpura, Main Road, Chawani, Kota, Rajasthan 324007</p>
            <p className="text-jnf-orange font-mono text-sm">+91 98284 03100</p>
          </div>
          <div className="card p-6">
            <h3 className="font-display text-xl text-cafe-primary mb-3">📍 Talwandi</h3>
            <p className="text-cafe-text/70 text-sm mb-2">South Side, Talwandi Kota, Rajasthan</p>
            <p className="text-cafe-text/50 text-sm">Call main branch for hours</p>
          </div>
        </div>
      </div>
    </div>
  );
}
