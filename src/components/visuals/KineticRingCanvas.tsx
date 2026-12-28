import { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { startObservedCanvasLoop } from '@/utils/canvasLoop';

interface KineticRingCanvasProps {
  className?: string;
}

interface Ripple {
  r: number;
  maxR: number;
  alpha: number;
  isRed: boolean;
  speed: number;
}

/**
 * Enlarged interactive kinetic ribbon torus canvas with concentric ambient
 * and pointer-triggered ripple waves. Designed to layer directly over the
 * monumental CircleHq hero typography.
 */
export function KineticRingCanvas({ className = '' }: KineticRingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let angle = 0;
    let rippleAccum = 0;
    let rippleIndex = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    const ripples: Ripple[] = [];

    interface Segment {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      z: number;
      redMix: number;
      shade: number;
    }

    const BLADE_COUNT = 168;
    const segments: Segment[] = Array.from({ length: BLADE_COUNT }, () => ({
      x1: 0,
      y1: 0,
      x2: 0,
      y2: 0,
      z: 0,
      redMix: 0,
      shade: 0,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced) {
        drawFrame(0);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const spawnRipple = (isRed = true, boost = 1) => {
      const base = Math.min(width, height);
      if (base < 10) return;
      ripples.push({
        r: base * 0.14,
        maxR: base * 0.56,
        alpha: isRed ? 0.55 : 0.3,
        isRed,
        speed: (base * 0.0022) * boost,
      });
      if (ripples.length > 10) ripples.shift();
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetPointerX = nx;
      targetPointerY = ny;
    };

    const onPointerDown = () => {
      if (!prefersReduced) {
        spawnRipple(true, 1.8);
        spawnRipple(false, 1.25);
      }
    };

    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(scrollBoost + delta * 0.0008, 0.09);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const drawFrame = (dtFactor: number) => {
      if (!width || !height) return;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const lerpAmt = 1 - Math.pow(1 - 0.06, dtFactor || 1);
      pointerX += (targetPointerX - pointerX) * lerpAmt;
      pointerY += (targetPointerY - pointerY) * lerpAmt;
      scrollBoost *= Math.pow(0.92, dtFactor || 1);

      if (!prefersReduced && dtFactor > 0) {
        angle += (0.0052 + scrollBoost) * dtFactor;
        rippleAccum += dtFactor;
        if (rippleAccum >= 68) {
          rippleAccum -= 68;
          rippleIndex += 1;
          spawnRipple(rippleIndex % 2 === 0, 1);
        }
      }

      const cx = width * 0.5 + pointerX * 16;
      const cy = height * 0.5 + pointerY * 12;
      const baseRadius = Math.min(width, height) * 0.345;
      const bandWidth = Math.min(width, height) * 0.088;

      // 1. Expanding concentric ripple rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += rp.speed * (dtFactor || 1);
        const progress = rp.r / rp.maxR;
        const fade = Math.max(0, (1 - progress) * rp.alpha);
        if (progress >= 1 || fade <= 0.005) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.isRed
          ? `rgba(255, 0, 0, ${(fade * 0.85).toFixed(3)})`
          : isDark
          ? `rgba(242, 240, 236, ${(fade * 0.6).toFixed(3)})`
          : `rgba(17, 17, 16, ${(fade * 0.55).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, (1 - progress) * 2.4);
        ctx.stroke();
      }

      // Subtle static hairline pulse guide ring
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.18, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(242,240,236,0.08)' : 'rgba(17,17,16,0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 2. Sculpted 3D ribbon blades (reusing pre-allocated Segment objects — zero GC churn)
      const tiltX = pointerY * 0.24;
      const tiltY = pointerX * 0.24;
      const cosTX = Math.cos(tiltX);
      const sinTX = Math.sin(tiltX);
      const cosTY = Math.cos(tiltY);
      const sinTY = Math.sin(tiltY);

      for (let i = 0; i < BLADE_COUNT; i++) {
        const u = (i / BLADE_COUNT) * Math.PI * 2;
        const twist = u * 1.5 + angle * 1.6;
        const wave = Math.sin(u * 4 + angle * 2.1) * (bandWidth * 0.14);
        const r = baseRadius + wave;

        const cU = Math.cos(u + angle * 0.25);
        const sU = Math.sin(u + angle * 0.25);

        const halfLen = bandWidth * (0.76 + 0.28 * Math.cos(twist));
        const dx = Math.cos(twist) * halfLen;
        const dz = Math.sin(twist) * halfLen;

        const p1x = (r + dx) * cU;
        const p1y = (r + dx) * sU;
        const p1z = dz;
        const p2x = (r - dx) * cU;
        const p2y = (r - dx) * sU;
        const p2z = -dz;

        const ay1 = p1y * cosTX - p1z * sinTX;
        const az1 = p1y * sinTX + p1z * cosTX;
        const ax2 = p1x * cosTY + az1 * sinTY;
        const az2 = -p1x * sinTY + az1 * cosTY;
        const ap = 820 / (820 - az2);

        const by1 = p2y * cosTX - p2z * sinTX;
        const bz1 = p2y * sinTX + p2z * cosTX;
        const bx2 = p2x * cosTY + bz1 * sinTY;
        const bz2 = -p2x * sinTY + bz1 * cosTY;
        const bp = 820 / (820 - bz2);

        const avgZ = (az2 + bz2) * 0.5;
        const phase = (u - angle * 0.85 + Math.PI * 6) % (Math.PI * 2);
        const redWave = Math.max(0, Math.cos((phase - 0.85) * 1.3));
        const redMix = Math.pow(redWave, 1.75);
        const shade = Math.max(0.22, Math.min(1, 0.56 + (avgZ / (bandWidth + 1)) * 0.44));

        const seg = segments[i];
        seg.x1 = cx + ax2 * ap;
        seg.y1 = cy + ay1 * ap;
        seg.x2 = cx + bx2 * bp;
        seg.y2 = cy + by1 * bp;
        seg.z = avgZ;
        seg.redMix = redMix;
        seg.shade = shade;
      }

      segments.sort((a, b) => a.z - b.z);

      ctx.lineCap = 'round';
      for (let i = 0; i < segments.length; i++) {
        const s = segments[i];
        const strokeW = Math.max(1.4, Math.min(width, height) * 0.0046 * (0.76 + s.shade * 0.45));

        let rCol: number;
        let gCol: number;
        let bCol: number;

        if (isDark) {
          const base = Math.round(92 + s.shade * 145);
          rCol = Math.round(base + (255 - base) * s.redMix);
          gCol = Math.round(base * (1 - s.redMix * 0.94));
          bCol = Math.round(base * (1 - s.redMix * 0.94));
        } else {
          const base = Math.round(138 - s.shade * 108);
          rCol = Math.round(base + (255 - base) * s.redMix);
          gCol = Math.round(base * (1 - s.redMix * 0.96));
          bCol = Math.round(base * (1 - s.redMix * 0.96));
        }

        const alpha = 0.46 + s.shade * 0.44;
        ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = strokeW;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.stroke();
      }

      // Signature floating dark dot right at ring focus
      const dotR = Math.max(5.5, Math.min(width, height) * 0.012);
      ctx.fillStyle = isDark ? '#F2F0EC' : '#111110';
      ctx.beginPath();
      ctx.arc(cx + pointerX * 26, cy + pointerY * 26, dotR, 0, Math.PI * 2);
      ctx.fill();
    };

    // Seed initial concentric ripples so ripples are visible immediately on load
    spawnRipple(true, 1.0);
    const seedTimer = window.setTimeout(() => spawnRipple(false, 0.95), 420);

    let stopLoop = () => {};
    if (prefersReduced) {
      drawFrame(0);
    } else {
      stopLoop = startObservedCanvasLoop(canvas, drawFrame);
    }

    return () => {
      window.clearTimeout(seedTimer);
      stopLoop();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`w-full h-full block pointer-events-none ${className}`}
    />
  );
}
