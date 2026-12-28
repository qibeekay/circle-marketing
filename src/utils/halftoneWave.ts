/**
 * Procedural optical halftone dot-wave canvas renderer.
 * Shared by the full-screen menu overlay and route page transitions so both
 * share the exact same print-screen dot choreography.
 *
 * Optimized: batches all arcs of the same fill color into a single compound
 * canvas path + fill() call per pass (3 fill calls total instead of ~2,500).
 */
export interface HalftoneWaveOptions {
  bgColor?: string;
  accentColor?: string;
  rimColor?: string;
  /** When true, clears dots from top-to-bottom to reveal the page underneath */
  revealOut?: boolean;
}

const TWO_PI = Math.PI * 2;

export function drawHalftoneWave(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  p: number,
  options: HalftoneWaveOptions = {}
) {
  const {
    bgColor = '#0D0D0D',
    accentColor = '#FF0000',
    rimColor = '#F5F4F2',
    revealOut = false,
  } = options;

  ctx.clearRect(0, 0, w, h);

  const clamped = Math.max(0, Math.min(1, p));
  if (!revealOut && clamped <= 0.001) return;
  if (revealOut && clamped >= 0.999) return;

  const spacing = w < 640 ? 22 : 28;
  const cols = Math.ceil(w / spacing) + 1;
  const rows = Math.ceil(h / spacing) + 1;
  const waveY = revealOut
    ? -180 + clamped * (h + 440)
    : -120 + clamped * (h + 360);

  // Precompute per-column wave offsets once per frame instead of per cell
  const colWaveMain = new Float32Array(cols);
  const colWaveRim = new Float32Array(cols);
  const phase = clamped * 4.5;
  for (let c = 0; c < cols; c++) {
    const s = Math.sin(c * 0.35 + phase);
    const cs = Math.cos(c * 0.16);
    colWaveMain[c] = s * 44 + cs * 28;
    colWaveRim[c] = s * 48 + cs * 32;
  }

  ctx.fillStyle = bgColor;

  if (!revealOut) {
    // Solid fill once nearly covered for a seamless page swap
    if (clamped > 0.88) {
      ctx.globalAlpha = (clamped - 0.88) / 0.12;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    const maxR = spacing * 0.74;
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const y = r * spacing;
      for (let c = 0; c < cols; c++) {
        const dist = waveY + colWaveMain[c] - y;
        if (dist > 0) {
          const norm = dist >= 200 ? 1 : dist * 0.005;
          const radius = norm * maxR;
          if (radius > 0.6) {
            const x = c * spacing;
            ctx.moveTo(x + radius, y);
            ctx.arc(x, y, radius, 0, TWO_PI);
          }
        }
      }
    }
    ctx.fill();
  } else {
    // Solid cover for the first moment of revealOut so the page swap never flashes
    if (clamped < 0.08) {
      ctx.fillRect(0, 0, w, h);
      return;
    }

    const maxR = spacing * 0.76;
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const y = r * spacing;
      for (let c = 0; c < cols; c++) {
        const dist = y - (waveY + colWaveMain[c]);
        if (dist > 0) {
          const norm = dist >= 200 ? 1 : dist * 0.005;
          const radius = norm * maxR;
          if (radius > 0.6) {
            const x = c * spacing;
            ctx.moveTo(x + radius, y);
            ctx.arc(x, y, radius, 0, TWO_PI);
          }
        }
      }
    }
    ctx.fill();
  }

  // Luminous leading halftone edge dots batched into two single compound paths (rim + accent)
  if (clamped > 0.04 && clamped < 0.96) {
    const rimScale = spacing * 0.22;
    const inv95 = 1 / 95;

    ctx.fillStyle = rimColor;
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const y = r * spacing;
      for (let c = 0; c < cols; c++) {
        if ((c + r) % 7 === 0) continue;
        const band = Math.abs(y - (waveY + colWaveRim[c]));
        if (band < 95) {
          const rad = (1 - band * inv95) * rimScale;
          if (rad > 0.8) {
            const x = c * spacing;
            ctx.moveTo(x + rad, y);
            ctx.arc(x, y, rad, 0, TWO_PI);
          }
        }
      }
    }
    ctx.fill();

    ctx.fillStyle = accentColor;
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const y = r * spacing;
      for (let c = 0; c < cols; c++) {
        if ((c + r) % 7 !== 0) continue;
        const band = Math.abs(y - (waveY + colWaveRim[c]));
        if (band < 95) {
          const rad = (1 - band * inv95) * rimScale;
          if (rad > 0.8) {
            const x = c * spacing;
            ctx.moveTo(x + rad, y);
            ctx.arc(x, y, rad, 0, TWO_PI);
          }
        }
      }
    }
    ctx.fill();
  }
}
