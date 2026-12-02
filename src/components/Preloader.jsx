export function Preloader({ progress, isReady }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading patisserie experience ${progress}%`}
      className={`fixed inset-0 flex flex-col items-center justify-center px-6 transition-all duration-700 ${
        isReady ? 'pointer-events-none opacity-0 scale-[1.02]' : 'opacity-100 scale-100'
      }`}
      style={{
        zIndex: 'var(--z-preloader)',
        backgroundColor: 'var(--color-cream)',
      }}
    >
      <div className="w-full max-w-sm text-center">
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-cream-soft)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-cocoa-muted)]">
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--color-strawberry-deep)' }}
          />
          Atelier Crumb &amp; Glaze
        </div>

        <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-cocoa)] sm:text-4xl">
          Warming the glaze
        </h1>
        <p className="mt-2 text-sm text-[var(--color-cocoa-muted)]">
          Preparing 165 studio frames for silky scroll
        </p>

        <div className="mt-8">
          <div className="mb-2.5 flex items-center justify-between text-xs font-semibold tracking-wider text-[var(--color-cocoa)]">
            <span>LOADING FRAMES</span>
            <span className="tabular-nums">{progress}%</span>
          </div>

          <div
            className="h-2.5 w-full overflow-hidden rounded-full p-0.5"
            style={{
              backgroundColor: 'var(--color-cocoa-soft)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-150 ease-out"
              style={{
                width: `${progress}%`,
                background:
                  'linear-gradient(90deg, var(--color-strawberry) 0%, var(--color-mint) 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
