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
  isWave?: boolean;
}

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/**
 * Generates an unmistakable, hand-sketched 3D continuous-line maritime cargo ship
 * carrying multi-tier stacks of shipping containers across its open deck, with a
 * sweeping curved prow/bow, stern bridge superstructure, radar masts, red funnel,
 * and rippling continuous ocean wave contours beneath the waterline.
 */
function buildContainerShipPaths(): StrokePath[] {
  const paths: StrokePath[] = [];

  const jitter = (idx: number, amp = 0.011): Point3D => ({
    x: (hash(idx * 1.37) - 0.5) * amp,
    y: (hash(idx * 2.91) - 0.5) * amp,
    z: (hash(idx * 4.19) - 0.5) * amp,
  });

  const pushEdge = (
    a: Point3D,
    b: Point3D,
    opacity: number,
    width: number,
    seed: number,
    isAccent = false,
    amp = 0.01,
    steps = 8
  ) => {
    const pts: Point3D[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const bow = Math.sin(t * Math.PI) * amp;
      const j = jitter(seed + i * 7.3, bow * 1.6);
      pts.push({
        x: a.x + (b.x - a.x) * t + j.x,
        y: a.y + (b.y - a.y) * t + j.y,
        z: a.z + (b.z - a.z) * t + j.z,
      });
    }
    paths.push({ points: pts, opacity, width, isAccent });
  };

  // Helper: wire box (containers, bridge tiers, funnel)
  const addBox = (
    x0: number,
    x1: number,
    yBot: number,
    yTop: number,
    z0: number,
    z1: number,
    op: number,
    w: number,
    seed: number,
    isAccent = false,
    ribs = 0
  ) => {
    const b: Point3D[] = [
      { x: x0, y: yBot, z: z0 },
      { x: x1, y: yBot, z: z0 },
      { x: x1, y: yBot, z: z1 },
      { x: x0, y: yBot, z: z1 },
    ];
    const t: Point3D[] = [
      { x: x0, y: yTop, z: z0 },
      { x: x1, y: yTop, z: z0 },
      { x: x1, y: yTop, z: z1 },
      { x: x0, y: yTop, z: z1 },
    ];
    for (let i = 0; i < 4; i++) {
      const n = (i + 1) % 4;
      pushEdge(b[i], b[n], op * 0.85, w * 0.9, seed + i * 7, isAccent, 0.007, 5);
      pushEdge(t[i], t[n], op, w, seed + i * 11 + 40, isAccent, 0.007, 5);
      pushEdge(b[i], t[i], op, w, seed + i * 13 + 80, isAccent, 0.007, 5);
    }
    // Optional corrugated vertical container ribs on outer walls
    if (ribs > 0) {
      for (let r = 1; r < ribs; r++) {
        const f = r / ribs;
        const rx = x0 + (x1 - x0) * f;
        pushEdge({ x: rx, y: yBot, z: z1 }, { x: rx, y: yTop, z: z1 }, op * 0.45, w * 0.55, seed + r * 17 + 120, isAccent, 0.004, 3);
        pushEdge({ x: rx, y: yBot, z: z0 }, { x: rx, y: yTop, z: z0 }, op * 0.32, w * 0.5, seed + r * 19 + 160, isAccent, 0.004, 3);
      }
    }
  };

  // NOTE: Ship faces +X (sharp pointed bow right), stern at -X (left), negative Y = UP.
  // 1. SWEEPING MARITIME HULL (4 horizontal cross-section slices from keel to main deck)
  const hullLevels = [
    { y: 0.36, halfW: 0.24, xStern: -1.16, xBowStart: 0.72, xBowTip: 1.24, op: 0.34, w: 0.95 }, // waterline
    { y: 0.24, halfW: 0.34, xStern: -1.24, xBowStart: 0.76, xBowTip: 1.38, op: 0.42, w: 1.05 }, // mid hull
    { y: 0.12, halfW: 0.4, xStern: -1.28, xBowStart: 0.78, xBowTip: 1.48, op: 0.56, w: 1.3 },  // upper flare
    { y: 0.04, halfW: 0.41, xStern: -1.3, xBowStart: 0.8, xBowTip: 1.54, op: 0.68, w: 1.5 },    // main deck gunwale
  ];

  const hullLoops: Point3D[][] = hullLevels.map((lvl, li) => {
    const pts: Point3D[] = [
      { x: lvl.xStern, y: lvl.y, z: -lvl.halfW * 0.78 },
      { x: lvl.xStern + 0.18, y: lvl.y, z: -lvl.halfW },
      { x: lvl.xBowStart, y: lvl.y, z: -lvl.halfW },
      { x: (lvl.xBowStart + lvl.xBowTip) * 0.55, y: lvl.y, z: -lvl.halfW * 0.56 },
      { x: lvl.xBowTip, y: lvl.y, z: 0 }, // dramatic sharp bow point!
      { x: (lvl.xBowStart + lvl.xBowTip) * 0.55, y: lvl.y, z: lvl.halfW * 0.56 },
      { x: lvl.xBowStart, y: lvl.y, z: lvl.halfW },
      { x: lvl.xStern + 0.18, y: lvl.y, z: lvl.halfW },
      { x: lvl.xStern, y: lvl.y, z: lvl.halfW * 0.78 },
    ];
    paths.push({
      points: pts,
      opacity: lvl.op,
      width: lvl.w,
      isAccent: li === 0, // crisp red waterline stripe echoing real cargo ships!
      closed: true,
    });
    return pts;
  });

  // Vertical hull station ribs connecting keel up to main deck
  const ribIndices = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  ribIndices.forEach((ri) => {
    const pts = hullLoops.map((loop) => loop[ri]);
    paths.push({ points: pts, opacity: ri === 4 ? 0.72 : 0.36, width: ri === 4 ? 1.4 : 0.85, isAccent: false });
  });

  // Extra vertical hull framing plates along both long sides
  for (let i = 0; i < 8; i++) {
    const x = -0.95 + i * 0.24;
    [-1, 1].forEach((side) => {
      pushEdge(
        { x, y: 0.36, z: side * 0.28 },
        { x, y: 0.04, z: side * 0.41 },
        0.22,
        0.65,
        200 + i * 11 + side,
        false,
        0.005,
        4
      );
    });
  }

  // Raised forecastle bow bulwark at the front tip
  pushEdge({ x: 1.02, y: 0.04, z: -0.31 }, { x: 1.54, y: -0.05, z: 0 }, 0.62, 1.35, 310, false, 0.006, 6);
  pushEdge({ x: 1.02, y: 0.04, z: 0.31 }, { x: 1.54, y: -0.05, z: 0 }, 0.62, 1.35, 320, false, 0.006, 6);
  pushEdge({ x: 1.54, y: 0.04, z: 0 }, { x: 1.54, y: -0.05, z: 0 }, 0.62, 1.25, 330, false, 0.004, 3);

  // 2. STERN SUPERSTRUCTURE / BRIDGE TOWER (-X left side)
  // Lower crew deckhouse
  addBox(-1.14, -0.78, 0.04, -0.26, -0.31, 0.31, 0.56, 1.2, 400, false, 2);
  // Mid accommodation tier
  addBox(-1.08, -0.8, -0.26, -0.46, -0.28, 0.28, 0.54, 1.15, 460, false, 2);
  // Upper wide navigation bridge wings protruding across hull!
  addBox(-1.02, -0.82, -0.46, -0.6, -0.44, 0.44, 0.66, 1.3, 520, false, 0);
  // Bridge forward window band
  pushEdge({ x: -0.82, y: -0.51, z: -0.41 }, { x: -0.82, y: -0.51, z: 0.41 }, 0.55, 0.9, 570, false, 0.004, 6);
  // Radar mast atop bridge
  pushEdge({ x: -0.92, y: -0.6, z: 0 }, { x: -0.92, y: -0.88, z: 0 }, 0.62, 1.15, 590, false, 0.004, 4);
  pushEdge({ x: -0.92, y: -0.8, z: -0.14 }, { x: -0.92, y: -0.8, z: 0.14 }, 0.52, 0.95, 600, false, 0.004, 3);

  // Iconic CircleHq RED smokestack funnel tucked behind bridge!
  addBox(-1.2, -1.04, -0.26, -0.66, -0.12, 0.12, 0.82, 1.35, 620, true, 0);

  // 3. THREE DENSE BAYS OF STACKED INTERMODAL SHIPPING CONTAINERS
  // Bay configurations: [xStart, xEnd, tiersFront, tiersMid, tiersBack, accentCoords]
  const bays = [
    { x0: -0.7, x1: -0.26, heights: [3, 4, 2] }, // tall stern bay
    { x0: -0.18, x1: 0.28, heights: [4, 3, 3] }, // hero center bay
    { x0: 0.36, x1: 0.78, heights: [2, 3, 2] },  // tapered forward bay
  ];

  const laneBounds: [number, number][] = [
    [-0.36, -0.13],
    [-0.1, 0.1],
    [0.13, 0.36],
  ];

  const cH = 0.115;
  let cSeed = 700;

  bays.forEach((bay, bi) => {
    laneBounds.forEach(([z0, z1], li) => {
      const tiers = bay.heights[li];
      for (let tier = 0; tier < tiers; tier++) {
        const yBot = 0.04 - tier * cH;
        const yTop = yBot - (cH - 0.012);
        // Pick a few signature crimson containers scattered organically like a real cargo deck!
        const isRed =
          (bi === 1 && li === 2 && tier === 3) ||
          (bi === 0 && li === 0 && tier === 2) ||
          (bi === 2 && li === 1 && tier === 2);

        addBox(
          bay.x0,
          bay.x1,
          yBot,
          yTop,
          z0,
          z1,
          isRed ? 0.84 : 0.44,
          isRed ? 1.25 : 0.85,
          cSeed,
          isRed,
          3
        );
        cSeed += 41;
      }
    });
  });

  // 4. CONTINUOUS UNDULATING OCEAN WAVE LINES beneath the cargo hull
  for (let w = 0; w < 4; w++) {
    const zWave = -0.58 + w * 0.4;
    const pts: Point3D[] = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const x = -1.65 + t * 3.55;
      pts.push({
        x,
        y: 0.4 + w * 0.045 + Math.sin(x * 3.6 + w * 1.4) * 0.032,
        z: zWave,
      });
    }
    paths.push({
      points: pts,
      opacity: w === 1 || w === 2 ? 0.34 : 0.18,
      width: 0.8,
      isAccent: false,
      isWave: true,
    });
  }

  return paths;
}

