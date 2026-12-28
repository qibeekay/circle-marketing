import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useTheme } from '@/context/ThemeContext';

const LETTERS = ['C', 'I', 'R', 'C', 'L', 'E', 'H', 'Q'];

/**
 * Colossal uppercase CIRCLEHQ hero wordmark with fluid proximity-based
 * per-letter hover physics. Sweeping across any letter sends a smooth
 * liquid wave through its neighbors, with crisp color shift and soft
 * elastic settle on exit.
 */
export function FluidHeroWordmark() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const inkHex = theme === 'dark' ? '#f2f0ec' : '#111110';
  const inkRef = useRef(inkHex);
  inkRef.current = inkHex;

  // Keep inline colors synced when toggling light/dark theme
  useEffect(() => {
    letterRefs.current.forEach((el, idx) => {
      if (!el) return;
      const isHQ = idx >= 6;
      gsap.set(el, { color: isHQ ? '#FF0000' : inkHex });
    });
  }, [inkHex]);

  // Subtle periodic ambient breath once settled
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const validLetters = letterRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!validLetters.length) return;

    const ctx = gsap.context(() => {
      gsap.to(validLetters, {
        y: -5,
        duration: 2.2,
        ease: 'sine.inOut',
        stagger: {
          each: 0.14,
          repeat: -1,
          yoyo: true,
        },
        delay: 1.5,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const applyWave = (activeIdx: number) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const currentInk = inkRef.current;

    letterRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = Math.abs(idx - activeIdx);
      const influence = Math.exp(-(dist * dist) / 2.2); // smooth Gaussian falloff
      const dir = idx < activeIdx ? -1 : idx > activeIdx ? 1 : 0;
      const isHQ = idx >= 6;

      gsap.to(el, {
        y: -influence * 34,
        scaleY: 1 + influence * 0.18,
        scaleX: 1 - influence * 0.05,
        rotation: dir * influence * 4.5,
        skewX: dir * influence * -4,
        color: dist === 0 ? (isHQ ? currentInk : '#FF0000') : isHQ ? '#FF0000' : currentInk,
        duration: 0.34,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });

    if (dotRef.current) {
      const dotDist = Math.abs(LETTERS.length - activeIdx);
      const dotInf = Math.exp(-(dotDist * dotDist) / 2.8);
      gsap.to(dotRef.current, {
        scale: 1 + dotInf * 0.55,
        y: -dotInf * 28,
        duration: 0.32,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  const resetWave = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const currentInk = inkRef.current;

    letterRefs.current.forEach((el, idx) => {
      if (!el) return;
      const isHQ = idx >= 6;
      gsap.to(el, {
        y: 0,
        scaleY: 1,
        scaleX: 1,
        rotation: 0,
        skewX: 0,
        color: isHQ ? '#FF0000' : currentInk,
        duration: 0.72,
        ease: 'elastic.out(1, 0.52)',
        overwrite: 'auto',
      });
    });

    if (dotRef.current) {
      gsap.to(dotRef.current, {
        scale: 1,
        y: 0,
        duration: 0.68,
        ease: 'elastic.out(1, 0.52)',
        overwrite: 'auto',
      });
    }
  };

  return (
    <h1
      ref={containerRef}
      aria-label="CIRCLEHQ"
      onPointerLeave={resetWave}
      className="hero-word-reveal font-display font-black uppercase tracking-[-0.06em] leading-[0.84] text-[clamp(3.6rem,14.2vw,13.6rem)] select-none whitespace-nowrap inline-flex items-baseline cursor-default"
    >
      {LETTERS.map((char, idx) => {
        const isHQ = idx >= 6;
        return (
          <span
            key={`${char}-${idx}`}
            ref={(el) => {
              letterRefs.current[idx] = el;
            }}
            onPointerEnter={() => applyWave(idx)}
            onTouchStart={() => applyWave(idx)}
            onTouchEnd={() => setTimeout(resetWave, 380)}
            style={{ color: isHQ ? '#FF0000' : inkHex }}
            className="inline-block origin-bottom will-change-transform px-[0.004em]"
          >
            {char}
          </span>
        );
      })}
      <span
        ref={dotRef}
        aria-hidden="true"
        className="inline-block w-[0.125em] h-[0.125em] rounded-full bg-[#FF0000] ml-[0.03em] align-baseline origin-center will-change-transform"
      />
    </h1>
  );
}
