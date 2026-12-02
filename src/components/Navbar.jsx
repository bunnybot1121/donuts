export function Navbar({ onNavigate, onOpenDrawer, cartCount }) {
  return (
    <header
      className="fixed top-0 left-0 right-0 h-[72px] border-b border-[var(--color-border)] px-6 sm:px-10 lg:px-14"
      style={{
        zIndex: 'var(--z-nav)',
        backgroundColor: 'var(--color-studio)',
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="flex h-full items-center justify-between"
      >
        <button
          type="button"
          onClick={() => onNavigate(0)}
          className="group flex min-h-[44px] cursor-pointer items-baseline gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-cocoa)]"
        >
          <span className="font-display text-xl font-semibold tracking-tight text-[var(--color-cocoa)] sm:text-2xl">
            Crumb &amp; Glaze
          </span>
          <span className="hidden text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-cocoa-muted)] sm:inline">
            Patisserie
          </span>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {[
            { label: 'Craft', target: 0.36 },
            { label: 'Glazes', target: 0.63 },
            { label: 'Boxes', target: 0.96 },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.target)}
              className="relative min-h-[44px] cursor-pointer text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-cocoa-muted)] transition-colors duration-200 hover:text-[var(--color-cocoa)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)] after:absolute after:bottom-2.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-[var(--color-cocoa)] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenDrawer}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full px-5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-cream-soft)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)]"
          style={{
            backgroundColor: 'var(--color-cocoa)',
            boxShadow: 'var(--shadow-button)',
          }}
        >
          <span>Bag</span>
          <span
            className="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums text-[var(--color-cocoa)]"
            style={{
              backgroundColor:
                cartCount > 0 ? 'var(--color-strawberry)' : 'var(--color-cream)',
            }}
          >
            {cartCount}
          </span>
        </button>
      </nav>
    </header>
  );
}
