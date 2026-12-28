import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CANVAS_SIZE = 96;
const HALF = CANVAS_SIZE / 2;

/**
 * Editorial continuous-line 3D woven mesh cursor:
 * - Adaptive difference-blended wireframe mesh orb (always legible on light plaster,
 *   dark obsidian, red bands, and imagery alike) paired with a crisp precision center dot.
 * - A fine signature red continuous helical thread weaves through the 3D lattice.
 * - Smoothly morphs geometry across default (woven sphere), link/button (expanded torus ring),
 *   and [data-cursor] media plates (compact orbital knot + offset frosted label chip).
 * - Automatically disabled on touch devices, text inputs, and prefers-reduced-motion.
 */
export function CustomCursor() {
  const coreRef = useRef<HTMLDivElement | null>(null);
  const meshWrapRef = useRef<HTMLDivElement | null>(null);
  const accentWrapRef = useRef<HTMLDivElement | null>(null);
  const tagRef = useRef<HTMLDivElement | null>(null);
  const baseCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const accentCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [label, setLabel] = useState<string>("");
  const [mode, setMode] = useState<"default" | "link" | "media" | "hidden">(
    "default",
  );
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const modeRef = useRef<"default" | "link" | "media" | "hidden">("default");
  const labelRef = useRef("");
  const pressedRef = useRef(false);
  modeRef.current = mode;
  labelRef.current = label;
  pressedRef.current = pressed;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      const active = finePointer.matches && !reduced.matches;
      setEnabled(active);
      document.body.classList.toggle("has-custom-cursor", active);
    };

    sync();
    finePointer.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      document.body.classList.remove("has-custom-cursor");
      finePointer.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  // Pointer tracking + interactive target detection
  useEffect(() => {
    if (
      !enabled ||
      !coreRef.current ||
      !meshWrapRef.current ||
      !accentWrapRef.current ||
      !tagRef.current
    ) {
      return;
    }

    const core = coreRef.current;
    const meshWrap = meshWrapRef.current;
    const accentWrap = accentWrapRef.current;
    const tag = tagRef.current;

    const xCore = gsap.quickTo(core, "x", {
      duration: 0.05,
      ease: "power2.out",
    });
    const yCore = gsap.quickTo(core, "y", {
      duration: 0.05,
      ease: "power2.out",
    });
    const xMesh = gsap.quickTo(meshWrap, "x", {
      duration: 0.2,
      ease: "power3.out",
    });
    const yMesh = gsap.quickTo(meshWrap, "y", {
      duration: 0.2,
      ease: "power3.out",
    });
    const xAcc = gsap.quickTo(accentWrap, "x", {
      duration: 0.2,
      ease: "power3.out",
    });
    const yAcc = gsap.quickTo(accentWrap, "y", {
      duration: 0.2,
      ease: "power3.out",
    });
    const xTag = gsap.quickTo(tag, "x", { duration: 0.2, ease: "power3.out" });
    const yTag = gsap.quickTo(tag, "y", { duration: 0.2, ease: "power3.out" });

    let lastTarget: EventTarget | null = null;

    const updateModeAndLabel = (
      nextMode: "default" | "link" | "media" | "hidden",
      nextLabel: string,
    ) => {
      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
      if (labelRef.current !== nextLabel) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onMove = (e: MouseEvent) => {
      xCore(e.clientX);
      yCore(e.clientY);
      xMesh(e.clientX);
      yMesh(e.clientY);
      xAcc(e.clientX);
      yAcc(e.clientY);
      xTag(e.clientX + 26);
      yTag(e.clientY + 22);

      if (e.target === lastTarget) return;
      lastTarget = e.target;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const inputEl = target.closest(
        'input, textarea, select, [contenteditable="true"]',
      );
      if (inputEl) {
        updateModeAndLabel("hidden", "");
        return;
      }

      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        updateModeAndLabel("media", cursorEl.getAttribute("data-cursor") || "");
        return;
      }

      const linkEl = target.closest('a, button, [role="button"]');
      if (linkEl) {
        updateModeAndLabel("link", "");
        return;
      }

      updateModeAndLabel("default", "");
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setMode("hidden");
    const onEnter = () => setMode("default");

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  // Continuous 3D woven mesh animation loop (2 synced tiny canvases: difference white lattice + true red accent filament)
  useEffect(() => {
    if (!enabled) return;
    const baseCanvas = baseCanvasRef.current;
    const accentCanvas = accentCanvasRef.current;
    if (!baseCanvas || !accentCanvas) return;

    const baseCtx = baseCanvas.getContext("2d");
    const accCtx = accentCanvas.getContext("2d");
    if (!baseCtx || !accCtx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    baseCanvas.width = CANVAS_SIZE * dpr;
    baseCanvas.height = CANVAS_SIZE * dpr;
    accentCanvas.width = CANVAS_SIZE * dpr;
    accentCanvas.height = CANVAS_SIZE * dpr;
    baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    accCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    let running = !document.hidden;
    let lastNow = 0;
    let t = 0;
    let morphLink = 0;
    let morphMedia = 0;
    let pressScale = 1;
    let spinBoost = 0;

    // Project a 3D woven torus-knot / sphere hybrid point
    const projectPoint = (
      u: number,
      strandIdx: number,
      isAccent: boolean,
      time: number,
      mLink: number,
      mMedia: number,
      scaleMul: number,
    ) => {
      const mBase = Math.max(0, 1 - mLink - mMedia);
      const phase = (strandIdx / 4) * Math.PI * 2;
      const theta = u * Math.PI * 2;

      // Shape 1: Compact airy woven 3D sphere/lattice (default)
      const latTilt = 0.52 + strandIdx * 0.68;
      const rSphere = 15.5;
      const sX = Math.cos(theta) * rSphere;
      const sY = Math.sin(theta) * Math.cos(latTilt) * rSphere;
      const sZ = Math.sin(theta) * Math.sin(latTilt) * rSphere;

      // Shape 2: Expanded braided torus halo (links/buttons)
      const R = 22.5;
      const rTube = isAccent ? 3.8 : 3.2;
      const twist = isAccent ? 5 : 3;
      const tX =
        (R + Math.cos(theta * twist + phase) * rTube) * Math.cos(theta);
      const tY =
        (R + Math.cos(theta * twist + phase) * rTube) * Math.sin(theta);
      const tZ = Math.sin(theta * twist + phase) * rTube * 1.4;

      // Shape 3: Taut sculptural orbital trefoil knot (media plates)
      const kR = 12.5;
      const kX =
        (Math.sin(theta + phase * 0.35) +
          2 * Math.sin(2 * (theta + phase * 0.35))) *
        (kR * 0.56);
      const kY =
        (Math.cos(theta + phase * 0.35) -
          2 * Math.cos(2 * (theta + phase * 0.35))) *
        (kR * 0.56);
      const kZ = -Math.sin(3 * (theta + phase * 0.35)) * 7.2;

      const x0 = (sX * mBase + tX * mLink + kX * mMedia) * scaleMul;
      const y0 = (sY * mBase + tY * mLink + kY * mMedia) * scaleMul;
      const z0 = (sZ * mBase + tZ * mLink + kZ * mMedia) * scaleMul;

      // Smooth dual-axis rotation
      const ry = time * 0.72 + spinBoost;
      const rx = time * 0.46 + mLink * 0.35;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const x1 = x0 * cosY + z0 * sinY;
      const z1 = -x0 * sinY + z0 * cosY;
      const y2 = y0 * cosX - z1 * sinX;
      const z2 = y0 * sinX + z1 * cosX;

      const persp = 92 / (92 - z2);
      return {
        x: HALF + x1 * persp,
        y: HALF + y2 * persp,
      };
    };

    const drawStrand = (
      ctx: CanvasRenderingContext2D,
      strandIdx: number,
      isAccent: boolean,
      steps: number,
      time: number,
      mLink: number,
      mMedia: number,
      scaleMul: number,
    ) => {
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const pt = projectPoint(
          i / steps,
          strandIdx,
          isAccent,
          time,
          mLink,
          mMedia,
          scaleMul,
        );
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.stroke();
    };

    const render = (now: number) => {
      if (!running) return;
      const dtFactor =
        lastNow > 0 ? Math.min(48, Math.max(4, now - lastNow)) / 16.6667 : 1;
      lastNow = now;

      const m = modeRef.current;
      const isPressed = pressedRef.current;

      const targetLink = m === "link" ? 1 : 0;
      const targetMedia = m === "media" ? 1 : 0;
      const targetScale = isPressed ? 0.76 : 1;

      const morphLerp = 1 - Math.pow(1 - 0.14, dtFactor);
      const pressLerp = 1 - Math.pow(1 - 0.22, dtFactor);
      morphLink += (targetLink - morphLink) * morphLerp;
      morphMedia += (targetMedia - morphMedia) * morphLerp;
      pressScale += (targetScale - pressScale) * pressLerp;
      if (isPressed) spinBoost += 0.04 * dtFactor;
      spinBoost *= Math.pow(0.94, dtFactor);
      t += (0.016 + (m === "link" ? 0.008 : 0)) * dtFactor;

      baseCtx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      accCtx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      baseCtx.lineCap = "round";
      baseCtx.lineJoin = "round";
      accCtx.lineCap = "round";
      accCtx.lineJoin = "round";

      // 4 adaptive white continuous woven strands (blend-mode: difference keeps contrast on all themes)
      const baseAlpha = 0.56 + morphLink * 0.24 + morphMedia * 0.18;
      for (let s = 0; s < 4; s++) {
        baseCtx.strokeStyle = `rgba(255, 255, 255, ${s % 2 === 0 ? baseAlpha : baseAlpha * 0.58})`;
        baseCtx.lineWidth = s % 2 === 0 ? 0.9 : 0.62;
        drawStrand(baseCtx, s, false, 44, t, morphLink, morphMedia, pressScale);
      }

      // 1 delicate signature crimson helical thread weaving across the 3D mesh
      accCtx.strokeStyle = `rgba(255, 0, 0, ${0.42 + morphLink * 0.48 + morphMedia * 0.36})`;
      accCtx.lineWidth = 0.95 + morphLink * 0.25;
      drawStrand(
        accCtx,
        1.5,
        true,
        48,
        t * 1.15,
        morphLink,
        morphMedia,
        pressScale * 1.04,
      );

      rafId = window.requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        lastNow = 0;
        rafId = window.requestAnimationFrame(render);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    if (running) {
      rafId = window.requestAnimationFrame(render);
    }
    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isMedia = mode === "media";
  const isLink = mode === "link";
  const isHidden = mode === "hidden";

  return (
    <div aria-hidden="true" className="fixed inset-0 z-260 pointer-events-none">
      {/* 1. Continuous 3D Woven Mesh Lattice (difference-blended so always crisp over light & dark bands) */}
      <div
        ref={meshWrapRef}
        className="fixed top-0 left-0 will-change-transform mix-blend-difference"
        style={{
          opacity: isHidden ? 0 : 1,
          transition: "opacity 0.2s ease",
        }}
      >
        <canvas
          ref={baseCanvasRef}
          style={{
            width: CANVAS_SIZE,
            height: CANVAS_SIZE,
            transform: "translate(-50%, -50%)",
          }}
          className="block"
        />
      </div>

      {/* 2. Signature Crimson Continuous Filament Layer (non-blended so #FF0000 stays true red) */}
      <div
        ref={accentWrapRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{
          opacity: isHidden ? 0 : 1,
          transition: "opacity 0.2s ease",
        }}
      >
        <canvas
          ref={accentCanvasRef}
          style={{
            width: CANVAS_SIZE,
            height: CANVAS_SIZE,
            transform: "translate(-50%, -50%)",
          }}
          className="block"
        />
      </div>

      {/* 3. Crisp Adaptive Precision Hotspot Dot */}
      <div
        ref={coreRef}
        className="fixed top-0 left-0 will-change-transform mix-blend-difference"
        style={{
          opacity: isHidden ? 0 : 1,
          transition: "opacity 0.16s ease",
        }}
      >
        <div
          style={{
            width: isLink ? 4 : isMedia ? 5 : 5,
            height: isLink ? 4 : isMedia ? 5 : 5,
            transform: `translate(-50%, -50%) scale(${pressed ? 0.65 : 1})`,
            backgroundColor: "#FFFFFF",
            transition:
              "width 0.18s ease, height 0.18s ease, transform 0.12s ease",
          }}
          className="rounded-full"
        />
      </div>

      {/* 4. Compact Offset Action Chip (keeps hovered media unobstructed) */}
      <div
        ref={tagRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{
          opacity: isMedia && label && !isHidden ? 1 : 0,
          transition: "opacity 0.18s ease",
        }}
      >
        <div
          style={{
            transform: `scale(${isMedia ? (pressed ? 0.94 : 1) : 0.86})`,
            transformOrigin: "top left",
            transition: "transform 0.18s cubic-bezier(0.16,1,0.3,1)",
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B0B0A]/90 dark:bg-[#F2F0EC]/95 text-[#F2F0EC] dark:text-[#0B0B0A] border border-white/15 dark:border-black/15 shadow-lg backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000]" />
          <span className="font-mono-data text-[10px] uppercase tracking-[0.12em] whitespace-nowrap">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
