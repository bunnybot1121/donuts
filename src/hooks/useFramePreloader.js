import { useEffect, useRef, useState } from 'react';
import { getFrameUrl, TOTAL_FRAMES } from '../data/donutStory';

export function useFramePreloader() {
  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let completed = 0;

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
            framesRef.current[index] =
              typeof createImageBitmap === 'function' ? await createImageBitmap(img) : img;
          } catch {
            framesRef.current[index] = img;
          }

          completed += 1;
          if (!cancelled) {
            setProgress(Math.round((completed / TOTAL_FRAMES) * 100));
          }
          resolve();
        };

        img.onerror = () => {
          completed += 1;
          if (!cancelled) {
            setProgress(Math.round((completed / TOTAL_FRAMES) * 100));
          }
          resolve();
        };
      });

    const preloadAll = async () => {
      let cursor = 0;
      const workerCount = 10;
      const workers = Array.from({ length: workerCount }, async () => {
        while (!cancelled && cursor < TOTAL_FRAMES) {
          const idx = cursor;
          cursor += 1;
          await decodeFrame(idx);
        }
      });

      await Promise.all(workers);
      if (!cancelled) {
        setTimeout(() => {
          if (!cancelled) setIsReady(true);
        }, 160);
      }
    };

    preloadAll();

    return () => {
      cancelled = true;
    };
  }, []);

  return { framesRef, progress, isReady };
}
