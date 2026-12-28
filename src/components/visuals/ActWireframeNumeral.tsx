import { useEffect, useRef } from "react";
import { startObservedCanvasLoop } from "@/utils/canvasLoop";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface MeshPath {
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

function arcPoints(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  a0: number,
  a1: number,
  steps: number,
): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + (a1 - a0) * (i / steps);
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return out;
}

/**
 * Wide, bold display digit skeletons in local glyph space:
 * x in [0, 1.56], y in [-0.84, 0.84] — generously stretched horizontally
 * so thick 3D woven strokes carry heavy monumental weight.
 */
function getDigitPaths(digit: string): [number, number][][] {
  switch (digit) {
    case "0":
      return [arcPoints(0.78, 0, 0.64, 0.84, 0, Math.PI * 2, 42)];
    case "1":
      return [
        [
          [0.28, -0.46],
          [0.84, -0.84],
          [0.84, 0.84],
        ],
        [
          [0.22, 0.84],
          [1.42, 0.84],
        ],
      ];
    case "2":
      return [
        [
          ...arcPoints(
            0.78,
            -0.36,
            0.6,
            0.46,
            -Math.PI * 0.88,
            Math.PI * 0.22,
            26,
          ),
          [0.18, 0.84],
          [1.42, 0.84],
        ],
      ];
    case "3":
      return [
        arcPoints(0.74, -0.42, 0.56, 0.42, -Math.PI * 0.82, Math.PI * 0.5, 24),
        arcPoints(0.76, 0.42, 0.62, 0.44, -Math.PI * 0.5, Math.PI * 0.84, 26),
      ];
    default:
      return [arcPoints(0.78, 0, 0.64, 0.84, 0, Math.PI * 2, 40)];
  }
}

const DIGIT_ADVANCE = 1.88;

/**
 * Extrudes a 2-digit numeral ("01", "02", "03") into a heavy, wide 3D woven mesh
 * matching the exact soft background-blended opacity & wide stroke weight of the
 * footer "CIRCLEHQ." wireframe wordmark.
 */
function buildNumeralMesh(numeral: string): {
  paths: MeshPath[];
  totalWidth: number;
} {
  const chars = numeral.split("");
  const totalWidth = (chars.length - 1) * DIGIT_ADVANCE + 1.56;
  const xCenter = totalWidth / 2;
  const allPaths: MeshPath[] = [];

  // Heavy, wide stroke tube & deep 3D extrusion for bold display weight
  const tubeRadius = 0.215;
  const zDepth = 0.32;

  chars.forEach((ch, cIdx) => {
    const xOffset = cIdx * DIGIT_ADVANCE;
    const isSecondDigit = cIdx === chars.length - 1;
    const baseSeed = numeral.charCodeAt(cIdx) * 137 + cIdx * 911;
    const polys = getDigitPaths(ch);

    polys.forEach((poly, pIdx) => {
      if (poly.length < 2) return;

      const segLens: number[] = [];
      let totalLen = 0;
      for (let i = 0; i < poly.length - 1; i++) {
        const len = Math.hypot(
          poly[i + 1][0] - poly[i][0],
          poly[i + 1][1] - poly[i][1],
        );
        segLens.push(len);
        totalLen += len;
      }
      if (totalLen < 0.01) return;

      const sampleCount = Math.max(28, Math.round(totalLen * 30));
      const spine: { x: number; y: number; nx: number; ny: number }[] = [];

      for (let k = 0; k <= sampleCount; k++) {
        let target = (k / sampleCount) * totalLen;
        let idx = 0;
        while (idx < segLens.length - 1 && target > segLens[idx]) {
          target -= segLens[idx];
          idx++;
        }
        const a = poly[idx];
        const b = poly[idx + 1];
        const f = segLens[idx] > 0 ? target / segLens[idx] : 0;
        const x = a[0] + (b[0] - a[0]) * f + xOffset - xCenter;
        const y = a[1] + (b[1] - a[1]) * f;
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const dl = Math.hypot(dx, dy) || 1;
        spine.push({ x, y, nx: -dy / dl, ny: dx / dl });
      }

      // 1. 8 longitudinal 3D wireframe rails around the wide stroke
      for (let rail = 0; rail < 8; rail++) {
        const a = (rail / 8) * Math.PI * 2 + 0.2;
        const pts: Point3D[] = spine.map((sp, k) => {
          const j =
            (hash(baseSeed + pIdx * 111 + rail * 29 + k * 7) - 0.5) * 0.016;
          return {
            x: sp.x + sp.nx * (Math.cos(a) * tubeRadius + j),
            y: sp.y + sp.ny * (Math.cos(a) * tubeRadius + j),
            z: Math.sin(a) * zDepth + j,
          };
        });
        const isEdge = rail === 0 || rail === 4;
        allPaths.push({
          points: pts,
          opacity: isEdge ? 0.34 : 0.18,
          width: isEdge ? 1.15 : 0.68,
          isAccent: isSecondDigit && rail === 2,
        });
      }

      // 2. 4 counter-rotating helical woven threads criss-crossing the thick volume
      const turns = Math.max(4.5, totalLen * 6.8);
      for (let helix = 0; helix < 4; helix++) {
        const pts: Point3D[] = spine.map((sp, k) => {
          const t = k / sampleCount;
          const dir = helix % 2 === 0 ? 1 : -1;
          const phase = (helix / 4) * Math.PI * 2;
          const a = dir * t * turns * Math.PI * 2 + phase;
          const rWobble = 1 + Math.sin(t * 15 + cIdx + helix) * 0.11;
          return {
            x: sp.x + sp.nx * Math.cos(a) * tubeRadius * rWobble,
            y: sp.y + sp.ny * Math.cos(a) * tubeRadius * rWobble,
            z: Math.sin(a) * zDepth * rWobble,
          };
        });
        const isRedThread = isSecondDigit && helix === 0;
        allPaths.push({
          points: pts,
          opacity: isRedThread ? 0.34 : helix === 0 ? 0.26 : 0.16,
          width: 0.78,
          isAccent: isRedThread,
        });
      }

      // 3. Dense elliptical cross-section mesh ribs reinforcing the heavy cylindrical weave
      const ringStep = Math.max(2, Math.floor(sampleCount / 14));
      for (let k = 0; k <= sampleCount; k += ringStep) {
        const sp = spine[k];
        const ringPts: Point3D[] = [];
        for (let r = 0; r <= 14; r++) {
          const a = (r / 14) * Math.PI * 2;
          ringPts.push({
            x: sp.x + sp.nx * Math.cos(a) * tubeRadius,
            y: sp.y + sp.ny * Math.cos(a) * tubeRadius,
            z: Math.sin(a) * zDepth,
          });
        }
        allPaths.push({
          points: ringPts,
          opacity: 0.15,
          width: 0.62,
          isAccent: false,
          closed: true,
        });
      }
    });
  });

  return { paths: allPaths, totalWidth };
}

