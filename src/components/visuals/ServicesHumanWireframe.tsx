import { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { startObservedCanvasLoop } from '@/utils/canvasLoop';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface StrokePath {
  points: Point3D[];
  opacity: number;
  width: number;
  isAccent: boolean;
  closed?: boolean;
}

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/**
 * Generates an expressive, hand-sketched 3D continuous-line human figure sculpture:
 * sculpted head & neck, broad collarbone/shoulders, contoured torso/ribcage, waist,
 * hips, one arm raised in a creative welcoming gesture, opposite arm poised downward,
 * and dynamic stance legs wrapped in delicate organic contour rings and ink threads.
 */
function buildHumanFigurePaths(): StrokePath[] {
  const paths: StrokePath[] = [];

  // Helper: add a stack of tilted 3D elliptical contour rings along a body limb/segment
  const addTube = (
    samples: (t: number) => { cx: number; cy: number; cz: number; rx: number; rz: number; tiltZ?: number; tiltX?: number },
    ringCount: number,
    verticalLines: number,
    seedBase: number,
    ringOpacity = 0.24,
    lineOpacity = 0.34,
    accentRingIdx = -1
  ) => {
    const ringPts: Point3D[][] = [];
    const segs = 28;

    for (let r = 0; r < ringCount; r++) {
      const t = ringCount === 1 ? 0.5 : r / (ringCount - 1);
      const { cx, cy, cz, rx, rz, tiltZ = 0, tiltX = 0 } = samples(t);
      const cosTZ = Math.cos(tiltZ);
      const sinTZ = Math.sin(tiltZ);
      const cosTX = Math.cos(tiltX);
      const sinTX = Math.sin(tiltX);

      const pts: Point3D[] = [];
      for (let s = 0; s <= segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        const j = (hash(seedBase + r * 31 + s * 7.1) - 0.5) * 0.016;
        let lx = Math.cos(a) * (rx + j);
        let ly = 0;
        let lz = Math.sin(a) * (rz + j);

        // Local tilt
        const ly1 = ly * cosTX - lz * sinTX;
        const lz1 = ly * sinTX + lz * cosTX;
        const lx2 = lx * cosTZ - ly1 * sinTZ;
        const ly2 = lx * sinTZ + ly1 * cosTZ;

        pts.push({ x: cx + lx2, y: cy + ly2, z: cz + lz1 });
      }
      ringPts.push(pts);

      paths.push({
        points: pts,
        opacity: r === accentRingIdx ? 0.72 : ringOpacity * (0.78 + hash(seedBase + r * 13) * 0.45),
        width: r === accentRingIdx ? 1.35 : 0.72,
        isAccent: r === accentRingIdx,
        closed: true,
      });
    }

    // Continuous vertical gesture/contour strands weaving down the limb/torso
    for (let v = 0; v < verticalLines; v++) {
      const angleIdx = Math.floor((v / verticalLines) * segs);
      const pts: Point3D[] = [];
      for (let r = 0; r < ringCount; r++) {
        const base = ringPts[r][angleIdx];
        const j = (hash(seedBase + 500 + v * 41 + r * 11.3) - 0.5) * 0.02;
        pts.push({ x: base.x + j, y: base.y + j * 0.5, z: base.z + j });
      }
      paths.push({
        points: pts,
        opacity: lineOpacity * (0.72 + hash(seedBase + 900 + v * 17) * 0.5),
        width: v % 3 === 0 ? 1.0 : 0.65,
        isAccent: false,
      });
    }
  };

  // NOTE: Negative Y points UP.
  // 1. HEAD (sculpted oval contour wireframe tilted subtly toward viewer)
  addTube(
    (t) => {
      const phi = t * Math.PI;
      const rx = Math.sin(phi) * 0.21;
      const rz = Math.sin(phi) * 0.24;
      const cy = -1.16 - Math.cos(phi) * 0.25;
      return { cx: 0.04, cy, cz: 0.03, rx: Math.max(0.02, rx), rz: Math.max(0.02, rz), tiltZ: -0.06, tiltX: 0.08 };
    },
    10,
    8,
    10
  );

  // Subtle expressive continuous ink loops around face profile
  for (let loop = 0; loop < 3; loop++) {
    const pts: Point3D[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const wobble = Math.sin(a * 4 + loop * 1.4) * 0.015;
      pts.push({
        x: 0.04 + Math.cos(a + loop * 0.4) * (0.19 + wobble),
        y: -1.15 + Math.sin(a) * (0.25 + wobble),
        z: 0.04 + Math.sin(a * 2 + loop) * 0.17,
      });
    }
    paths.push({ points: pts, opacity: loop === 0 ? 0.45 : 0.22, width: loop === 0 ? 1.05 : 0.68, isAccent: false, closed: true });
  }

  // 2. NECK
  addTube(
    (t) => ({
      cx: 0.02 * (1 - t) + 0.03 * t,
      cy: -0.92 + t * 0.2,
      cz: 0.01,
      rx: 0.1 + t * 0.04,
      rz: 0.1 + t * 0.02,
    }),
    4,
    6,
    200
  );

  // 3. TORSO (shoulders -> ribcage -> tapered waist -> hips)
  addTube(
    (t) => {
      // Smooth anatomical silhouette curve
      const cy = -0.72 + t * 1.06;
      const shoulders = Math.exp(-Math.pow((t - 0.08) / 0.24, 2)) * 0.44;
      const chest = Math.exp(-Math.pow((t - 0.3) / 0.24, 2)) * 0.32;
      const waist = Math.exp(-Math.pow((t - 0.66) / 0.2, 2)) * -0.14;
      const hips = Math.exp(-Math.pow((t - 0.94) / 0.2, 2)) * 0.26;
      const rx = Math.max(0.2, 0.24 + shoulders + chest * 0.12 + waist + hips * 0.55);
      const rz = 0.16 + Math.sin(t * Math.PI) * 0.08 + hips * 0.22;
      const cx = Math.sin(t * Math.PI) * 0.03; // gentle contrapposto sway
      return { cx, cy, cz: Math.sin(t * Math.PI) * -0.02, rx, rz, tiltZ: -0.05 + t * 0.09 };
    },
    16,
    12,
    400,
    0.26,
    0.34,
    5 // Signature CircleHq red contour line wrapping across the heart/chest
  );

  // 4. LEFT ARM (viewer's left — raised in an open, reaching creative gesture!)
  addTube(
    (t) => {
      // Shoulder (-0.42, -0.66) -> Elbow (-0.78, -0.84) -> Raised hand (-0.98, -1.32)
      const cx = -0.4 + -0.36 * t - 0.22 * Math.pow(t, 2);
      const cy = -0.66 + 0.04 * Math.sin(t * Math.PI) - 0.66 * Math.pow(t, 1.45);
      const cz = 0.04 + t * 0.28;
      const rx = 0.115 * (1 - t * 0.45);
      const rz = 0.105 * (1 - t * 0.42);
      return { cx, cy, cz, rx, rz, tiltZ: 0.72 + t * 0.42, tiltX: -0.25 };
    },
    11,
    6,
    700,
    0.25,
    0.36
  );

  // Expressive open hand / reaching fingers at tip of raised left arm
  const handOrigin = { x: -0.98, y: -1.31, z: 0.32 };
  const fingerAngles = [-0.72, -0.32, 0.02, 0.36, 0.85];
  fingerAngles.forEach((ang, fi) => {
    const len = fi === 4 ? 0.16 : 0.24 - Math.abs(fi - 1.5) * 0.03;
    const pts: Point3D[] = [];
    for (let k = 0; k <= 8; k++) {
      const f = k / 8;
      const curve = Math.sin(f * Math.PI) * 0.035;
      pts.push({
        x: handOrigin.x + Math.sin(ang) * len * f - 0.05 * f,
        y: handOrigin.y - Math.cos(ang) * len * f,
        z: handOrigin.z + curve + (fi - 2) * 0.02 * f,
      });
    }
    paths.push({
      points: pts,
      opacity: 0.56,
      width: 1.05,
      isAccent: fi === 2,
    });
  });

  // 5. RIGHT ARM (viewer's right — poised downward at an energetic diagonal)
  addTube(
    (t) => {
      const cx = 0.42 + t * 0.34 + Math.sin(t * Math.PI) * 0.05;
      const cy = -0.64 + t * 0.96;
      const cz = -0.02 - t * 0.08 + Math.sin(t * Math.PI) * 0.06;
      const rx = 0.115 * (1 - t * 0.45);
      const rz = 0.105 * (1 - t * 0.42);
      return { cx, cy, cz, rx, rz, tiltZ: -0.36 };
    },
    10,
    6,
    950,
    0.24,
    0.34
  );

  // 6. LEFT LEG (viewer's left — grounded contrapposto stance)
  addTube(
    (t) => {
      const cx = -0.18 - t * 0.08;
      const cy = 0.34 + t * 1.12;
      const cz = 0.02 + Math.sin(t * Math.PI) * 0.06;
      const rx = 0.175 * (1 - t * 0.46);
      const rz = 0.165 * (1 - t * 0.44);
      return { cx, cy, cz, rx, rz, tiltZ: 0.06 };
    },
    12,
    6,
    1200,
    0.22,
    0.3
  );

  // 7. RIGHT LEG (viewer's right — slightly stepped back)
  addTube(
    (t) => {
      const cx = 0.19 + t * 0.14;
      const cy = 0.34 + t * 1.1;
      const cz = -0.04 - Math.sin(t * Math.PI) * 0.08;
      const rx = 0.175 * (1 - t * 0.46);
      const rz = 0.165 * (1 - t * 0.44);
      return { cx, cy, cz, rx, rz, tiltZ: -0.09 };
    },
    12,
    6,
    1450,
    0.22,
    0.3
  );

  // 8. Continuous organic ink gesture ribbon spiraling gracefully around the entire human silhouette
  for (let s = 0; s < 3; s++) {
    const pts: Point3D[] = [];
    const steps = 150;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 6 + s * ((Math.PI * 2) / 3);
      const y = -1.32 + t * 2.7;
      const env = 0.24 + Math.sin(t * Math.PI) * 0.42 + (t > 0.25 && t < 0.45 ? 0.12 : 0);
      const wobble = Math.sin(t * 19 + s * 2.1) * 0.06;
      pts.push({
        x: Math.cos(angle) * (env + wobble) * 1.08,
        y,
        z: Math.sin(angle) * (env + wobble) * 0.72,
      });
    }
    paths.push({
      points: pts,
      opacity: s === 0 ? 0.36 : 0.16,
      width: s === 0 ? 0.92 : 0.65,
      isAccent: s === 0,
    });
  }

  return paths;
}

