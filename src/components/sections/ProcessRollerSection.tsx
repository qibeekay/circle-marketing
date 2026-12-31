import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SlabStep {
  index: string;
  stepTag: string;
  title: string;
  summary: string;
  /** Normalized 1100 x 350 full-width open-canvas geometry */
  x1: number;
  x2: number;
  y: number;
  thickness: number;
}

const SLABS: SlabStep[] = [
  {
    index: "01",
    stepTag: "Step 01",
    title: "Discover",
    summary:
      "We start by listening. We want to understand your business, goals, audience, previous efforts and what success looks like to you.",
    x1: 0,
    x2: 274,
    y: 62,
    thickness: 38,
  },
  {
    index: "02",
    stepTag: "Step 02",
    title: "Audit",
    summary:
      "We review your existing marketing activities, digital presence, content and available performance data to identify what’s working and what needs attention.",
    x1: 198,
    x2: 528,
    y: 120,
    thickness: 38,
  },
  {
    index: "03",
    stepTag: "Step 03",
    title: "Plan",
    summary:
      "We develop a clear marketing direction covering your messaging, visual approach, content, channels, campaigns and execution priorities.",
    x1: 400,
    x2: 912,
    y: 178,
    thickness: 38,
  },
  {
    index: "04",
    stepTag: "Step 04",
    title: "Create & Launch",
    summary:
      "We bring the plan to life. From social content and advertising to video production, podcasts and event promotion, we execute, monitor performance and make improvements along the way.",
    x1: 752,
    x2: 1100,
    y: 236,
    thickness: 38,
  },
];

const GRID_COLUMNS = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
];
const WORLD_W = 1100;
const WORLD_H = 304;
const BALL_R = 14.5;
const MAX_RIPPLE_POOL = 4;

interface SimFrame {
  x: number;
  y: number;
  angle: number;
  scaleX: number;
  scaleY: number;
  activeSlab: number;
  slabPress: [number, number, number, number];
  shadowX: number;
  shadowY: number;
  shadowScale: number;
  shadowAlpha: number;
  impacts: { x: number; y: number; age: number; strength: number }[];
}

/**
 * Deterministic rigid-body physics solver with gravity, hard-surface slab
 * collision detection, multi-bounce restitution, squash-and-stretch impact
 * deformation, slab recoil press, and true rolling rotation (omega = vx / r).
 */
