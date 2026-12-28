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

/**
 * Defines bold, wide letter skeletons in local glyph space: y in [-0.88, 0.88]
 * (negative Y = UP). Stretched generously horizontally so the woven wordmark
 * carries monumental display weight and width across the footer.
 */
function getLetterSkeletons(): {
  paths: [number, number][][];
  accent: boolean;
  xOffset: number;
}[] {
  const arc = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    a0: number,
    a1: number,
    steps: number,
  ): [number, number][] => {
    const out: [number, number][] = [];
    for (let i = 0; i <= steps; i++) {
      const a = a0 + (a1 - a0) * (i / steps);
      out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    return out;
  };

  // Wider horizontal proportions & generous tracking so thick 3D woven strokes stay crisp
  return [
    // C
    {
      xOffset: 0.0,
      accent: false,
      paths: [arc(0.72, 0, 0.56, 0.88, -0.52, -Math.PI * 2 + 0.52, 32)],
    },
    // I
    {
      xOffset: 1.56,
      accent: false,
      paths: [
        [
          [0.08, -0.88],
          [0.84, -0.88],
        ],
        [
          [0.46, -0.88],
          [0.46, 0.88],
        ],
        [
          [0.08, 0.88],
          [0.84, 0.88],
        ],
      ],
    },
    // R
    {
      xOffset: 2.74,
      accent: false,
      paths: [
        [
          [0.16, 0.88],
          [0.16, -0.88],
          [0.76, -0.88],
        ],
        arc(0.76, -0.44, 0.46, 0.44, -Math.PI / 2, Math.PI / 2, 18),
        [
          [0.76, 0],
          [0.16, 0],
        ],
        [
          [0.68, 0],
          [1.22, 0.88],
        ],
      ],
    },
    // C
    {
      xOffset: 4.3,
      accent: false,
      paths: [arc(0.72, 0, 0.56, 0.88, -0.52, -Math.PI * 2 + 0.52, 32)],
    },
    // L
    {
      xOffset: 5.88,
      accent: false,
      paths: [
        [
          [0.18, -0.88],
          [0.18, 0.88],
          [1.14, 0.88],
        ],
      ],
    },
    // E
    {
      xOffset: 7.3,
      accent: false,
      paths: [
        [
          [1.14, -0.88],
          [0.18, -0.88],
          [0.18, 0.88],
          [1.14, 0.88],
        ],
        [
          [0.18, 0],
          [0.98, 0],
        ],
      ],
    },
    // H (crimson blended accent)
    {
      xOffset: 8.8,
      accent: true,
      paths: [
        [
          [0.18, -0.88],
          [0.18, 0.88],
        ],
        [
          [1.16, -0.88],
          [1.16, 0.88],
        ],
        [
          [0.18, 0],
          [1.16, 0],
        ],
      ],
    },
    // Q (crimson blended accent)
    {
      xOffset: 10.42,
      accent: true,
      paths: [
        arc(0.72, 0, 0.58, 0.88, 0, Math.PI * 2, 34),
        [
          [0.82, 0.34],
          [1.34, 1.0],
        ],
      ],
    },
    // Signature Period Disk
    {
      xOffset: 12.14,
      accent: true,
      paths: [arc(0.24, 0.7, 0.2, 0.2, 0, Math.PI * 2, 18)],
    },
  ];
}

const TOTAL_WIDTH = 12.64;

/**
 * Converts every 2D letter skeleton into a bold, thick 3D woven wireframe lattice:
 * - 6 longitudinal extruded rails giving unmistakable heavy display font weight
 * - 3 counter-rotating continuous helical ribbons tightly woven around each stroke
 * - Dense elliptical cross-section mesh ribs reinforcing sculptural 3D volume
 */
