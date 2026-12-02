import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { DonutCanvas } from './components/DonutCanvas';
import { FooterSlide } from './components/FooterSlide';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { Preloader } from './components/Preloader';
import { StoryOverlays } from './components/StoryOverlays';
import { useFramePreloader } from './hooks/useFramePreloader';

gsap.registerPlugin(ScrollTrigger);

function getFlavorId(p) {
  if (p < 0.45) return 'strawberry';
  if (p < 0.78) return 'matcha';
  return 'cocoa';
}

export default function App() {
  const { framesRef, progress: loadProgress, isReady } = useFramePreloader();
  const scrollContainerRef = useRef(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef(null);
  const lenisRef = useRef(null);

  const [activeFlavorId, setActiveFlavorId] = useState('strawberry');
  const [cartItems, setCartItems] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Sync Lenis + GSAP ScrollTrigger once all 165 WebP frames are decoded in memory
  useEffect(() => {
    if (!isReady || !scrollContainerRef.current) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const syncScroll = (rawProgress) => {
      const clamped = Math.min(1, Math.max(0, rawProgress));
      progressRef.current = clamped;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(clamped * 100).toFixed(2)}%`;
      }

      const nextFlavor = getFlavorId(clamped);
      setActiveFlavorId((prev) => (prev === nextFlavor ? prev : nextFlavor));
    };

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      const container = scrollContainerRef.current;
      if (!container) return;
      const maxScroll = Math.max(1, container.offsetHeight - window.innerHeight);
      syncScroll(window.scrollY / maxScroll);
    });

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: scrollContainerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        syncScroll(self.progress);
      },
    });

    ScrollTrigger.refresh();
    syncScroll(0);

    return () => {
      trigger.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isReady]);

  const handleNavigate = useCallback((targetProgress) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const maxScroll = container.offsetHeight - window.innerHeight;
    const targetY = Math.max(0, Math.min(maxScroll, targetProgress * maxScroll));

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const handleAddBox = useCallback((box, qty) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === box.id);
      if (existing) {
        return prev.map((item) =>
          item.id === box.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...box, qty }];
    });
    setIsDrawerOpen(true);
  }, []);

  const handleUpdateQty = useCallback((id, nextQty) => {
    setCartItems((prev) => {
      if (nextQty <= 0) return prev.filter((item) => item.id !== id);
      return prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item));
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="relative min-h-screen bg-[var(--color-studio)] text-[var(--color-cocoa)]">
      <Preloader progress={loadProgress} isReady={isReady} />

      <Navbar
        onNavigate={handleNavigate}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        cartCount={totalCartCount}
      />

      {/* 400vh Scroll Container with Sticky 100vw x 100vh Canvas */}
      <main ref={scrollContainerRef} className="relative min-h-[400vh] w-full">
        <div
          className="sticky top-0 h-screen w-full overflow-hidden"
          style={{ zIndex: 'var(--z-canvas)' }}
        >
          <DonutCanvas
            framesRef={framesRef}
            firstFrameReady={isReady}
            progressRef={progressRef}
          />
        </div>

        <StoryOverlays
          activeFlavorId={activeFlavorId}
          progressBarRef={progressBarRef}
          onNavigate={handleNavigate}
          onAddBox={handleAddBox}
        />
      </main>

      {/* Rising Pastel Footer Slide */}
      <FooterSlide onNavigate={handleNavigate} />

      <OrderDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
