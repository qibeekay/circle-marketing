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
 * Generates an unmistakable, hand-sketched continuous-line 3D architectural building:
 * a modern stepped cultural tower with podium base, recessed glazed levels, vertical
 * structural mullions, cantilevered roof crown, and a signature CircleHq sky-ring.
 */
function buildArchitecturePaths(): StrokePath[] {
  const paths: StrokePath[] = [];

  const jitter = (idx: number, amp = 0.018): Point3D => ({
    x: (hash(idx * 1.37) - 0.5) * amp,
    y: (hash(idx * 2.91) - 0.5) * amp,
    z: (hash(idx * 4.19) - 0.5) * amp,
  });

  // Subdivided line edge with subtle organic hand-drawn sketch tremor
  const pushEdge = (
    a: Point3D,
    b: Point3D,
    opacity: number,
    width: number,
    seed: number,
    isAccent = false,
    amp = 0.016,
    steps = 10
  ) => {
    const pts: Point3D[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const bow = Math.sin(t * Math.PI) * amp;
      const j = jitter(seed + i * 7.3, bow * 1.8);
      pts.push({
        x: a.x + (b.x - a.x) * t + j.x,
        y: a.y + (b.y - a.y) * t + j.y,
        z: a.z + (b.z - a.z) * t + j.z,
      });
    }
    paths.push({ points: pts, opacity, width, isAccent });
  };

  // Multi-pass sketched rectangular prism box (gives authentic architectural ink mass)
  const addBox = (
    cx: number,
    yBottom: number,
    yTop: number,
    halfW: number,
    halfD: number,
    floors: number,
    mullionsPerSide: number,
    seedBase: number,
    isMain = false
  ) => {
    const corners = (y: number): Point3D[] => [
      { x: cx - halfW, y, z: -halfD },
      { x: cx + halfW, y, z: -halfD },
      { x: cx + halfW, y, z: halfD },
      { x: cx - halfW, y, z: halfD },
    ];

    const bot = corners(yBottom);
    const top = corners(yTop);

    // Double-pass outer silhouette columns & rooflines for organic ink line weight
    for (let pass = 0; pass < 2; pass++) {
      const amp = pass === 0 ? 0.012 : 0.032;
      const op = pass === 0 ? (isMain ? 0.56 : 0.42) : 0.2;
      const w = pass === 0 ? (isMain ? 1.25 : 1.0) : 0.72;
      for (let i = 0; i < 4; i++) {
        const next = (i + 1) % 4;
        pushEdge(bot[i], top[i], op, w, seedBase + pass * 100 + i * 11, false, amp);
        pushEdge(top[i], top[next], op, w, seedBase + pass * 100 + i * 17 + 50, false, amp);
        if (pass === 0) {
          pushEdge(bot[i], bot[next], op * 0.85, w * 0.9, seedBase + i * 23 + 90, false, amp);
        }
      }
    }

    // Horizontal architectural floor slabs looping around the volume
    for (let f = 1; f < floors; f++) {
      const t = f / floors;
      const y = yBottom + (yTop - yBottom) * t;
      const fc = corners(y);
      const isDoubleSlab = f % 3 === 0;
      const op = isDoubleSlab ? 0.36 : 0.19;
      const w = isDoubleSlab ? 0.95 : 0.68;

      const loopPts: Point3D[] = [];
      for (let side = 0; side < 4; side++) {
        const a = fc[side];
        const b = fc[(side + 1) % 4];
        for (let k = 0; k < 6; k++) {
          const s = k / 6;
          const j = jitter(seedBase + f * 31 + side * 13 + k, 0.016);
          loopPts.push({
            x: a.x + (b.x - a.x) * s + j.x,
            y: a.y + (b.y - a.y) * s + j.y,
            z: a.z + (b.z - a.z) * s + j.z,
          });
        }
      }
      paths.push({ points: loopPts, opacity: op, width: w, isAccent: false, closed: true });
    }

    // Vertical window mullions on all 4 facades
    if (mullionsPerSide > 0) {
      for (let side = 0; side < 4; side++) {
        const aB = bot[side];
        const bB = bot[(side + 1) % 4];
        const aT = top[side];
        const bT = top[(side + 1) % 4];
        for (let m = 1; m <= mullionsPerSide; m++) {
          const s = m / (mullionsPerSide + 1);
          pushEdge(
            { x: aB.x + (bB.x - aB.x) * s, y: yBottom, z: aB.z + (bB.z - aB.z) * s },
            { x: aT.x + (bT.x - aT.x) * s, y: yTop, z: aT.z + (bT.z - aT.z) * s },
            0.16,
            0.58,
            seedBase + side * 59 + m * 19,
            false,
            0.01
          );
        }
      }
    }
  };

  // NOTE: In our projection, negative Y points UP.
  // 1. Ground plaza plinth / wide architectural stepped podium
  addBox(0, 1.18, 0.96, 1.32, 0.88, 2, 5, 10, false);
  addBox(0, 0.96, 0.56, 0.98, 0.68, 3, 4, 210, false);

  // 2. Main tall studio tower body
  addBox(-0.1, 0.56, -0.78, 0.56, 0.48, 10, 4, 420, true);

  // 3. Adjacent cantilevered wing (creates unmistakable asymmetric modern skyline)
  addBox(0.56, 0.56, -0.24, 0.34, 0.34, 6, 3, 730, false);

  // 4. Stepped upper crown / penthouse volume
  addBox(-0.16, -0.78, -1.18, 0.36, 0.34, 4, 3, 940, true);

  // 5. Roof spire / broadcast mast (subtle vertical silhouette cue)
  pushEdge({ x: -0.22, y: -1.18, z: -0.05 }, { x: -0.22, y: -1.56, z: -0.05 }, 0.52, 1.15, 1200, true, 0.008);
  pushEdge({ x: -0.08, y: -1.18, z: 0.08 }, { x: -0.08, y: -1.42, z: 0.08 }, 0.34, 0.85, 1250, false, 0.01);

  // 6. Signature continuous-line circular arch / sky-ring courtyard intersecting the facade
  //    (subtle CircleHq motif woven directly into the building elevation!)
  for (let ring = 0; ring < 3; ring++) {
    const pts: Point3D[] = [];
    const r = 0.28 + ring * 0.025;
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const wobble = Math.sin(a * 3 + ring) * 0.012;
      pts.push({
        x: -0.1 + Math.cos(a) * (r + wobble),
        y: -0.14 + Math.sin(a) * (r + wobble),
        z: 0.51 + ring * 0.015,
      });
    }
    paths.push({
      points: pts,
      opacity: ring === 0 ? 0.72 : 0.32,
      width: ring === 0 ? 1.45 : 0.75,
      isAccent: ring === 0,
      closed: true,
    });
  }

  // 7. Continuous swirling ink contour ribbon wrapping diagonally around the tower
  for (let spiral = 0; spiral < 2; spiral++) {
    const pts: Point3D[] = [];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 4.5 + spiral * Math.PI;
      const y = 1.05 - t * 2.35;
      const radius = 1.18 - t * 0.52 + Math.sin(t * Math.PI * 5 + spiral) * 0.08;
      pts.push({
        x: Math.cos(angle) * radius * 0.96,
        y,
        z: Math.sin(angle) * radius * 0.72,
      });
    }
    paths.push({
      points: pts,
      opacity: spiral === 0 ? 0.24 : 0.14,
      width: 0.72,
      isAccent: false,
    });
  }

  // 8. Fine diagonal structural bracing inside main tower facade for architectural craft
  for (let b = 0; b < 3; b++) {
    const y0 = 0.56 - b * 0.44;
    const y1 = y0 - 0.44;
    pushEdge({ x: -0.66, y: y0, z: 0.48 }, { x: 0.46, y: y1, z: 0.48 }, 0.17, 0.65, 1400 + b * 29, false, 0.012);
    pushEdge({ x: 0.46, y: y0, z: -0.48 }, { x: -0.66, y: y1, z: -0.48 }, 0.15, 0.65, 1500 + b * 29, false, 0.012);
  }

  return paths;
}

