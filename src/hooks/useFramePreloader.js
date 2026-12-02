import { useEffect, useRef, useState } from 'react';
import { getFrameUrl, TOTAL_FRAMES } from '../data/donutStory';

export function useFramePreloader() {
  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // 1440x810 decodes ~2x faster than 1080p while staying razor-sharp on laptop screens
    const targetW = Math.min(
      1440,
      Math.round(window.innerWidth * Math.min(window.devicePixelRatio || 1, 1.5))
    );
    const targetH = Math.round((targetW * 9) / 16);

    const decodeFrame = (index) =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.src = getFrameUrl(index);

        img.onload = async () => {
          if (cancelled) {
            resolve();
            return;
          }
          try {
            if (typeof createImageBitmap === 'function') {
              framesRef.current[index] = await createImageBitmap(img, {
                resizeWidth: targetW,
                resizeHeight: targetH,
                resizeQuality: 'low',
              });
            } else {
              framesRef.current[index] = img;
            }
          } catch {
            framesRef.current[index] = img;
          }

          if (index === 0 && !cancelled) {
            setFirstFrameReady(true);
          }
          resolve();
        };

        img.onerror = () => resolve();
      });

    // Pass 1: Keyframe stride (every 4th frame) covers 0% -> 100% immediately
    // Pass 2: Fill remaining in-between frames silently
    const order = [];
    for (let i = 0; i < TOTAL_FRAMES; i += 4) order.push(i);
    for (let i = 1; i < TOTAL_FRAMES; i += 1) {
      if (i % 4 !== 0) order.push(i);
    }

    const runQueue = async () => {
      await decodeFrame(order[0]);
      if (cancelled) return;

      let cursor = 1;
      const workerCount = 4;
      const workers = Array.from({ length: workerCount }, async () => {
        while (!cancelled && cursor < order.length) {
          const idx = order[cursor];
          cursor += 1;
          await decodeFrame(idx);
        }
      });
      await Promise.all(workers);
    };

    runQueue();

    return () => {
      cancelled = true;
    };
  }, []);

  return { framesRef, firstFrameReady };
}
