import { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';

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
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let angle = 0;
    let frameCount = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    const ripples: Ripple[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

    const BLADE_COUNT = 168;

    const draw = () => {
      if (!width || !height) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      pointerX += (targetPointerX - pointerX) * 0.06;
      pointerY += (targetPointerY - pointerY) * 0.06;
      scrollBoost *= 0.92;

      if (!prefersReduced) {
        angle += 0.0052 + scrollBoost;
        frameCount += 1;
        // Ambient concentric ripples emanating continuously
        if (frameCount % 68 === 0) {
          spawnRipple(frameCount % 136 === 0, 1);
        }
      }

      const cx = width * 0.5 + pointerX * 16;
      const cy = height * 0.5 + pointerY * 12;
      const baseRadius = Math.min(width, height) * 0.345;
      const bandWidth = Math.min(width, height) * 0.088;

      // 1. Expanding concentric ripple rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += rp.speed;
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

      // 2. Sculpted 3D ribbon blades
      const tiltX = pointerY * 0.24;
      const tiltY = pointerX * 0.24;

      interface Segment {
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        z: number;
        redMix: number;
        shade: number;
      }

      const segments: Segment[] = [];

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

        const p1 = { x: (r + dx) * cU, y: (r + dx) * sU, z: dz };
        const p2 = { x: (r - dx) * cU, y: (r - dx) * sU, z: -dz };

        const rotPoint = (p: { x: number; y: number; z: number }) => {
          const y1 = p.y * Math.cos(tiltX) - p.z * Math.sin(tiltX);
          const z1 = p.y * Math.sin(tiltX) + p.z * Math.cos(tiltX);
          const x2 = p.x * Math.cos(tiltY) + z1 * Math.sin(tiltY);
          const z2 = -p.x * Math.sin(tiltY) + z1 * Math.cos(tiltY);
          const persp = 820 / (820 - z2);
          return { x: cx + x2 * persp, y: cy + y1 * persp, z: z2 };
        };

        const a = rotPoint(p1);
        const b = rotPoint(p2);
        const avgZ = (a.z + b.z) * 0.5;

        const phase = (u - angle * 0.85 + Math.PI * 6) % (Math.PI * 2);
        const redWave = Math.max(0, Math.cos((phase - 0.85) * 1.3));
        const redMix = Math.pow(redWave, 1.75);
        const shade = Math.max(0.22, Math.min(1, 0.56 + (avgZ / (bandWidth + 1)) * 0.44));

        segments.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, z: avgZ, redMix, shade });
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

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    // Seed initial concentric ripples so ripples are visible immediately on load
    spawnRipple(true, 1.0);
    setTimeout(() => spawnRipple(false, 0.95), 420);

    draw();

    return () => {
      cancelAnimationFrame(rafId);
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
