import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { setScrollLock } from "@/utils/smoothScroll";

const STRAND_COUNT = 34;
const PTS_PER_STRAND = 64;

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface WireShape {
  name: string;
  /** STRAND_COUNT arrays, each with PTS_PER_STRAND 3D points for seamless thread-by-thread morphing. */
  strands: Point3D[][];
  accentIndices: number[];
}

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/** Resample any 3D polyline evenly to exact count so strand morphs stay silky and smooth. */
function resample3D(src: Point3D[], count: number): Point3D[] {
  if (src.length === 0)
    return Array.from({ length: count }, () => ({ x: 0, y: 0, z: 0 }));
  if (src.length === 1)
    return Array.from({ length: count }, () => ({ ...src[0] }));

  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < src.length - 1; i++) {
    const d = Math.hypot(
      src[i + 1].x - src[i].x,
      src[i + 1].y - src[i].y,
      src[i + 1].z - src[i].z,
    );
    segs.push(d);
    total += d;
  }

  const out: Point3D[] = [];
  for (let k = 0; k < count; k++) {
    let target = (k / (count - 1)) * total;
    let idx = 0;
    while (idx < segs.length - 1 && target > segs[idx]) {
      target -= segs[idx];
      idx++;
    }
    const a = src[idx];
    const b = src[idx + 1];
    const f = segs[idx] > 0 ? target / segs[idx] : 0;
    out.push({
      x: a.x + (b.x - a.x) * f,
      y: a.y + (b.y - a.y) * f,
      z: a.z + (b.z - a.z) * f,
    });
  }
  return out;
}

/** Helper: rectangular 3D contour loop at elevation y with organic hand-inked tremor. */
function boxLoop(
  cx: number,
  y: number,
  cz: number,
  hw: number,
  hd: number,
  seed: number,
  amp = 0.016,
): Point3D[] {
  const c: Point3D[] = [
    { x: cx - hw, y, z: cz - hd },
    { x: cx + hw, y, z: cz - hd },
    { x: cx + hw, y, z: cz + hd },
    { x: cx - hw, y, z: cz + hd },
    { x: cx - hw, y, z: cz - hd },
  ];
  const raw: Point3D[] = [];
  for (let side = 0; side < 4; side++) {
    for (let s = 0; s < 16; s++) {
      const t = s / 16;
      const jx = (hash(seed + side * 31 + s * 7.1) - 0.5) * amp;
      const jy = (hash(seed + side * 19 + s * 5.3) - 0.5) * amp * 0.6;
      const jz = (hash(seed + side * 43 + s * 9.7) - 0.5) * amp;
      raw.push({
        x: c[side].x + (c[side + 1].x - c[side].x) * t + jx,
        y: y + jy,
        z: c[side].z + (c[side + 1].z - c[side].z) * t + jz,
      });
    }
  }
  raw.push(raw[0]);
  return resample3D(raw, PTS_PER_STRAND);
}

/** Helper: continuous vertical sketched line spanning a 3D facade edge. */
function verticalRib(
  x: number,
  y0: number,
  y1: number,
  z: number,
  seed: number,
  amp = 0.015,
): Point3D[] {
  const raw: Point3D[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    raw.push({
      x: x + (hash(seed + i * 7.1) - 0.5) * amp,
      y: y0 + (y1 - y0) * t,
      z: z + (hash(seed + i * 13.7) - 0.5) * amp,
    });
  }
  return resample3D(raw, PTS_PER_STRAND);
}

/** Helper: 3D tilted ellipse contour ring. */
function ellipseRing(
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number,
  plane: "xz" | "xy",
  seed: number,
  amp = 0.012,
): Point3D[] {
  const raw: Point3D[] = [];
  for (let i = 0; i <= PTS_PER_STRAND; i++) {
    const a = (i / PTS_PER_STRAND) * Math.PI * 2;
    const j = (hash(seed + i * 6.3) - 0.5) * amp;
    if (plane === "xz") {
      raw.push({
        x: cx + Math.cos(a) * (rx + j),
        y: cy + Math.sin(a * 2 + seed) * amp * 0.4,
        z: cz + Math.sin(a) * (rz + j),
      });
    } else {
      raw.push({
        x: cx + Math.cos(a) * (rx + j),
        y: cy + Math.sin(a) * (ry + j),
        z: cz + Math.cos(a * 2 + seed) * amp * 0.6,
      });
    }
  }
  return resample3D(raw, PTS_PER_STRAND);
}