const SHIP_PATHS = buildContainerShipPaths();

interface WorkContainerWireframeProps {
  className?: string;
}

/**
 * Interactive 3D continuous-line maritime container ship wireframe layered behind
 * the Work page hero. Gently rolls over undulating wave lines and orbits toward the
 * viewer's cursor in both light ink and dark chalk themes.
 */
export function WorkContainerWireframe({ className = '' }: WorkContainerWireframeProps) {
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

      // Positioned slightly right-of-center so the bow points energetically across the hero
      const cx = width * (width < 768 ? 0.52 : 0.6);
      const cy = height * (width < 768 ? 0.49 : 0.54);
      const scale = Math.min(width * 0.25, height * 0.42, 290);

      // Gentle maritime roll & pitch + cursor-reactive 3/4 view
      const rotY = -0.44 + Math.sin(t * 0.22) * 0.14 + ptr.x * 0.36;
      const rotX = 0.2 + Math.cos(t * 0.55) * 0.03 + ptr.y * 0.16;
      const rollZ = Math.sin(t * 0.68) * 0.025;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosZ = Math.cos(rollZ);
      const sinZ = Math.sin(rollZ);

      const cursorPx = (ptr.x * 0.5 + 0.5) * width;
      const cursorPy = (ptr.y * 0.5 + 0.5) * height;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < SHIP_PATHS.length; i++) {
        const path = SHIP_PATHS[i];
        const pts = path.points;
        if (pts.length < 2) continue;

        ctx.beginPath();
        let depthSum = 0;

        for (let k = 0; k < pts.length; k++) {
          const p = pts[k];
          const waveY = path.isWave ? Math.sin(t * 1.9 + p.x * 2.8 + i * 0.7) * 0.025 : 0;

          // Subtle maritime hull pitch/roll
          const px = path.isWave ? p.x : p.x * cosZ - p.y * sinZ;
          const py = path.isWave ? p.y + waveY : p.x * sinZ + p.y * cosZ;

          const x1 = px * cosY + p.z * sinY;
          const z1 = -px * sinY + p.z * cosY;
          const y2 = py * cosX - z1 * sinX;
          const z2 = py * sinX + z1 * cosX;

          depthSum += z2;

          const persp = 5.2 / (5.2 - z2 * 0.85);
          let sx = cx + x1 * scale * persp;
          let sy = cy + y2 * scale * persp;

          if (ptr.active) {
            const dx = sx - cursorPx;
            const dy = sy - cursorPy;
            const distSq = dx * dx + dy * dy;
            const r = 135;
            if (distSq < r * r && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / r) * 16;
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
          ctx.strokeStyle = `rgba(255, 0, 0, ${Math.min(0.86, path.opacity * depthFade)})`;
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
