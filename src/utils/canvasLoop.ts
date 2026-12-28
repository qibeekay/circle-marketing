/**
 * Manages a delta-time normalized requestAnimationFrame loop for a canvas element
 * that automatically pauses whenever the canvas scrolls outside the viewport or
 * the browser tab is hidden—eliminating off-screen CPU/GPU overhead during scroll.
 */
export function startObservedCanvasLoop(
  canvas: HTMLCanvasElement,
  onStep: (dtFactor: number) => void,
  rootMargin = '120px 0px'
): () => void {
  let rafId = 0;
  let running = false;
  let inViewport = true;
  let pageVisible = typeof document === 'undefined' ? true : !document.hidden;
  let lastNow = 0;

  const tick = (now: number) => {
    if (!running) return;
    const elapsedMs = lastNow > 0 ? Math.min(48, Math.max(4, now - lastNow)) : 16.6667;
    lastNow = now;
    // Normalized factor = 1.0 at 60Hz, 0.5 at 120Hz, 0.416 at 144Hz so speed is identical across displays
    onStep(elapsedMs / 16.6667);
    rafId = window.requestAnimationFrame(tick);
  };

  const syncState = () => {
    const shouldRun = inViewport && pageVisible;
    if (shouldRun && !running) {
      running = true;
      lastNow = 0;
      rafId = window.requestAnimationFrame(tick);
    } else if (!shouldRun && running) {
      running = false;
      window.cancelAnimationFrame(rafId);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      inViewport = entry.isIntersecting;
      syncState();
    },
    { rootMargin, threshold: 0 }
  );
  io.observe(canvas);

  const onVisibilityChange = () => {
    pageVisible = !document.hidden;
    syncState();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  syncState();

  return () => {
    running = false;
    window.cancelAnimationFrame(rafId);
    io.disconnect();
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
}
