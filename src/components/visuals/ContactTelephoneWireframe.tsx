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
 * Generates an iconic, hand-sketched 3D continuous-line classic desk telephone:
 * sloped vintage base chassis, cradle prongs, angled circular rotary dial with
 * 10 finger holes & red finger stop, arched sculptural handset with flared ear/mouth
 * bells, and a lively coiled spiral cord trailing off the left side.
 */
function buildTelephonePaths(): StrokePath[] {
  const paths: StrokePath[] = [];

  const roundRectLoop = (y: number, hw: number, hd: number, zOff: number, seed: number, op: number, w: number) => {
    const pts: Point3D[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      // Superellipse smoothly approximates a rounded vintage telephone base
      const j = (hash(seed + i * 7.3) - 0.5) * 0.012;
      const x = Math.sign(cos) * Math.pow(Math.abs(cos), 0.58) * (hw + j);
      const z = zOff + Math.sign(sin) * Math.pow(Math.abs(sin), 0.58) * (hd + j);
      pts.push({ x, y, z });
    }
    paths.push({ points: pts, opacity: op, width: w, isAccent: false, closed: true });
  };

  // NOTE: Negative Y points UP, +Z points toward viewer.
  // 1. Sloped Vintage Telephone Body (stacked contour slices from wide base to upper cradle)
  const sliceCount = 11;
  for (let s = 0; s < sliceCount; s++) {
    const t = s / (sliceCount - 1);
    const y = 0.68 - t * 0.72;
    const hw = 0.72 - t * 0.24;
    const hd = 0.62 - t * 0.24;
    const zOff = -t * 0.14;
    const isEdge = s === 0 || s === sliceCount - 1;
    roundRectLoop(y, hw, hd, zOff, 20 + s * 19, isEdge ? 0.58 : 0.22, isEdge ? 1.35 : 0.75);
  }

  // Vertical contour ribs flowing up the sloped chassis sides
  for (let v = 0; v < 12; v++) {
    const a = (v / 12) * Math.PI * 2;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const pts: Point3D[] = [];
    for (let s = 0; s < sliceCount; s++) {
      const t = s / (sliceCount - 1);
      const y = 0.68 - t * 0.72;
      const hw = 0.72 - t * 0.24;
      const hd = 0.62 - t * 0.24;
      const zOff = -t * 0.14;
      pts.push({
        x: Math.sign(cos) * Math.pow(Math.abs(cos), 0.58) * hw,
        y,
        z: zOff + Math.sign(sin) * Math.pow(Math.abs(sin), 0.58) * hd,
      });
    }
    paths.push({ points: pts, opacity: 0.26, width: 0.72, isAccent: false });
  }

  // 2. Twin Cradle Prongs rising from top deck
  [-0.22, 0.22].forEach((px, pi) => {
    const pts: Point3D[] = [
      { x: px - 0.06, y: -0.04, z: -0.14 },
      { x: px - 0.06, y: -0.26, z: -0.12 },
      { x: px, y: -0.32, z: -0.12 },
      { x: px + 0.06, y: -0.26, z: -0.12 },
      { x: px + 0.06, y: -0.04, z: -0.14 },
    ];
    paths.push({ points: pts, opacity: 0.48, width: 1.05, isAccent: false });
    // Little inner cradle lip
    paths.push({
      points: [
        { x: px - 0.05, y: -0.06, z: -0.24 },
        { x: px - 0.05, y: -0.22, z: -0.22 },
        { x: px + 0.05, y: -0.22, z: -0.22 },
        { x: px + 0.05, y: -0.06, z: -0.24 },
      ],
      opacity: 0.34,
      width: 0.85,
      isAccent: pi === 1,
    });
  });

  // 3. Angled Circular Rotary Dial centered on the front slope (signature red ring + 10 holes!)
  const dialCenter = { x: 0, y: 0.29, z: 0.37 };
  const dialTilt = 0.78; // tilts dial flush along sloped front face
  const cosD = Math.cos(dialTilt);
  const sinD = Math.sin(dialTilt);

  const dialRing = (radius: number, op: number, w: number, isAccent: boolean, segs = 40) => {
    const pts: Point3D[] = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const lx = Math.cos(a) * radius;
      const ly = Math.sin(a) * radius;
      pts.push({
        x: dialCenter.x + lx,
        y: dialCenter.y + ly * cosD,
        z: dialCenter.z + ly * sinD + 0.02,
      });
    }
    paths.push({ points: pts, opacity: op, width: w, isAccent, closed: true });
  };

  dialRing(0.32, 0.82, 1.5, true); // bold red rotary dial bezel!
  dialRing(0.28, 0.45, 0.9, false);
  dialRing(0.11, 0.65, 1.15, true); // inner red label ring

  // 10 crisp circular rotary finger holes around the dial
  for (let h = 0; h < 10; h++) {
    const a = -0.35 + h * 0.52;
    const hcx = Math.cos(a) * 0.205;
    const hcy = Math.sin(a) * 0.205;
    const holePts: Point3D[] = [];
    for (let k = 0; k <= 14; k++) {
      const ka = (k / 14) * Math.PI * 2;
      const lx = hcx + Math.cos(ka) * 0.044;
      const ly = hcy + Math.sin(ka) * 0.044;
      holePts.push({
        x: dialCenter.x + lx,
        y: dialCenter.y + ly * cosD,
        z: dialCenter.z + ly * sinD + 0.03,
      });
    }
    paths.push({ points: holePts, opacity: 0.5, width: 0.9, isAccent: false, closed: true });
  }

  // 4. Sculptural Curved Handset resting across the top cradle
  const handsetRings = 24;
  const ringSegs = 18;
  const handsetGrid: Point3D[][] = [];

  for (let i = 0; i < handsetRings; i++) {
    const t = i / (handsetRings - 1); // 0 = left bell, 1 = right bell
    const u = t * 2 - 1; // -1 -> 1

    // Classic arched bridge curving gracefully over the cradle
    const cx = u * 0.86;
    const archY = -0.44 - (1 - u * u) * 0.14;
    // Flared earpiece & mouthpiece bells at both ends (u near -1 or +1)
    const isBell = Math.abs(u) > 0.62;
    const bellFactor = isBell ? Math.pow((Math.abs(u) - 0.62) / 0.38, 1.35) : 0;
    const cy = archY + bellFactor * 0.22;
    const r = 0.095 + bellFactor * 0.115;

    const ringPts: Point3D[] = [];
    for (let s = 0; s <= ringSegs; s++) {
      const a = (s / ringSegs) * Math.PI * 2;
      const rx = bellFactor * 0.05;
      ringPts.push({
        x: cx + Math.cos(a) * rx,
        y: cy + Math.sin(a) * r,
        z: -0.14 + Math.cos(a) * r * (1 - bellFactor * 0.15),
      });
    }
    handsetGrid.push(ringPts);

    paths.push({
      points: ringPts,
      opacity: i === 0 || i === handsetRings - 1 ? 0.64 : isBell ? 0.34 : 0.22,
      width: i === 0 || i === handsetRings - 1 ? 1.3 : 0.8,
      isAccent: i === 0 || i === handsetRings - 1,
      closed: true,
    });
  }

  // Continuous lengthwise contour lines running smoothly from left bell to right bell
  for (let v = 0; v < 8; v++) {
    const sIdx = Math.floor((v / 8) * ringSegs);
    const pts: Point3D[] = handsetGrid.map((ring) => ring[sIdx]);
    paths.push({
      points: pts,
      opacity: v % 2 === 0 ? 0.5 : 0.24,
      width: v % 2 === 0 ? 1.15 : 0.72,
      isAccent: false,
    });
  }

  // 5. Iconic Coiled Helical Telephone Cord spiraling from left earpiece down to base!
  const coilPts: Point3D[] = [];
  const coilSteps = 180;
  const turns = 12;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    // Graceful drooping catenary curve from left handset bell to left chassis flank
    const ax = -0.84 - Math.sin(t * Math.PI) * 0.36 + t * 0.18;
    const ay = -0.18 + t * 0.72 + Math.sin(t * Math.PI) * 0.34;
    const az = -0.12 + t * 0.12 + Math.sin(t * Math.PI) * 0.1;

    const a = t * turns * Math.PI * 2;
    const cr = 0.085;
    coilPts.push({
      x: ax + Math.cos(a) * cr,
      y: ay + Math.sin(a) * cr * 0.45,
      z: az + Math.sin(a) * cr,
    });
  }
  paths.push({ points: coilPts, opacity: 0.62, width: 1.18, isAccent: false });

  // Parallel faint echo coil strand for hand-inked depth
  const coilEcho: Point3D[] = coilPts.map((p) => ({
    x: p.x + 0.012,
    y: p.y + 0.01,
    z: p.z - 0.01,
  }));
  paths.push({ points: coilEcho, opacity: 0.26, width: 0.7, isAccent: true });

  return paths;
}

