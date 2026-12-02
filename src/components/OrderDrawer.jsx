import { useEffect, useState } from 'react';

export function OrderDrawer({ isOpen, onClose, items, onUpdateQty, onClearCart }) {
  const [status, setStatus] = useState('idle'); // idle | submitting | confirmed

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    setStatus('submitting');
    setTimeout(() => {
      setStatus('confirmed');
      onClearCart();
    }, 650);
  };

  const handleClose = () => {
    if (status === 'confirmed') setStatus('idle');
    onClose();
  };

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 transition-opacity duration-300 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      style={{ zIndex: 'var(--z-drawer)' }}
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-[var(--color-cocoa)]/30 backdrop-blur-xs"
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your Pastry Order"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col p-6 transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          backgroundColor: 'var(--color-cream)',
          boxShadow: 'var(--shadow-drawer)',
          borderLeft: '1px solid var(--color-border)',
        }}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-cocoa-muted)]">
              Crumb &amp; Glaze
            </span>
            <h2 className="font-display text-2xl font-semibold text-[var(--color-cocoa)]">
              Your Pastry Bag
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order drawer"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-cream-soft)] text-[var(--color-cocoa)] transition-colors hover:bg-[var(--color-cocoa-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)]"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-5">
          {status === 'confirmed' ? (
            <div
              className="rounded-[var(--radius-card)] p-6 text-center"
              style={{
                backgroundColor: 'var(--color-mint-soft)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div
                className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: 'var(--color-mint)' }}
              >
                <svg viewBox="0 0 20 20" className="h-6 w-6 text-[var(--color-cocoa)]" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-[var(--color-cocoa)]">
                Box reserved!
              </h3>
              <p className="mt-2 text-sm text-[var(--color-cocoa-muted)]">
                Our bakers are glazing your batch fresh. Confirmation details are ready for pickup.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--color-cocoa)] px-5 text-sm font-semibold text-[var(--color-cream-soft)]"
              >
                Order Another Box
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div
                className="mb-3 flex h-14 w-14 items-center justify-center rounded-full"
                style={{ backgroundColor: 'var(--color-strawberry-soft)' }}
              >
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" stroke="#3B231E" strokeWidth="1.6" fill="#F4A6B8" />
                  <circle cx="12" cy="12" r="2.8" stroke="#3B231E" strokeWidth="1.6" fill="#F8F1E7" />
                </svg>
              </div>
              <p className="font-display text-lg font-semibold text-[var(--color-cocoa)]">
                Your pastry bag is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-[var(--color-cocoa-muted)]">
                Scroll to the finale or choose a Box of 4 or Box of 6 to start your order.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-[var(--radius-sm)] p-4"
                  style={{
                    backgroundColor: 'var(--color-cream-soft)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[var(--color-cocoa)]">
                        {item.label}
                      </h3>
                      <p className="text-xs text-[var(--color-cocoa-muted)]">{item.subtitle}</p>
                    </div>
                    <span className="font-display text-lg font-semibold tabular-nums text-[var(--color-cocoa)]">
                      ${item.price * item.qty}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Remove one ${item.label}`}
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-cream)] text-base font-semibold text-[var(--color-cocoa)] hover:bg-[var(--color-cocoa-soft)]"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-bold tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Add one ${item.label}`}
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-cream)] text-base font-semibold text-[var(--color-cocoa)] hover:bg-[var(--color-cocoa-soft)]"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 0)}
                      className="cursor-pointer text-xs font-semibold text-[var(--color-cocoa-muted)] underline underline-offset-4 hover:text-[var(--color-cocoa)]"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && status !== 'confirmed' && (
          <div className="border-t border-[var(--color-border)] pt-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-[var(--color-cocoa-muted)]">Complimentary mint gift box</span>
              <span className="font-semibold text-[var(--color-mint-deep)]">Included</span>
            </div>
            <div className="mb-4 flex items-center justify-between">
              <span className="font-semibold text-[var(--color-cocoa)]">Subtotal</span>
              <span className="font-display text-2xl font-semibold tabular-nums text-[var(--color-cocoa)]">
                ${subtotal}
              </span>
            </div>

            <button
              type="button"
              disabled={status === 'submitting'}
              onClick={handleCheckout}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full px-6 text-sm font-semibold text-[var(--color-cream-soft)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cocoa)]"
              style={{
                backgroundColor: 'var(--color-cocoa)',
                boxShadow: 'var(--shadow-button)',
              }}
            >
              {status === 'submitting' ? 'Confirming batch...' : `Complete Order — $${subtotal}`}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