function simulateFlowPhysics(): SimFrame[] {
  const frames: SimFrame[] = [];
  const dt = 1 / 60;
  const gravity = 1580;
  const baseSpeed = 195;
  const restitution = 0.43;
  const totalFrames = 430;

  let x = 28;
  let y = SLABS[0].y - BALL_R - 64; // drop entry onto Slab 01
  let vx = 100;
  let vy = 0;
  let angle = 0;
  let scaleX = 1;
  let scaleY = 1;
  let activeSlab = 0;
  let grounded = false;
  const slabPress: [number, number, number, number] = [0, 0, 0, 0];
  let liveImpacts: { x: number; y: number; age: number; strength: number }[] =
    [];

  for (let f = 0; f < totalFrames; f++) {
    const endStop = SLABS[3].x2 - BALL_R - 18;
    const targetVx =
      x > endStop - 85 ? Math.max(0, (endStop - x) * 2.4) : baseSpeed;
    vx += (targetVx - vx) * (grounded ? 0.085 : 0.025);

    const prevY = y;
    vy += gravity * dt;
    x += vx * dt;
    y += vy * dt;

    if (x > endStop) {
      x = endStop;
      vx = -vx * 0.18;
    }

    // Hard-surface slab collision detection across all 4 black slabs
    grounded = false;
    for (let i = 0; i < SLABS.length; i++) {
      const s = SLABS[i];
      const withinX = x >= s.x1 - BALL_R * 0.18 && x <= s.x2 + BALL_R * 0.18;
      const surfaceY = s.y - BALL_R;
      const crossedTop = prevY <= surfaceY + 14 && y >= surfaceY && vy >= 0;

      if (withinX && crossedTop) {
        y = surfaceY;
        const impactVy = vy;
        activeSlab = i;

        if (impactVy > 90) {
          vy = -impactVy * restitution;
          const strength = Math.min(1, impactVy / 580);
          scaleX = 1 + 0.25 * strength;
          scaleY = 1 - 0.23 * strength;
          slabPress[i] = Math.max(slabPress[i], 5.5 * strength);
          liveImpacts.push({ x, y: s.y, age: 0, strength });
        } else {
          vy = 0;
          grounded = true;
        }
      }
    }

    // True rolling rotation synchronized with horizontal velocity
    angle += grounded ? (vx * dt) / BALL_R : (vx * dt) / (BALL_R * 1.15);

    // Recover squash/stretch & slab recoil smoothly
    scaleX += (1 - scaleX) * 0.22;
    scaleY += (1 - scaleY) * 0.22;
    for (let i = 0; i < 4; i++) {
      slabPress[i] *= 0.82;
    }

    liveImpacts = liveImpacts
      .map((im) => ({ ...im, age: im.age + dt }))
      .filter((im) => im.age < 0.52);

    // Contact shadow projected onto slab surface directly below ball
    let shadowSlab = SLABS[activeSlab];
    for (let i = 0; i < SLABS.length; i++) {
      const s = SLABS[i];
      if (x >= s.x1 - 8 && x <= s.x2 + 8 && s.y >= y + BALL_R - 4) {
        shadowSlab = s;
        break;
      }
    }
    const heightAbove = Math.max(0, shadowSlab.y - (y + BALL_R));
    const shadowScale = Math.max(0.45, 1 - heightAbove / 150);
    const shadowAlpha = Math.max(0.08, 0.34 * (1 - heightAbove / 135));

    frames.push({
      x,
      y,
      angle,
      scaleX,
      scaleY,
      activeSlab,
      slabPress: [slabPress[0], slabPress[1], slabPress[2], slabPress[3]],
      shadowX: x,
      shadowY: shadowSlab.y + slabPress[SLABS.indexOf(shadowSlab)] + 1,
      shadowScale,
      shadowAlpha,
      impacts: liveImpacts.map((im) => ({ ...im })),
    });
  }

  return frames;
}