/** 1. BUILDING — 3D stepped studio pavilion with floor slabs, columns, podium & sky-ring. */
function buildBuildingShape(): WireShape {
  const strands: Point3D[][] = [];
  // Podium base slabs (3)
  strands.push(boxLoop(0, 0.86, 0, 1.05, 0.72, 10));
  strands.push(boxLoop(0, 0.68, 0, 0.9, 0.6, 20));
  strands.push(boxLoop(0, 0.48, 0, 0.78, 0.52, 30));

  // Main tower floor slabs (9)
  for (let f = 0; f < 9; f++) {
    const y = 0.34 - f * 0.135;
    strands.push(boxLoop(0, y, 0, 0.62, 0.44, 100 + f * 17));
  }

  // Upper crown setbacks (3)
  strands.push(boxLoop(0, -0.82, 0, 0.44, 0.34, 310));
  strands.push(boxLoop(0, -0.96, 0, 0.36, 0.28, 320));
  strands.push(boxLoop(0, -1.08, 0, 0.28, 0.22, 330));

  // Corner vertical columns + mullions (12)
  const colPts: [number, number][] = [
    [-0.62, -0.44],
    [0.62, -0.44],
    [0.62, 0.44],
    [-0.62, 0.44],
    [-0.22, 0.44],
    [0.22, 0.44],
    [-0.22, -0.44],
    [0.22, -0.44],
    [-0.62, 0],
    [0.62, 0],
    [0, 0.44],
    [0, -0.44],
  ];
  colPts.forEach(([x, z], idx) => {
    strands.push(verticalRib(x, 0.86, -0.78, z, 400 + idx * 19));
  });

  // Signature red CircleHq sky-ring arch on the front facade (3)
  strands.push(ellipseRing(0, -0.2, 0.47, 0.26, 0.26, 0.02, "xy", 600, 0.01));
  strands.push(ellipseRing(0, -0.2, 0.48, 0.29, 0.29, 0.02, "xy", 610, 0.014));
  strands.push(ellipseRing(0, -0.2, 0.46, 0.23, 0.23, 0.02, "xy", 620, 0.012));

  // Swirling hand-drawn architectural contour ribbons wrapping the pavilion (4)
  for (let s = 0; s < 4; s++) {
    const raw: Point3D[] = [];
    for (let i = 0; i < PTS_PER_STRAND; i++) {
      const t = i / (PTS_PER_STRAND - 1);
      const a = t * Math.PI * 3.8 + s * (Math.PI / 2);
      const y = 0.86 - t * 1.98;
      const r = 0.96 - t * 0.42;
      raw.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r * 0.72 });
    }
    strands.push(raw);
  }

  return {
    name: "Building",
    strands: strands.slice(0, STRAND_COUNT),
    accentIndices: [27, 28, 30],
  };
}