function buildWordmarkMesh(): MeshPath[] {
  const glyphs = getLetterSkeletons();
  const xCenter = TOTAL_WIDTH / 2;
  const allPaths: MeshPath[] = [];

  // Significantly bolder stroke width & depth for heavy monumental letterforms
  const tubeRadius = 0.148;
  const zDepth = 0.26;

  glyphs.forEach((glyph, gIdx) => {
    const baseSeed = gIdx * 1000;

    glyph.paths.forEach((poly, pIdx) => {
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

      const sampleCount = Math.max(20, Math.round(totalLen * 28));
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
        const x = a[0] + (b[0] - a[0]) * f + glyph.xOffset - xCenter;
        const y = a[1] + (b[1] - a[1]) * f;
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const dl = Math.hypot(dx, dy) || 1;
        spine.push({ x, y, nx: -dy / dl, ny: dx / dl });
      }

      // 1. 6 longitudinal 3D extruded wireframe rails around each wide stroke
      for (let rail = 0; rail < 6; rail++) {
        const a = (rail / 6) * Math.PI * 2 + 0.25;
        const pts: Point3D[] = spine.map((sp, k) => {
          const j =
            (hash(baseSeed + pIdx * 111 + rail * 29 + k * 7) - 0.5) * 0.016;
          return {
            x: sp.x + sp.nx * (Math.cos(a) * tubeRadius + j),
            y: sp.y + sp.ny * (Math.cos(a) * tubeRadius + j),
            z: Math.sin(a) * zDepth + j,
          };
        });
        const isEdge = rail === 0 || rail === 3;
        allPaths.push({
          points: pts,
          opacity: isEdge ? 0.36 : 0.19,
          width: isEdge ? 1.15 : 0.68,
          isAccent: glyph.accent,
        });
      }

      // 2. 3 continuous helical woven threads criss-crossing tightly around the thick letter volume
      const turns = Math.max(3.5, totalLen * 6.8);
      for (let helix = 0; helix < 3; helix++) {
        const pts: Point3D[] = spine.map((sp, k) => {
          const t = k / sampleCount;
          const dir = helix % 2 === 0 ? 1 : -1;
          const phase = (helix / 3) * Math.PI * 2;
          const a = dir * t * turns * Math.PI * 2 + phase;
          const rWobble = 1 + Math.sin(t * 15 + gIdx + helix) * 0.12;
          return {
            x: sp.x + sp.nx * Math.cos(a) * tubeRadius * rWobble,
            y: sp.y + sp.ny * Math.cos(a) * tubeRadius * rWobble,
            z: Math.sin(a) * zDepth * rWobble,
          };
        });
        allPaths.push({
          points: pts,
          opacity: helix === 0 ? 0.28 : 0.17,
          width: 0.78,
          isAccent: glyph.accent,
        });
      }

      // 3. Elliptical cross-section mesh ribs reinforcing the heavy cylindrical weave
      const ringStep = Math.max(2, Math.floor(sampleCount / 11));
      for (let k = 0; k <= sampleCount; k += ringStep) {
        const sp = spine[k];
        const ringPts: Point3D[] = [];
        for (let r = 0; r <= 12; r++) {
          const a = (r / 12) * Math.PI * 2;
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
          isAccent: glyph.accent,
          closed: true,
        });
      }
    });
  });

  return allPaths;
}

const WORDMARK_MESH = buildWordmarkMesh();

/**
 * Full-width bold, wide 3D woven continuous-line mesh wordmark ("CIRCLEHQ.")
 * softly blended into the dark obsidian footer background.
 */
export function FooterWireframeWordmark() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;
    let time = 0;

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

    const drawFrame = (t: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.055;
      ptr.y += (ptr.ty - ptr.y) * 0.055;

      const cx = width * 0.5;
      const cy = height * 0.52;
      // Wide framing so the bold wordmark spans edge-to-edge across the footer plate
      const scaleX = width / (TOTAL_WIDTH + 0.55);
      const scaleY = height / 2.28;
      const scale = Math.min(scaleX, scaleY);
      // Slight subtle horizontal expansion when height-limited so letters feel wide & monumental
      const wideStretch = Math.min(
        1.16,
        Math.max(1, width / (TOTAL_WIDTH + 0.55) / scale),
      );

      const rotY = Math.sin(t * 0.24) * 0.045 + ptr.x * 0.13;
      const rotX = 0.09 + Math.cos(t * 0.21) * 0.03 + ptr.y * 0.11;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cursorPx = (ptr.x * 0.5 + 0.5) * width;
      const cursorPy = (ptr.y * 0.5 + 0.5) * height;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < WORDMARK_MESH.length; i++) {
        const path = WORDMARK_MESH[i];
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

          const persp = 10.5 / (10.5 - z2 * 1.25);
          let sx = cx + x1 * scale * persp;
          let sy = cy + y2 * scale * persp;

          if (ptr.active) {
            const dx = sx - cursorPx;
            const dy = sy - cursorPy;
            const distSq = dx * dx + dy * dy;
            const r = 125;
            if (distSq < r * r && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / r) * 12;
              sx += (dx / dist) * pull;
              sy += (dy / dist) * pull;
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
        const depthFade = Math.max(0.45, Math.min(1.25, 0.85 + avgZ * 0.85));

        // Kept softly blended into #0B0B0A while denser strands give unmistakable bold weight
        if (path.isAccent) {
          ctx.strokeStyle = `rgba(255, 42, 42, ${Math.min(0.42, path.opacity * 1.02 * depthFade)})`;
        } else {
          ctx.strokeStyle = `rgba(242, 240, 236, ${Math.min(0.3, path.opacity * 0.86 * depthFade)})`;
        }
        ctx.lineWidth = path.width;
        ctx.stroke();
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
  }, []);

  return (
    <div
      aria-label="CIRCLEHQ"
      className="relative w-full pt-8 sm:pt-12 select-none"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="CIRCLEHQ bold 3D woven continuous line mesh wordmark"
        className="w-full h-33.75 sm:h-48.75 md:h-65 lg:h-77.5 block"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.96) 62%, rgba(0,0,0,0.16) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.96) 62%, rgba(0,0,0,0.16) 100%)",
        }}
      />
    </div>
  );
}