const TELEPHONE_PATHS = buildTelephonePaths();

interface ContactTelephoneWireframeProps {
  className?: string;
}

/**
 * Interactive 3D continuous-line classic desk telephone sculpture behind the Contact hero.
 * Smoothly rotates toward cursor movement with subtle hand-inked line breathing.
 */
export function ContactTelephoneWireframe({ className = '' }: ContactTelephoneWireframeProps) {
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

      const cx = width * (width < 768 ? 0.56 : 0.64);
      const cy = height * (width < 768 ? 0.46 : 0.5);
      const scale = Math.min(width * 0.27, height * 0.42, 285);

      const rotY = -0.36 + Math.sin(t * 0.24) * 0.2 + ptr.x * 0.44;
      const rotX = 0.22 + Math.cos(t * 0.19) * 0.06 + ptr.y * 0.2;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cursorPx = (ptr.x * 0.5 + 0.5) * width;
      const cursorPy = (ptr.y * 0.5 + 0.5) * height;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < TELEPHONE_PATHS.length; i++) {
        const path = TELEPHONE_PATHS[i];
        const pts = path.points;
        if (pts.length < 2) continue;

        ctx.beginPath();
        let depthSum = 0;

        for (let k = 0; k < pts.length; k++) {
          const p = pts[k];
          const breathe = Math.sin(t * 1.15 + i * 0.28 + k * 0.12) * 0.004;

          const x1 = (p.x + breathe) * cosY + p.z * sinY;
          const z1 = -(p.x + breathe) * sinY + p.z * cosY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = p.y * sinX + z1 * cosX;

          depthSum += z2;

          const persp = 4.9 / (4.9 - z2 * 0.85);
          let sx = cx + x1 * scale * persp;
          let sy = cy + y2 * scale * persp;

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
        const depthFade = Math.max(0.42, Math.min(1.28, 0.86 + avgZ * 0.28));

        if (path.isAccent) {
          ctx.strokeStyle = `rgba(255, 0, 0, ${Math.min(0.84, path.opacity * depthFade)})`;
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