/** 2. SKYSCRAPERS — 3D multi-tower modern skyline with central needle spire. */
function buildSkyscrapersShape(): WireShape {
  const strands: Point3D[][] = [];

  // Hero central tall skyscraper (10 floor loops)
  for (let f = 0; f < 10; f++) {
    const y = 0.84 - f * 0.19;
    const taper = f > 7 ? 0.76 : 1;
    strands.push(boxLoop(0, y, 0, 0.26 * taper, 0.26 * taper, 700 + f * 11));
  }

  // Central spire mast (2)
  strands.push(verticalRib(0, -0.92, -1.42, 0, 810, 0.008));
  strands.push(verticalRib(0.06, -0.88, -1.24, 0.04, 820, 0.008));

  // Left mid-tall tower (6 floor loops + 2 columns)
  for (let f = 0; f < 6; f++) {
    const y = 0.84 - f * 0.26;
    strands.push(boxLoop(-0.62, y, 0.14, 0.22, 0.2, 850 + f * 13));
  }
  strands.push(verticalRib(-0.84, 0.84, -0.48, 0.34, 910));
  strands.push(verticalRib(-0.4, 0.84, -0.48, 0.34, 920));

  // Right tall cantilevered tower (6 floor loops + 2 columns)
  for (let f = 0; f < 6; f++) {
    const y = 0.84 - f * 0.28;
    strands.push(boxLoop(0.64, y, -0.1, 0.22, 0.22, 950 + f * 15));
  }
  strands.push(verticalRib(0.42, 0.84, -0.58, 0.12, 1010));
  strands.push(verticalRib(0.86, 0.84, -0.58, 0.12, 1020));

  // Ground skyline plaza slabs (2)
  strands.push(boxLoop(0, 0.86, 0, 1.08, 0.56, 1050));
  strands.push(boxLoop(0, 0.94, 0, 1.18, 0.64, 1060));

  // Central tower crisp vertical ribs (4)
  strands.push(verticalRib(-0.26, 0.84, -0.88, 0.26, 1100));
  strands.push(verticalRib(0.26, 0.84, -0.88, 0.26, 1110));
  strands.push(verticalRib(-0.26, 0.84, -0.88, -0.26, 1120));
  strands.push(verticalRib(0.26, 0.84, -0.88, -0.26, 1130));

  return {
    name: "Skyscrapers",
    strands: strands.slice(0, STRAND_COUNT),
    accentIndices: [10, 11, 27],
  };
}

/** 3. HUMAN FIGURE — 3D contoured standing sculpture with raised reaching arm. */
function buildHumanShape(): WireShape {
  const strands: Point3D[][] = [];

  // Head oval contour rings (5)
  for (let r = 0; r < 5; r++) {
    const t = (r + 1) / 6;
    const phi = t * Math.PI;
    strands.push(
      ellipseRing(
        0.02,
        -0.88 - Math.cos(phi) * 0.22,
        0.02,
        Math.sin(phi) * 0.19,
        0.02,
        Math.sin(phi) * 0.21,
        "xz",
        1200 + r * 11,
        0.01,
      ),
    );
  }
  // Head profile gesture loop (1)
  strands.push(
    ellipseRing(0.02, -0.88, 0.02, 0.19, 0.22, 0.05, "xy", 1280, 0.01),
  );

  // Neck + Shoulders + Torso + Waist + Hips contour rings (11)
  for (let r = 0; r < 11; r++) {
    const t = r / 10;
    const cy = -0.62 + t * 0.88;
    const shoulder = Math.exp(-Math.pow((t - 0.12) / 0.2, 2)) * 0.28;
    const waist = Math.exp(-Math.pow((t - 0.64) / 0.22, 2)) * -0.1;
    const hip = Math.exp(-Math.pow((t - 0.94) / 0.18, 2)) * 0.14;
    const rx = Math.max(0.11, 0.16 + shoulder + waist + hip);
    const rz = 0.11 + Math.sin(t * Math.PI) * 0.07;
    strands.push(
      ellipseRing(
        Math.sin(t * Math.PI) * 0.02,
        cy,
        0,
        rx,
        0.02,
        rz,
        "xz",
        1300 + r * 19,
        0.01,
      ),
    );
  }

  // Left arm raised dynamically outward & up (5 continuous contour lines/rings)
  for (let a = 0; a < 5; a++) {
    const ang = (a / 5) * Math.PI * 2;
    const raw: Point3D[] = [];
    for (let k = 0; k < 20; k++) {
      const t = k / 19;
      raw.push({
        x: -0.34 - t * 0.52 + Math.cos(ang) * 0.07 * (1 - t * 0.4),
        y: -0.48 - t * 0.58 + Math.sin(t * Math.PI) * 0.08,
        z: 0.04 + t * 0.22 + Math.sin(ang) * 0.07 * (1 - t * 0.4),
      });
    }
    strands.push(resample3D(raw, PTS_PER_STRAND));
  }

  // Right arm poised downward (4 continuous strands)
  for (let a = 0; a < 4; a++) {
    const ang = (a / 4) * Math.PI * 2;
    const raw: Point3D[] = [];
    for (let k = 0; k < 20; k++) {
      const t = k / 19;
      raw.push({
        x: 0.34 + t * 0.28 + Math.cos(ang) * 0.065 * (1 - t * 0.4),
        y: -0.46 + t * 0.78,
        z: -0.02 - t * 0.08 + Math.sin(ang) * 0.065 * (1 - t * 0.4),
      });
    }
    strands.push(resample3D(raw, PTS_PER_STRAND));
  }

  // Left & Right Legs standing in contrapposto (6 vertical contour strands)
  [-1, 1].forEach((side) => {
    for (let l = 0; l < 3; l++) {
      const ang = (l / 3) * Math.PI * 2;
      const raw: Point3D[] = [];
      for (let k = 0; k < 24; k++) {
        const t = k / 23;
        raw.push({
          x: side * (0.16 + t * 0.08) + Math.cos(ang) * 0.1 * (1 - t * 0.42),
          y: 0.26 + t * 0.92,
          z: side * -0.03 + Math.sin(ang) * 0.1 * (1 - t * 0.42),
        });
      }
      strands.push(resample3D(raw, PTS_PER_STRAND));
    }
  });

  // Two continuous spiraling aura ribbons weaving around the human silhouette
  for (let s = 0; s < 2; s++) {
    const raw: Point3D[] = [];
    for (let i = 0; i < PTS_PER_STRAND; i++) {
      const t = i / (PTS_PER_STRAND - 1);
      const a = t * Math.PI * 5.2 + s * Math.PI;
      const y = -1.12 + t * 2.3;
      const env = 0.26 + Math.sin(t * Math.PI) * 0.34;
      raw.push({ x: Math.cos(a) * env, y, z: Math.sin(a) * env * 0.65 });
    }
    strands.push(raw);
  }

  return {
    name: "Human Figure",
    strands: strands.slice(0, STRAND_COUNT),
    accentIndices: [9, 32],
  };
}

