import { useEffect, useRef, useState } from 'react';
import { getFrameUrl, TOTAL_FRAMES } from '../data/donutStory';

export function useFramePreloader() {
  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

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
            // Pre-resized 1440x810 WebPs (~32KB/frame): zero runtime resize needed
            framesRef.current[index] =
              typeof createImageBitmap === 'function' ? await createImageBitmap(img) : img;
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

    // Pass 1: Keyframe stride (every 4th frame) covers 0% -> 100% instantly
    // Pass 2: Fill remaining in-between frames
    const order = [];
    for (let i = 0; i < TOTAL_FRAMES; i += 4) order.push(i);
    for (let i = 1; i < TOTAL_FRAMES; i += 1) {
      if (i % 4 !== 0) order.push(i);
    }

    const runQueue = async () => {
      await decodeFrame(order[0]);
      if (cancelled) return;

      let cursor = 1;
      const workerCount = 8;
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
