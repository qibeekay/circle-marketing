import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    index: "01",
    title: "Discover",
    copy: "Every strong campaign starts with listening. We learn your business, your audience, where you stand right now, and what needs to change first.",
  },
  {
    index: "02",
    title: "Define",
    copy: "Next we make clear choices. We lock down your message, pick the channels that matter most, and write a simple plan everyone on your team understands.",
  },
  {
    index: "03",
    title: "Create",
    copy: "Ideas turn into real work. From visual identity and social formats to video shoots, podcasts, and voice-overs, everything is crafted around one table.",
  },
  {
    index: "04",
    title: "Launch",
    copy: "We roll the work out cleanly across feeds, paid ads, and live rooms—watching how people respond in real time and tuning what works best.",
  },
  {
    index: "05",
    title: "Grow",
    copy: "Launch day is only the start. We share honest, plain-English reports, keep the strongest formats running, and build momentum month after month.",
  },
];

/**
 * Dark editorial vertical process timeline inspired by scroll-lit progressive
 * illumination: each step title sweeps smoothly from dim ink to crisp chalk
 * while the center crimson spine draws down between 01 — 05 in sync with scroll.
 */
export function ServicesProcessTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railFillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const titleCharRefs = useRef<(HTMLSpanElement | null)[][]>([]);
  const copyRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      // Show everything immediately crisp at full opacity under reduced motion
      railFillRefs.current.forEach((el) => {
        if (el) el.style.transform = "scaleY(1)";
      });
      numRefs.current.forEach((el) => {
        if (el) el.style.color = "#FF4D4D";
      });
      titleCharRefs.current.forEach((row) =>
        row?.forEach((ch) => {
          if (ch) ch.style.opacity = "1";
        }),
      );
      copyRefs.current.forEach((el) => {
        if (el) {
          el.style.opacity = "1";
          el.style.filter = "none";
        }
      });
      return;
    }

    const ctx = gsap.context(() => {
      const stepsContainer = section.querySelector(
        ".srv-process-list",
      ) as HTMLElement;
      if (!stepsContainer) return;

      const total = PROCESS_STEPS.length;

      const updateProgress = (progress: number) => {
        // Continuous cursor moving smoothly from 0 -> total (with slight lead so 01 starts bright)
        const cursor = progress * (total + 0.15);

        for (let i = 0; i < total; i++) {
          const stepStart = i * 0.92;
          const local = Math.max(0, Math.min(1, (cursor - stepStart) / 0.85));

          // Highlight numeral sharply as the spine reaches it
          const numEl = numRefs.current[i];
          if (numEl) {
            numEl.style.color =
              local > 0.15 ? "#FF4D4D" : "rgba(242,240,236,0.38)";
          }

          // Progressive left-to-right letter illumination matching reference screenshot ("Dev|elop")
          const chars = titleCharRefs.current[i] || [];
          const litCount = local * (chars.length + 1.4);
          chars.forEach((ch, ci) => {
            if (!ch) return;
            const charAlpha = Math.max(
              0.24,
              Math.min(1, 0.24 + (litCount - ci) * 0.6),
            );
            ch.style.opacity = charAlpha.toFixed(3);
          });

          // Right-side description clears smoothly via GPU-composited opacity + subtle translate3d
          const copyEl = copyRefs.current[i];
          if (copyEl) {
            const copyAlpha = 0.2 + local * 0.8;
            const shiftY = (1 - local) * 8;
            copyEl.style.opacity = copyAlpha.toFixed(3);
            copyEl.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0)`;
          }

          // Vertical connecting rail drawn between current numeral and next numeral
          const railEl = railFillRefs.current[i];
          if (railEl) {
            const railStart = stepStart + 0.35;
            const railFill = Math.max(
              0,
              Math.min(1, (cursor - railStart) / 0.72),
            );
            railEl.style.transform = `scaleY(${railFill})`;
          }
        }
      };

      // Initialize state cleanly before scroll enters
      updateProgress(0.18);

      ScrollTrigger.create({
        trigger: stepsContainer,
        start: "top 76%",
        end: "bottom 42%",
        scrub: 0.45,
        onUpdate: (self) => updateProgress(self.progress),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="How a project usually runs"
      className="relative bg-[#0E0E0D] text-[#F2F0EC] py-24 md:py-36 px-6 md:px-12 border-b border-white/10"
    >
      <div className="max-w-360 mx-auto space-y-16 md:space-y-24">
        {/* Clean Editorial Header */}
        <div className="space-y-5 max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#FF4D4D]">
            <span
              className="inline-block w-1.5 h-1.5 bg-[#FF0000]"
              aria-hidden="true"
            />
            <span>Our process</span>
          </p>
          <h2 className="font-display font-medium tracking-[-0.04em] leading-[1.02] text-[clamp(2.4rem,5.4vw,4.6rem)] text-white text-balance">
            How a project usually runs<span className="text-[#FF0000]">.</span>
          </h2>
        </div>

        {/* 3-Column Scroll-Lit Process Timeline */}
        <div className="srv-process-list">
          {PROCESS_STEPS.map((step, idx) => {
            const isLast = idx === PROCESS_STEPS.length - 1;
            const chars = step.title.split("");

            return (
              <div
                key={step.index}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                {/* Left Column: Step Title with per-letter progressive illumination */}
                <div className="md:col-span-4 pb-2 md:pb-20">
                  <h3
                    aria-label={step.title}
                    className="font-display font-medium tracking-[-0.03em] leading-[1.05] text-3xl sm:text-4xl lg:text-[2.65rem] text-white"
                  >
                    {chars.map((char, ci) => (
                      <span
                        key={`${step.index}-${ci}`}
                        ref={(el) => {
                          if (!titleCharRefs.current[idx]) {
                            titleCharRefs.current[idx] = [];
                          }
                          titleCharRefs.current[idx][ci] = el;
                        }}
                        className="inline-block will-change-[opacity]"
                        style={{ opacity: idx === 0 ? 1 : 0.24 }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))}
                  </h3>
                </div>

                {/* Center Column: Step Numeral + Connecting Crimson Vertical Spine */}
                <div className="md:col-span-2 flex md:flex-col items-center gap-3 md:gap-0 self-stretch">
                  <span
                    ref={(el) => {
                      numRefs.current[idx] = el;
                    }}
                    className="font-mono-data text-xs font-medium tracking-[0.08em] py-1.5 transition-colors duration-200 shrink-0"
                    style={{
                      color: idx === 0 ? "#FF4D4D" : "rgba(242,240,236,0.38)",
                    }}
                  >
                    {step.index}
                  </span>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden md:block relative w-[1.5px] flex-1 min-h-27 my-3 bg-white/12 overflow-hidden"
                    >
                      <div
                        ref={(el) => {
                          railFillRefs.current[idx] = el;
                        }}
                        className="absolute inset-0 bg-[#FF0000] origin-top"
                        style={{ transform: "scaleY(0)" }}
                      />
                    </div>
                  )}
                </div>

                {/* Right Column: Clear Plain-English Step Explanation */}
                <div className="md:col-span-6 pb-12 md:pb-20 pt-0 md:pt-1 border-b border-white/8 md:border-b-0 mb-8 md:mb-0">
                  <p
                    ref={(el) => {
                      copyRefs.current[idx] = el;
                    }}
                    className="text-base sm:text-lg text-white/90 leading-[1.58] max-w-[52ch] will-change-[opacity,transform]"
                    style={{ opacity: idx === 0 ? 1 : 0.22 }}
                  >
                    {step.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