/** 4. CIRCULAR DISK — 3D tilted concentric vinyl/aperture disk with sweeping outer orbit threads. */
function buildCircularDiskShape(): WireShape {
  const strands: Point3D[][] = [];

  // 24 crisp concentric flat disk rings (classic record/optical disk geometry)
  for (let r = 0; r < 24; r++) {
    const t = (r + 1) / 24;
    const radius = 0.12 + t * 0.96;
    const zOffset = Math.sin(t * Math.PI) * 0.04;
    strands.push(
      ellipseRing(
        0,
        0,
        zOffset,
        radius,
        radius,
        0.02,
        "xy",
        1800 + r * 7,
        0.008,
      ),
    );
  }

  // 6 slightly offset orbital halo rings around the disk rim giving 3D sculptural thickness
  for (let o = 0; o < 6; o++) {
    const zLayer = -0.14 + (o / 5) * 0.28;
    strands.push(
      ellipseRing(
        0,
        0,
        zLayer,
        1.06 - Math.abs(zLayer) * 0.4,
        1.06 - Math.abs(zLayer) * 0.4,
        0.02,
        "xy",
        2000 + o * 17,
        0.014,
      ),
    );
  }

  // 4 radial/spiral aperture threads radiating cleanly across the circular disk
  for (let s = 0; s < 4; s++) {
    const raw: Point3D[] = [];
    for (let i = 0; i < PTS_PER_STRAND; i++) {
      const t = i / (PTS_PER_STRAND - 1);
      const a = t * Math.PI * 2.5 + s * (Math.PI / 2);
      const rad = 0.1 + t * 1.02;
      raw.push({
        x: Math.cos(a) * rad,
        y: Math.sin(a) * rad,
        z: Math.sin(t * Math.PI * 3) * 0.06,
      });
    }
    strands.push(raw);
  }

  return {
    name: "Circular Disk",
    strands: strands.slice(0, STRAND_COUNT),
    accentIndices: [2, 3, 21, 30],
  };
}