const MESH_CACHE = new Map<string, { paths: MeshPath[]; totalWidth: number }>();

function getCachedMesh(value: string) {
  let entry = MESH_CACHE.get(value);
  if (!entry) {
    entry = buildNumeralMesh(value);
    MESH_CACHE.set(value, entry);
  }
  return entry;
}

interface ActWireframeNumeralProps {
  value: string;
  className?: string;
}

/**
 * Wide, heavy-weight 3D woven mesh numeral ("01", "02", "03") softly blended
 * into the dark #0D0D0C background (matching the footer wordmark blend treatment)
 * with generous canvas margins so nothing is ever clipped.
 */
export function ActWireframeNumeral({
  value,
  className = "",
}: ActWireframeNumeralProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { paths, totalWidth } = getCachedMesh(value);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let time = 0;

    const drawFrame = (t: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.055;
      ptr.y += (ptr.ty - ptr.y) * 0.055;

      const cx = width * 0.5;
      const cy = height * 0.5;
      // Padded framing + horizontal wide stretch so digits look wide, bold & never clip
      const scaleX = width / (totalWidth + 1.15);
      const scaleY = height / 2.62;
      const scale = Math.min(scaleX, scaleY);
      const wideStretch = 1.16;

      const rotY = -0.14 + Math.sin(t * 0.24) * 0.08 + ptr.x * 0.2;
      const rotX = 0.09 + Math.cos(t * 0.21) * 0.04 + ptr.y * 0.14;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < paths.length; i++) {
        const path = paths[i];
        const pts = path.points;
        if (pts.length < 2) continue;

        ctx.beginPath();
        let depthSum = 0;

        for (let k = 0; k < pts.length; k++) {
          const p = pts[k];
          const breathe = Math.sin(t * 1.15 + i * 0.1 + k * 0.08) * 0.008;

          const x1 = p.x * wideStretch * cosY + (p.z + breathe) * sinY;
          const z1 = -p.x * wideStretch * sinY + (p.z + breathe) * cosY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = p.y * sinX + z1 * cosX;

          depthSum += z2;

          const persp = 8.5 / (8.5 - z2 * 1.15);
          const sx = cx + x1 * scale * persp;
          const sy = cy + y2 * scale * persp;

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
        const depthFade = Math.max(0.45, Math.min(1.25, 0.85 + avgZ * 0.8));

        // Softly blended into #0D0D0C (matching FooterWireframeWordmark atmospheric weave)
        if (path.isAccent) {
          ctx.strokeStyle = `rgba(255, 42, 42, ${Math.min(0.38, path.opacity * depthFade)})`;
        } else {
          ctx.strokeStyle = `rgba(242, 240, 236, ${Math.min(0.28, path.opacity * 0.85 * depthFade)})`;
        }
        ctx.lineWidth = path.width;
        ctx.stroke();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced) {
        drawFrame(0);
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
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
      canvas.addEventListener("pointermove", handleMove, { passive: true });
      canvas.addEventListener("pointerleave", handleLeave);
      stopLoop = startObservedCanvasLoop(canvas, (dtFactor) => {
        time += 0.012 * dtFactor;
        drawFrame(time);
      });
    }

    return () => {
      stopLoop();
      ro.disconnect();
      canvas.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerleave", handleLeave);
    };
  }, [value]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        maskImage:
          "radial-gradient(ellipse 86% 84% at 50% 50%, rgba(0,0,0,0.96) 52%, rgba(0,0,0,0.28) 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 86% 84% at 50% 50%, rgba(0,0,0,0.96) 52%, rgba(0,0,0,0.28) 100%)",
      }}
      className={`block select-none ${className}`}
    />
  );
}