const BUILDING_PATHS = buildArchitecturePaths();

interface AboutWireframeSculptureProps {
  className?: string;
}

/**
 * Interactive continuous-line 3D architectural building sculpture behind the About hero.
 * Smoothly orbits in response to cursor movement with subtle hand-drawn line breathing
 * and magnetic thread deflection. Adapts cleanly between light ink and dark chalk.
 */
export function AboutWireframeSculpture({ className = '' }: AboutWireframeSculptureProps) {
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

      // Positioned slightly right-of-center so the stepped tower rises cleanly behind the headline
      const cx = width * (width < 768 ? 0.54 : 0.64);
      const cy = height * (width < 768 ? 0.44 : 0.48);
      const scale = Math.min(width * 0.25, height * 0.34, 245);

      // Classic three-quarter architectural elevation angle with gentle live drift
      const rotY = -0.58 + Math.sin(t * 0.22) * 0.16 + ptr.x * 0.42;
      const rotX = 0.14 + Math.cos(t * 0.18) * 0.05 + ptr.y * 0.2;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cursorPx = (ptr.x * 0.5 + 0.5) * width;
      const cursorPy = (ptr.y * 0.5 + 0.5) * height;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < BUILDING_PATHS.length; i++) {
        const path = BUILDING_PATHS[i];
        const pts = path.points;
        if (pts.length < 2) continue;

        ctx.beginPath();
        let depthSum = 0;

        for (let k = 0; k < pts.length; k++) {
          const p = pts[k];
          // Subtle living sketch shimmer
          const breathe = Math.sin(t * 1.1 + i * 0.45 + k * 0.18) * 0.004;

          const x1 = (p.x + breathe) * cosY + p.z * sinY;
          const z1 = -(p.x + breathe) * sinY + p.z * cosY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = p.y * sinX + z1 * cosX;

          depthSum += z2;

          // Mild architectural perspective
          const persp = 5.4 / (5.4 - z2 * 0.9);
          let sx = cx + x1 * scale * persp;
          let sy = cy + y2 * scale * persp;

          // Gentle magnetic repulsion around the cursor
          if (ptr.active) {
            const dx = sx - cursorPx;
            const dy = sy - cursorPy;
            const distSq = dx * dx + dy * dy;
            const r = 135;
            if (distSq < r * r && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / r) * 18;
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
        const depthFade = Math.max(0.45, Math.min(1.25, 0.88 + avgZ * 0.25));

        if (path.isAccent) {
          ctx.strokeStyle = `rgba(255, 0, 0, ${Math.min(0.82, path.opacity * depthFade)})`;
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