const WIRE_SHAPES: WireShape[] = [
  buildBuildingShape(),
  buildSkyscrapersShape(),
  buildHumanShape(),
  buildCircularDiskShape(),
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Creative one-shot 3D continuous-line wireframe intro animation matching the
 * exact hand-sketched ink style of the About & Services hero sections.
 * Morphs fluidly across: Building -> Skyscrapers -> Human Figure -> Circular Disk.
 */
export function ContinuousLineLoader() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [fading, setFading] = useState(false);
  const [label, setLabel] = useState(WIRE_SHAPES[0].name);
  const skipRef = useRef(false);
  const fadingRef = useRef(false);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (done) {
      setScrollLock("intro-loader", false);
      return;
    }
    setScrollLock("intro-loader", true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastLabel = WIRE_SHAPES[0].name;
    const startTime = performance.now();

    // Timeline: draw-in (0.55s) -> 3 staggered morphs (0.95s each) -> disk hold (0.38s) -> exit zoom (0.45s)
    const DRAW_MS = 550;
    const STEP_MS = 950;
    const TOTAL_MORPHS = WIRE_SHAPES.length - 1;
    const DISK_HOLD_MS = 380;
    const EXIT_START = DRAW_MS + TOTAL_MORPHS * STEP_MS + DISK_HOLD_MS;
    const TOTAL_MS = EXIT_START + 450;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now: number) => {
      if (skipRef.current) {
        setDone(true);
        return;
      }

      const elapsed = now - startTime;
      const isDark = themeRef.current === "dark";
      const inkRgb = isDark ? "242, 240, 236" : "17, 17, 16";

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 - 12;
      const baseScale = Math.min(width, height) * 0.255;

      let fromShape = WIRE_SHAPES[0];
      let toShape = WIRE_SHAPES[0];
      let morphT = 0;
      let drawFrac = 1;
      let exitScale = 1;
      let globalAlpha = 1;
      let nextLabel = lastLabel;
      let activeAccent = WIRE_SHAPES[0].accentIndices;

      if (elapsed < DRAW_MS) {
        drawFrac = easeInOutCubic(Math.min(1, elapsed / DRAW_MS));
        fromShape = WIRE_SHAPES[0];
        toShape = WIRE_SHAPES[0];
        activeAccent = WIRE_SHAPES[0].accentIndices;
        nextLabel = WIRE_SHAPES[0].name;
      } else if (elapsed < DRAW_MS + TOTAL_MORPHS * STEP_MS) {
        const mTime = elapsed - DRAW_MS;
        const mIdx = Math.min(TOTAL_MORPHS - 1, Math.floor(mTime / STEP_MS));
        const localT = (mTime - mIdx * STEP_MS) / STEP_MS;

        fromShape = WIRE_SHAPES[mIdx];
        toShape = WIRE_SHAPES[mIdx + 1];

        const holdEnd = 0.28;
        if (localT <= holdEnd) {
          morphT = 0;
          activeAccent = fromShape.accentIndices;
          nextLabel = fromShape.name;
        } else {
          morphT = easeInOutCubic(
            Math.min(1, (localT - holdEnd) / (1 - holdEnd)),
          );
          activeAccent =
            morphT > 0.5 ? toShape.accentIndices : fromShape.accentIndices;
          nextLabel = morphT > 0.45 ? toShape.name : fromShape.name;
        }
      } else if (elapsed < EXIT_START) {
        fromShape = WIRE_SHAPES[WIRE_SHAPES.length - 1];
        toShape = fromShape;
        activeAccent = fromShape.accentIndices;
        nextLabel = fromShape.name;
      } else {
        const exitT = easeInOutCubic(Math.min(1, (elapsed - EXIT_START) / 450));
        fromShape = WIRE_SHAPES[WIRE_SHAPES.length - 1];
        toShape = fromShape;
        activeAccent = fromShape.accentIndices;
        exitScale = 1 + exitT * 3.1;
        globalAlpha = Math.max(0, 1 - exitT);
        nextLabel = fromShape.name;
        if (!fadingRef.current) {
          fadingRef.current = true;
          setFading(true);
        }
      }

      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }

      // Continuous sculptural 3D orbit rotation matching hero canvases
      const sec = elapsed * 0.001;
      const rotY = -0.46 + sec * 0.36;
      const rotX = 0.14 + Math.sin(sec * 0.85) * 0.12;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      ctx.save();
      ctx.globalAlpha = globalAlpha;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const maxPts = Math.max(2, Math.round(drawFrac * PTS_PER_STRAND));

      for (let s = 0; s < STRAND_COUNT; s++) {
        // Subtle staggered wave delay per strand so wireframe lines unravel & re-weave organically
        const strandOffset = (s / STRAND_COUNT) * 0.24;
        const localMorph =
          morphT === 0
            ? 0
            : easeInOutCubic(
                Math.max(0, Math.min(1, morphT * 1.24 - strandOffset)),
              );

        const aPts = fromShape.strands[s];
        const bPts = toShape.strands[s];
        if (!aPts || !bPts) continue;

        ctx.beginPath();
        let depthSum = 0;

        for (let k = 0; k < maxPts; k++) {
          const ap = aPts[k];
          const bp = bPts[k];
          const px = ap.x + (bp.x - ap.x) * localMorph;
          const py = ap.y + (bp.y - ap.y) * localMorph;
          const pz = ap.z + (bp.z - ap.z) * localMorph;

          const breathe = Math.sin(sec * 2.2 + s * 0.4 + k * 0.12) * 0.006;

          const x1 = (px + breathe) * cosY + pz * sinY;
          const z1 = -(px + breathe) * sinY + pz * cosY;
          const y2 = py * cosX - z1 * sinX;
          const z2 = py * sinX + z1 * cosX;

          depthSum += z2;

          const persp = 4.9 / (4.9 - z2 * 0.85);
          const sx = cx + x1 * baseScale * exitScale * persp;
          const sy = cy + y2 * baseScale * exitScale * persp;

          if (k === 0) {
            ctx.moveTo(sx, sy);
          } else {
            ctx.lineTo(sx, sy);
          }
        }

        const avgZ = depthSum / maxPts;
        const depthFade = Math.max(0.42, Math.min(1.25, 0.84 + avgZ * 0.26));
        const isAccent = activeAccent.includes(s);

        if (isAccent) {
          ctx.strokeStyle = `rgba(255, 0, 0, ${Math.min(0.84, 0.62 * depthFade)})`;
          ctx.lineWidth = 1.35;
        } else {
          const baseOp = s % 4 === 0 ? 0.48 : 0.22;
          ctx.strokeStyle = `rgba(${inkRgb}, ${Math.min(0.7, baseOp * depthFade)})`;
          ctx.lineWidth = s % 4 === 0 ? 1.05 : 0.72;
        }
        ctx.stroke();
      }

      // Crisp crimson CircleHq center point pulse during Circular Disk reveal
      if (toShape.name === "Circular Disk" && morphT > 0.65) {
        const dotAlpha = Math.min(1, (morphT - 0.65) / 0.35);
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 0, 0, ${dotAlpha})`;
        ctx.arc(
          cx,
          cy,
          Math.max(5, baseScale * 0.032) * (1 + (exitScale - 1) * 0.4),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      ctx.restore();

      if (elapsed >= TOTAL_MS) {
        setDone(true);
        return;
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      setScrollLock("intro-loader", false);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      role="status"
      aria-label="Loading CircleHq"
      className={`fixed inset-0 z-220 bg-canvas text-primary transition-opacity duration-400 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      <button
        type="button"
        onClick={() => {
          skipRef.current = true;
          setDone(true);
        }}
        className="absolute top-6 right-6 md:top-8 md:right-12 font-mono-data text-[11px] uppercase tracking-[0.14em] text-muted hover:text-brand-red-safe transition-colors"
      >
        Skip
      </button>

      <div className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span className="font-mono-data text-xs uppercase tracking-[0.18em] text-primary">
          {label}
        </span>
        <span className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-muted">
          CircleHq · Lagos
        </span>
      </div>
    </div>
  );
}
