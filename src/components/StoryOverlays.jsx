import { useMemo, useState } from 'react';
import { BOX_OPTIONS, CRAFT_CARDS, FLAVORS } from '../data/donutStory';

export function StoryOverlays({
  activeFlavorId,
  progressBarRef,
  onNavigate,
  onAddBox,
}) {
  const [selectedBoxId, setSelectedBoxId] = useState(BOX_OPTIONS[1].id);
  const [fulfillment, setFulfillment] = useState('pickup');
  const [boxQty, setBoxQty] = useState(1);

  const selectedBox = useMemo(
    () => BOX_OPTIONS.find((b) => b.id === selectedBoxId) || BOX_OPTIONS[0],
    [selectedBoxId]
  );

  const activeFlavor = useMemo(
    () => FLAVORS.find((f) => f.id === activeFlavorId) || FLAVORS[0],
    [activeFlavorId]
  );

  const totalPrice = selectedBox.price * boxQty;

  return (
    <>
      {/* Scroll-Coupled Storyboard with varied vertical & staggered rhythm */}
      <div
        className="pointer-events-none relative -mt-[100vh] w-full"
        style={{ zIndex: 'var(--z-overlay)' }}
      >
        {/* 0% - 25%: Hero Section */}
        <section className="flex min-h-screen w-full items-end px-6 pb-12 pt-24 sm:px-10 md:items-center md:pb-0 lg:px-14">
          <div className="pointer-events-auto w-full md:w-[40%] md:max-w-[490px]">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[var(--color-strawberry-deep)]">
              Freshly Baked 6 AM · Same-Day Delivery
            </p>

            <h1
              className="font-display font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--color-cocoa)]"
              style={{ fontSize: 'clamp(3.25rem, 5.8vw, 5.4rem)' }}
            >
              Pastel
              <br />
              <span className="italic" style={{ color: 'var(--color-strawberry-deep)' }}>
                Brioche,
              </span>
              <br />
              Glazed Warm.
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--color-cocoa-muted)] sm:text-lg">
              24-hour Normandy butter brioche dipped in pressed strawberry puree,
              ceremonial Uji matcha, and 70% Belgian cocoa.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate(0.95)}
                className="inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full px-7 text-sm font-semibold text-[var(--color-cream-soft)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)]"
                style={{
                  backgroundColor: 'var(--color-cocoa)',
                  boxShadow: 'var(--shadow-button)',
                }}
              >
                Order a Box — From $22
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => onNavigate(0.63)}
                className="min-h-[44px] cursor-pointer text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-cocoa)] underline underline-offset-8 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-cocoa)]"
              >
                Explore 3 Glazes ↓
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-border)] pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-cocoa-muted)]">
              <span>Strawberry Dream</span>
              <span aria-hidden="true">·</span>
              <span>Kyoto Matcha</span>
              <span aria-hidden="true">·</span>
              <span>Belgian Cocoa</span>
            </div>
          </div>
        </section>

        {/* 25% - 55%: Ingredients & Craft (Staggered editorial rhythm) */}
        <section className="flex min-h-[110vh] w-full items-center px-6 pb-16 pt-28 sm:px-10 lg:px-14">
          <div className="pointer-events-auto w-full md:w-[41%] md:max-w-[490px]">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-strawberry-deep)]">
              Real Ingredients · Zero Artificial Dyes
            </p>
            <h2
              className="font-display mt-2 font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--color-cocoa)]"
              style={{ fontSize: 'clamp(2.35rem, 4vw, 3.6rem)' }}
            >
              Baked from scratch at 6 AM.
            </h2>

            <div className="mt-8 flex flex-col gap-5">
              {CRAFT_CARDS.map((card, index) => (
                <article
                  key={card.id}
                  className={`border-l-2 border-[var(--color-border-strong)] pl-5 transition-transform duration-300 ${
                    index === 1 ? 'md:ml-6' : ''
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-sm italic text-[var(--color-strawberry-deep)]">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[var(--color-cocoa)] sm:text-2xl">
                        {card.title}
                      </h3>
                    </div>
                    <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-cocoa-muted)]">
                      {card.spec}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-cocoa-muted)] sm:text-base">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 55% - 80%: Signature Glaze Menu */}
        <section className="flex min-h-screen w-full items-center px-6 pb-16 pt-28 sm:px-10 lg:px-14">
          <div className="pointer-events-auto w-full md:w-[39%] md:max-w-[460px]">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-cocoa-muted)]">
              Inside Every Assortment Box
            </p>
            <h2
              className="font-display mt-2 font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--color-cocoa)]"
              style={{ fontSize: 'clamp(2.35rem, 4vw, 3.5rem)' }}
            >
              Three signature glazes.
            </h2>

            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Donut flavors">
              {FLAVORS.map((flavor) => {
                const isActive = flavor.id === activeFlavor.id;
                return (
                  <button
                    key={flavor.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onNavigate(flavor.targetProgress)}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)] ${
                      isActive
                        ? 'border-[var(--color-cocoa)] bg-[var(--color-cocoa)] text-[var(--color-cream-soft)]'
                        : 'border-[var(--color-border-strong)] bg-[var(--color-cream-glass)] text-[var(--color-cocoa)] backdrop-blur-md hover:bg-[var(--color-cream-soft)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full border border-[var(--color-border)]"
                      style={{ backgroundColor: flavor.swatch }}
                    />
                    {flavor.name}
                  </button>
                );
              })}
            </div>

            <div className="glass-pastel mt-5 rounded-[var(--radius-card)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-cocoa-muted)]">
                <span>{activeFlavor.profile}</span>
                <span>{activeFlavor.origin}</span>
              </div>

              <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--color-cocoa)]">
                {activeFlavor.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[var(--color-cocoa-muted)] sm:text-base">
                {activeFlavor.note}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--color-border)] pt-4 text-xs">
                <div>
                  <div className="font-bold uppercase tracking-[0.14em] text-[var(--color-cocoa-muted)]">
                    Paired With
                  </div>
                  <div className="mt-1 font-semibold text-[var(--color-cocoa)]">
                    {activeFlavor.pairing}
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between font-bold uppercase tracking-[0.14em] text-[var(--color-cocoa-muted)]">
                    <span>Sweetness</span>
                    <span className="tabular-nums">{activeFlavor.sweetness}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--color-cocoa-soft)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${activeFlavor.sweetness}%`,
                        backgroundColor: activeFlavor.swatch,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 80% - 100%: Pastry Box Finale & CTA */}
        <section className="flex min-h-[90vh] w-full items-center px-6 pb-16 pt-28 sm:px-10 lg:px-14">
          <div className="pointer-events-auto glass-pastel w-full rounded-[var(--radius-card)] p-6 sm:p-8 md:w-[39%] md:max-w-[460px]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-mint-deep)]">
                Ready Today
              </span>
              <span
                className="rounded-full px-3 py-1 text-[11px] font-semibold text-[var(--color-cocoa)]"
                style={{ backgroundColor: 'var(--color-mint)' }}
              >
                Mint Keepsake Box
              </span>
            </div>

            <h2
              className="font-display mt-2 font-semibold leading-[1.04] tracking-[-0.02em] text-[var(--color-cocoa)]"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)' }}
            >
              Order your pastry box.
            </h2>

            <div className="mt-5 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Box size">
              {BOX_OPTIONS.map((option) => {
                const isSelected = option.id === selectedBox.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedBoxId(option.id)}
                    className={`flex min-h-[66px] cursor-pointer flex-col items-start justify-center rounded-[var(--radius-sm)] border p-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)] ${
                      isSelected
                        ? 'border-[var(--color-cocoa)] bg-[var(--color-cocoa)] text-[var(--color-cream-soft)]'
                        : 'border-[var(--color-border)] bg-[var(--color-cream-soft)] text-[var(--color-cocoa)] hover:border-[var(--color-border-strong)]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between text-base font-semibold">
                      <span>{option.label}</span>
                      <span className="tabular-nums">${option.price}</span>
                    </div>
                    <span
                      className={`mt-1 text-[11px] ${
                        isSelected ? 'text-[var(--color-cream)]/80' : 'text-[var(--color-cocoa-muted)]'
                      }`}
                    >
                      {option.perDonut}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-3.5 text-xs font-medium text-[var(--color-cocoa-muted)]">
              Includes: {selectedBox.contents.join(' · ')}
            </p>

            {/* Pickup / Delivery Switch */}
            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-1">
              {[
                { id: 'pickup', label: 'Studio Pickup · Free' },
                { id: 'courier', label: 'Same-Day Courier' },
              ].map((mode) => {
                const active = fulfillment === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setFulfillment(mode.id)}
                    className={`min-h-[38px] cursor-pointer rounded-full text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[var(--color-cocoa)] text-[var(--color-cream-soft)]'
                        : 'text-[var(--color-cocoa-muted)] hover:text-[var(--color-cocoa)]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Decrease box quantity"
                  onClick={() => setBoxQty((q) => Math.max(1, q - 1))}
                  disabled={boxQty <= 1}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-cream-soft)] text-lg font-semibold text-[var(--color-cocoa)] transition-colors hover:bg-[var(--color-cocoa-soft)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)]"
                >
                  −
                </button>
                <span className="w-7 text-center text-base font-bold tabular-nums text-[var(--color-cocoa)]">
                  {boxQty}
                </span>
                <button
                  type="button"
                  aria-label="Increase box quantity"
                  onClick={() => setBoxQty((q) => Math.min(10, q + 1))}
                  disabled={boxQty >= 10}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-cream-soft)] text-lg font-semibold text-[var(--color-cocoa)] transition-colors hover:bg-[var(--color-cocoa-soft)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)]"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-cocoa-muted)]">
                  Total ({fulfillment === 'pickup' ? 'Pickup' : 'Courier'})
                </div>
                <div className="font-display text-3xl font-semibold tabular-nums text-[var(--color-cocoa)]">
                  ${totalPrice}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onAddBox(
                  {
                    ...selectedBox,
                    subtitle: `${selectedBox.subtitle} · ${
                      fulfillment === 'pickup' ? 'Studio Pickup' : 'Same-Day Courier'
                    }`,
                  },
                  boxQty
                )
              }
              className="mt-4 flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-[var(--color-cream-soft)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)]"
              style={{
                backgroundColor: 'var(--color-cocoa)',
                boxShadow: 'var(--shadow-button)',
              }}
            >
              Add Box to Order — ${totalPrice}
            </button>
          </div>
        </section>
      </div>

      {/* Subtle 2px bottom scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-0 right-0 h-[2px] bg-[var(--color-cocoa-soft)]"
        style={{ zIndex: 'var(--z-nav)' }}
      >
        <div
          ref={progressBarRef}
          className="h-full"
          style={{
            width: '0%',
            background:
              'linear-gradient(90deg, var(--color-strawberry-deep) 0%, var(--color-mint-deep) 100%)',
          }}
        />
      </div>
    </>
  );
}
