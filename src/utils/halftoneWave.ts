/**
 * Procedural optical halftone dot-wave canvas renderer.
 * Shared by the full-screen menu overlay and route page transitions so both
 * share the exact same print-screen dot choreography.
 */
export interface HalftoneWaveOptions {
  bgColor?: string;
  accentColor?: string;
  rimColor?: string;
  /** When true, clears dots from top-to-bottom to reveal the page underneath */
  revealOut?: boolean;
}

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

  ctx.fillStyle = bgColor;

  if (!revealOut) {
    // Solid fill once nearly covered for a seamless page swap
    if (clamped > 0.88) {
      ctx.globalAlpha = (clamped - 0.88) / 0.12;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacing;
        const y = r * spacing;
        const waveOffset =
          Math.sin(c * 0.35 + clamped * 4.5) * 44 + Math.cos(c * 0.16) * 28;
        const dist = waveY + waveOffset - y;
        if (dist > 0) {
          const norm = Math.min(1, dist / 200);
          const radius = norm * (spacing * 0.74);
          if (radius > 0.6) {
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  } else {
    // Solid cover for the first moment of revealOut so the page swap never flashes
    if (clamped < 0.08) {
      ctx.fillRect(0, 0, w, h);
      return;
    }
    // Clearing downward: draw solid/large dots below waveY, shrinking to nothing above
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacing;
        const y = r * spacing;
        const waveOffset =
          Math.sin(c * 0.35 + clamped * 4.5) * 44 + Math.cos(c * 0.16) * 28;
        const dist = y - (waveY + waveOffset);
        if (dist > 0) {
          const norm = Math.min(1, dist / 200);
          const radius = norm * (spacing * 0.76);
          if (radius > 0.6) {
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }

  // Luminous leading halftone edge dots (white + subtle red pulse)
  if (clamped > 0.04 && clamped < 0.96) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacing;
        const y = r * spacing;
        const waveOffset =
          Math.sin(c * 0.35 + clamped * 4.5) * 48 + Math.cos(c * 0.16) * 32;
        const band = Math.abs(y - (waveY + waveOffset));
        if (band < 95) {
          const rad = (1 - band / 95) * (spacing * 0.22);
          if (rad > 0.8) {
            ctx.fillStyle = (c + r) % 7 === 0 ? accentColor : rimColor;
            ctx.beginPath();
            ctx.arc(x, y, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }
}