const FIGURE_PATHS = buildHumanFigurePaths();

interface ServicesHumanWireframeProps {
  className?: string;
}

/**
 * Interactive continuous-line 3D human figure sculpture layered behind the Services hero.
 * Smoothly rotates toward cursor motion with subtle breathing shimmer and gentle ink
 * deflection on hover. Crisp dark ink on light canvas; warm chalk on dark canvas.
 */
export function ServicesHumanWireframe({ className = '' }: ServicesHumanWireframeProps) {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0, active: false });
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
    let left = 0;
    let top = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = rect.width;
      height = rect.height;
      left = rect.left + window.scrollX;
      top = rect.top + window.scrollY;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced) {
        drawFrame(0);
      }
    };

    const drawFrame = (t: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const inkRgb = isDark ? '242, 240, 236' : '17, 17, 16';

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;

      // Anchor slightly right-of-center to weave behind the two-line Geist headline
      const cx = width * (width < 768 ? 0.56 : 0.65);
      const cy = height * (width < 768 ? 0.54 : 0.56);
      const scale = Math.min(width * 0.25, height * 0.36, 285);

      const rotY = -0.24 + Math.sin(t * 0.28) * 0.22 + ptr.x * 0.44;
      const rotX = 0.06 + Math.cos(t * 0.21) * 0.04 + ptr.y * 0.16;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cursorPx = (ptr.x * 0.5 + 0.5) * width;
      const cursorPy = (ptr.y * 0.5 + 0.5) * height;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < FIGURE_PATHS.length; i++) {
        const path = FIGURE_PATHS[i];
        const pts = path.points;
        if (pts.length < 2) continue;

        ctx.beginPath();
        let depthSum = 0;

        for (let k = 0; k < pts.length; k++) {
          const p = pts[k];
          const sway = Math.sin(t * 1.15 + p.y * 1.4 + i * 0.1) * 0.008;

          const x1 = (p.x + sway) * cosY + p.z * sinY;
          const z1 = -(p.x + sway) * sinY + p.z * cosY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = p.y * sinX + z1 * cosX;

          depthSum += z2;

          const persp = 4.6 / (4.6 - z2 * 0.85);
          let sx = cx + x1 * scale * persp;
          let sy = cy + y2 * scale * persp;

          if (ptr.active) {
            const dx = sx - cursorPx;
            const dy = sy - cursorPy;
            const distSq = dx * dx + dy * dy;
            const r = 135;
            if (distSq < r * r && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / r) * 20;
              sx += (dx / dist) * force;
              sy += (dy / dist) * force;
            }
          }

          if (k === 0) {
            ctx.moveTo(sx, sy);
          } else {
            ctx.lineTo(sx, sy);
          }
        }

        if (path.closed) {
          ctx.closePath();
        }

        const avgZ = depthSum / pts.length;
        const depthFade = Math.max(0.42, Math.min(1.28, 0.86 + avgZ * 0.28));

        if (path.isAccent) {
          ctx.strokeStyle = `rgba(255, 0, 0, ${Math.min(0.8, path.opacity * depthFade)})`;
          ctx.lineWidth = path.width;
        } else {
          ctx.strokeStyle = `rgba(${inkRgb}, ${Math.min(0.72, path.opacity * depthFade)})`;
          ctx.lineWidth = path.width;
        }
        ctx.stroke();
      }
    };

    const handleMove = (e: PointerEvent) => {
      if (!width || !height) return;
      pointerRef.current.tx = ((e.pageX - left) / width) * 2 - 1;
      pointerRef.current.ty = ((e.pageY - top) / height) * 2 - 1;
      pointerRef.current.active = true;
    };

    const handleLeave = () => {
      pointerRef.current.tx = 0;
      pointerRef.current.ty = 0;
      pointerRef.current.active = false;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let stopLoop = () => {};
    if (!prefersReduced) {
      window.addEventListener('pointermove', handleMove, { passive: true });
      document.addEventListener('pointerleave', handleLeave);
      stopLoop = startObservedCanvasLoop(canvas, (dtFactor) => {
        time += 0.012 * dtFactor;
        drawFrame(time);
      });
    }

    return () => {
      stopLoop();
      ro.disconnect();
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
