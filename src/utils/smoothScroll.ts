import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis, { type ScrollToOptions } from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
const stopLocks = new Set<string>();

const SMOOTH_SCROLL_EASING = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {};

  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.config({
    ignoreMobileResize: true,
    limitCallbacks: true,
  });

  const lenis = new Lenis({
    lerp: 0.105,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1,
    allowNestedScroll: true,
    stopInertiaOnNavigate: true,
    respectReducedMotion: true,
  });

  lenisInstance = lenis;

  if (stopLocks.size > 0) {
    lenis.stop();
  }

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);

  return () => {
    gsap.ticker.remove(onTick);
    lenis.off('scroll', ScrollTrigger.update);
    lenis.destroy();
    if (lenisInstance === lenis) {
      lenisInstance = null;
    }
  };
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function setScrollLock(lockId: string, locked: boolean): void {
  if (locked) {
    stopLocks.add(lockId);
  } else {
    stopLocks.delete(lockId);
  }

  if (typeof document !== 'undefined') {
    document.body.style.overflow = stopLocks.size > 0 ? 'hidden' : '';
  }

  if (!lenisInstance) return;
  if (stopLocks.size > 0) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}

export function smoothScrollTo(
  target: number | string | HTMLElement,
  options: ScrollToOptions = {}
): void {
  if (typeof window === 'undefined') return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const immediate = Boolean(options.immediate || prefersReduced);

  if (lenisInstance) {
    if (immediate) {
      lenisInstance.reset();
    }
    lenisInstance.scrollTo(target, {
      duration: 1.12,
      easing: SMOOTH_SCROLL_EASING,
      force: true,
      ...options,
      immediate,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
    return;
  }

  const el =
    typeof target === 'string'
      ? document.querySelector<HTMLElement>(target)
      : target;
  if (!el) return;

  const offset = options.offset ?? 0;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
}
