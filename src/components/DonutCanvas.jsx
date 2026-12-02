import { useEffect, useRef } from 'react';
import { TOTAL_FRAMES } from '../data/donutStory';

function drawCoverFrame(ctx, frame, cssWidth, cssHeight) {
  if (!frame) return;
  const fw = frame.width || frame.naturalWidth;
  const fh = frame.height || frame.naturalHeight;
  if (!fw || !fh) return;

  const imgRatio = fw / fh;
  const canvasRatio = cssWidth / cssHeight;

  let drawWidth;
  let drawHeight;
  let offsetX;
  let offsetY;

  if (canvasRatio > imgRatio) {
    drawWidth = cssWidth;
    drawHeight = cssWidth / imgRatio;
    offsetX = 0;
    offsetY = (cssHeight - drawHeight) * 0.5;
  } else {
    drawHeight = cssHeight;
    drawWidth = cssHeight * imgRatio;
    const focalX = cssWidth < 768 ? 0.64 : 0.78;
    offsetX = (cssWidth - drawWidth) * focalX;
    offsetY = 0;
  }

  ctx.drawImage(frame, offsetX, offsetY, drawWidth, drawHeight);
}

function getNearestLoadedFrame(frames, targetIdx) {
  if (frames[targetIdx]) return frames[targetIdx];
  for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
    if (targetIdx - offset >= 0 && frames[targetIdx - offset]) {
      return frames[targetIdx - offset];
    }
    if (targetIdx + offset < TOTAL_FRAMES && frames[targetIdx + offset]) {
      return frames[targetIdx + offset];
    }
  }
  return null;
}

export function DonutCanvas({ framesRef, firstFrameReady, progressRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cssWidth = window.innerWidth;
    let cssHeight = window.innerHeight;
    let currentFrame = 0;
    let lastDrawnFrame = null;
    let rafId = 0;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssWidth = window.innerWidth;
      cssHeight = window.innerHeight;

      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.fillStyle = '#ECE4D9';
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrame)));
      const frame = getNearestLoadedFrame(framesRef.current, idx);
      if (frame) {
        drawCoverFrame(ctx, frame, cssWidth, cssHeight);
        lastDrawnFrame = frame;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const renderLoop = () => {
      const targetFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, progressRef.current * (TOTAL_FRAMES - 1))
      );

      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.01) {
        currentFrame += diff * 0.18;
      } else {
        currentFrame = targetFrame;
      }

      const nextIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrame)));
      const frame = getNearestLoadedFrame(framesRef.current, nextIndex);
      if (frame && frame !== lastDrawnFrame) {
        drawCoverFrame(ctx, frame, cssWidth, cssHeight);
        lastDrawnFrame = frame;
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [framesRef, firstFrameReady, progressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D pastel donut rotation"
      className="block h-full w-full"
      style={{
        backgroundColor: 'var(--color-studio)',
      }}
    />
  );
}
