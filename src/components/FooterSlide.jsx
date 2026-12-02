export function FooterSlide({ onNavigate }) {
  return (
    <footer
      className="relative w-full rounded-t-[2rem] border-t border-[var(--color-border)] px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      style={{
        zIndex: 'var(--z-nav)',
        backgroundColor: 'var(--color-mint-soft)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Story */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-mint-deep)]">
              Atelier &amp; Flagship Bakery
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[var(--color-cocoa)] sm:text-5xl">
              Crumb &amp; Glaze
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-cocoa-muted)]">
              Small-batch 24-hour Normandy butter brioche donuts, hand-dipped every morning in
              real fruit reductions, ceremonial Uji matcha, and 70% Belgian cocoa.
            </p>

            <button
              type="button"
              onClick={() => onNavigate(0)}
              className="mt-7 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-cream-soft)] px-5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-cocoa)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-cocoa)] hover:text-[var(--color-cream-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)]"
            >
              Back to Top ↑
            </button>
          </div>

          {/* Address, Hours & Contact */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-cocoa)]">
                Visit Us
              </h3>
              <address className="mt-3 not-italic text-sm leading-relaxed text-[var(--color-cocoa-muted)]">
                42 Mercer Street, Suite 3B
                <br />
                SoHo, New York, NY 10013
              </address>
              <p className="mt-3 text-xs font-semibold text-[var(--color-mint-deep)]">
                Same-day local courier available
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-cocoa)]">
                Bakery Hours
              </h3>
              <dl className="mt-3 space-y-1.5 text-sm text-[var(--color-cocoa-muted)]">
                <div>
                  <dt className="font-semibold text-[var(--color-cocoa)]">Tue – Fri</dt>
                  <dd>6:00 AM – 6:30 PM</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-cocoa)]">Sat – Sun</dt>
                  <dd>7:00 AM – 7:00 PM</dd>
                </div>
                <div className="text-xs italic">Closed Mondays for dough prep</div>
              </dl>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-cocoa)]">
                Menu &amp; Contact
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--color-cocoa-muted)]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate(0.36)}
                    className="cursor-pointer transition-colors hover:text-[var(--color-cocoa)]"
                  >
                    Craft &amp; Ingredients
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate(0.63)}
                    className="cursor-pointer transition-colors hover:text-[var(--color-cocoa)]"
                  >
                    Signature Glazes
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate(0.96)}
                    className="cursor-pointer transition-colors hover:text-[var(--color-cocoa)]"
                  >
                    Order Pastry Box
                  </button>
                </li>
                <li className="pt-2 text-xs font-semibold text-[var(--color-cocoa)]">
                  hello@crumbandglaze.com
                </li>
                <li className="text-xs">+1 (212) 555-0194</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-cocoa-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Crumb &amp; Glaze Patisserie. Handcrafted daily.</p>
          <p>Allergens: Contains Wheat, Normandy Dairy &amp; Cage-Free Eggs · 100% Vegetarian</p>
        </div>
      </div>
    </footer>
  );
}