export function ProcessRollerSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const ballRef = useRef<SVGGElement | null>(null);
  const shadowRef = useRef<SVGEllipseElement | null>(null);
  const slabRefs = useRef<(SVGGElement | null)[]>([]);
  const fillRefs = useRef<(SVGRectElement | null)[]>([]);
  const ripplePoolRefs = useRef<(SVGEllipseElement | null)[]>([]);

  const [activePhase, setActivePhase] = useState(0);
  const activePhaseRef = useRef(0);
  const lastFrameIdxRef = useRef(-1);
  const simFrames = useMemo(() => simulateFlowPhysics(), []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const applyFrame = (frameIdx: number) => {
      const clampedIdx = Math.max(0, Math.min(simFrames.length - 1, frameIdx));
      if (clampedIdx === lastFrameIdxRef.current) return;
      lastFrameIdxRef.current = clampedIdx;

      const frame = simFrames[clampedIdx];
      if (!frame) return;

      if (ballRef.current) {
        const deg = (frame.angle * 180) / Math.PI;
        ballRef.current.setAttribute(
          "transform",
          `translate(${frame.x.toFixed(2)} ${frame.y.toFixed(2)}) scale(${frame.scaleX.toFixed(
            3,
          )} ${frame.scaleY.toFixed(3)}) rotate(${deg.toFixed(1)})`,
        );
      }

      if (shadowRef.current) {
        shadowRef.current.setAttribute("cx", frame.shadowX.toFixed(1));
        shadowRef.current.setAttribute("cy", frame.shadowY.toFixed(1));
        shadowRef.current.setAttribute(
          "rx",
          (BALL_R * 1.15 * frame.shadowScale).toFixed(1),
        );
        shadowRef.current.setAttribute(
          "ry",
          (4 * frame.shadowScale).toFixed(1),
        );
        shadowRef.current.setAttribute("opacity", frame.shadowAlpha.toFixed(3));
      }

      SLABS.forEach((s, i) => {
        const sg = slabRefs.current[i];
        if (sg) {
          sg.setAttribute(
            "transform",
            `translate(0 ${frame.slabPress[i].toFixed(2)})`,
          );
        }
        const fr = fillRefs.current[i];
        if (fr) {
          const fillW = Math.max(0, Math.min(s.x2 - s.x1, frame.x - s.x1));
          fr.setAttribute(
            "width",
            i < frame.activeSlab ? String(s.x2 - s.x1) : fillW.toFixed(1),
          );
        }
      });

      // Update pre-allocated ripple pool in-place (zero DOM node creation/removal per scroll frame)
      for (let r = 0; r < MAX_RIPPLE_POOL; r++) {
        const el = ripplePoolRefs.current[r];
        if (!el) continue;
        const im = frame.impacts[r];
        if (!im) {
          el.setAttribute("opacity", "0");
          continue;
        }
        const norm = im.age / 0.52;
        el.setAttribute("cx", im.x.toFixed(1));
        el.setAttribute("cy", (im.y + 1).toFixed(1));
        el.setAttribute(
          "rx",
          (10 + norm * 48 * (0.6 + im.strength)).toFixed(1),
        );
        el.setAttribute(
          "ry",
          (2.2 + norm * 8 * (0.6 + im.strength)).toFixed(1),
        );
        el.setAttribute("stroke-width", (2.1 * (1 - norm)).toFixed(2));
        el.setAttribute("opacity", ((1 - norm) * 0.85).toFixed(3));
      }

      if (frame.activeSlab !== activePhaseRef.current) {
        activePhaseRef.current = frame.activeSlab;
        setActivePhase(frame.activeSlab);
      }
    };

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      applyFrame(Math.floor(simFrames.length * 0.92));
      return;
    }

    applyFrame(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=185%",
        pin: true,
        scrub: 0.45,
        anticipatePin: 1,
        fastScrollEnd: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.round(self.progress * (simFrames.length - 1));
          applyFrame(idx);
        },
        onRefresh: (self) => {
          lastFrameIdxRef.current = -1;
          const idx = Math.round(self.progress * (simFrames.length - 1));
          applyFrame(idx);
        },
      });
    }, section);

    return () => ctx.revert();
  }, [simFrames]);

  return (
    <section
      ref={sectionRef}
      aria-label="The Flow"
      className="relative h-auto lg:h-svh bg-canvas text-primary pt-20 md:pt-24 pb-12 lg:pb-8 px-6 md:px-12 border-b border-hairline flex flex-col justify-between lg:justify-center overflow-hidden"
    >
      <div className="max-w-[1560px] w-full mx-auto flex flex-col justify-between gap-6 lg:gap-7">
        {/* Clean Editorial Header (Compact so slabs + bottom descriptions fit together) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe mb-1.5">
              Our Process
            </p>
            <h2 className="font-display font-black tracking-tighter leading-[0.88] text-[clamp(2.2rem,4.5vw,4.2rem)] text-primary">
              Four steps to getting started<span className="text-[#FF0000]">.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-secondary leading-relaxed max-w-sm md:text-right">
            Scroll to follow our process—from discovery and audit through
            planning, creation and launch.
          </p>
        </div>

        {/* Full-Width Open-Canvas Stepped Black Slabs + Dotted Step Columns + Real Ball Physics */}
        <div className="relative w-full">
          {/* Subtle dotted vertical step columns 01–11 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-11"
          >
            {GRID_COLUMNS.map((col) => (
              <div
                key={col}
                className="relative border-l border-dashed border-hairline last:border-r h-full flex flex-col justify-end pb-0.5"
              >
                <span className="font-mono-data text-[10px] text-muted text-center">
                  {col}
                </span>
              </div>
            ))}
          </div>

          <svg
            viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Interactive flow timeline showing a red CircleHq ball dropping, bouncing, and rolling across four project steps: Listen, Plan, Create, and Launch."
            className="relative z-10 w-full h-auto max-h-[38vh] lg:max-h-[44vh] block overflow-visible"
          >
            {/* Four Overlapping Solid Black Editorial Slabs */}
            {SLABS.map((s, i) => {
              const isActive = activePhase === i;
              const w = s.x2 - s.x1;
              return (
                <g
                  key={s.index}
                  ref={(el) => {
                    slabRefs.current[i] = el;
                  }}
                  className="cursor-pointer"
                  onClick={() => setActivePhase(i)}
                >
                  {/* Solid stark slab (dark charcoal/black in light mode, rich obsidian-white border in dark mode) */}
                  <rect
                    x={s.x1}
                    y={s.y}
                    width={w}
                    height={s.thickness}
                    rx={2}
                    className="fill-[#111110] dark:fill-[#1f1f1d]"
                    stroke={isActive ? "#FF0000" : "transparent"}
                    strokeWidth={1.5}
                  />

                  {/* Trailing crimson progress line painted along top collision surface as ball rolls */}
                  <rect
                    ref={(el) => {
                      fillRefs.current[i] = el;
                    }}
                    x={s.x1}
                    y={s.y}
                    width={0}
                    height={4}
                    fill="#FF0000"
                  />

                  {/* Bold white step title aligned left inside each slab */}
                  <text
                    x={s.x1 + 18}
                    y={s.y + 24}
                    fontSize="14.5"
                    fontFamily="'Geist', system-ui, sans-serif"
                    fontWeight="700"
                    fill="#FFFFFF"
                    letterSpacing="-0.015em"
                  >
                    {s.title}
                  </text>

                  {/* Subtle step tag right inside slab */}
                  <text
                    x={s.x2 - 16}
                    y={s.y + 23}
                    fontSize="10.5"
                    textAnchor="end"
                    fontFamily="'Geist Mono', ui-monospace, monospace"
                    fill="#FFFFFF"
                    opacity="0.6"
                  >
                    {s.stepTag}
                  </text>
                </g>
              );
            })}

            {/* Dynamic ground contact shadow directly beneath ball */}
            <ellipse
              ref={shadowRef}
              cx={28}
              cy={SLABS[0].y + 1}
              rx={BALL_R}
              ry={4}
              fill="#000000"
              opacity={0.28}
            />

            {/* Hard-surface bounce impact ripples (pre-allocated pool) */}
            <g aria-hidden="true">
              {Array.from({ length: MAX_RIPPLE_POOL }).map((_, rIdx) => (
                <ellipse
                  key={rIdx}
                  ref={(el) => {
                    ripplePoolRefs.current[rIdx] = el;
                  }}
                  cx={0}
                  cy={0}
                  rx={0}
                  ry={0}
                  fill="none"
                  stroke="#FF0000"
                  opacity={0}
                />
              ))}
            </g>

            {/* Physically Rolling & Bouncing CircleHq Sphere */}
            <g ref={ballRef} aria-hidden="true">
              <circle r={BALL_R} fill="#FF0000" />
              <path
                d={`M ${-BALL_R * 0.45} ${-BALL_R * 0.55} A ${BALL_R * 0.7} ${BALL_R * 0.7} 0 0 1 ${BALL_R * 0.55} ${-BALL_R * 0.15}`}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Tumble-visible white 'c' arc + black dot */}
              <path
                d="M 4 -6 A 7 7 0 1 0 4 6"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="7.5" cy="0" r="2.6" fill="#111110" />
            </g>
          </svg>
        </div>

        {/* 4-Column Editorial Step Descriptions Below (Always Visible & Synced with Ball) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
          {SLABS.map((s, i) => {
            const isActive = activePhase === i;
            return (
              <button
                key={s.index}
                type="button"
                onClick={() => setActivePhase(i)}
                className={`text-left space-y-1.5 pt-3 border-t-2 transition-all duration-300 ${
                  isActive
                    ? "border-[#FF0000] opacity-100"
                    : "border-hairline opacity-70 hover:opacity-100"
                }`}
              >
                <span className="block font-mono-data text-[10px] text-brand-red-safe">
                  {s.stepTag}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] text-primary leading-tight">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-secondary leading-relaxed">
                  {s.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
