import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScatterWord {
  text: string;
  highlight?: "red" | "dot";
  /** Desktop scatter offset in vw / vh */
  dx: number;
  dy: number;
  /** Subtle scatter rotation in degrees */
  rot: number;
}

const STATEMENT_LINES: ScatterWord[][] = [
  [
    { text: "CircleHq", highlight: "red", dx: -24, dy: 34, rot: -6 },
    { text: "brings", dx: 14, dy: 42, rot: 4 },
    { text: "bold", dx: -32, dy: 18, rot: -5 },
    { text: "ideas", dx: 22, dy: 26, rot: 6 },
    { text: "and", dx: 30, dy: 46, rot: -4 },
  ],
  [
    { text: "real", dx: -16, dy: 52, rot: 5 },
    { text: "craft", dx: 6, dy: 30, rot: -7 },
    { text: "together", dx: 24, dy: 14, rot: 4 },
    { text: "—", dx: -20, dy: 40, rot: 12 },
    { text: "so", dx: 32, dy: 34, rot: -5 },
    { text: "people", dx: -28, dy: 24, rot: 6 },
  ],
  [
    { text: "see,", dx: -18, dy: 16, rot: -4 },
    { text: "trust,", dx: 10, dy: 48, rot: 5 },
    { text: "and", dx: -6, dy: 28, rot: -6 },
    { text: "remember", dx: 18, dy: 40, rot: 3 },
    { text: "you", highlight: "dot", dx: -26, dy: 44, rot: -5 },
  ],
];

const FULL_SENTENCE =
  "CircleHq brings bold ideas and real craft together — so people see, trust, and remember you.";

export function ScatteredStatement() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".scatter-word");
      const copyBlock = section.querySelector<HTMLElement>(".scatter-copy");
      const floatDot = section.querySelector<HTMLElement>(".scatter-dot");
      const hintLabel = section.querySelector<HTMLElement>(".scatter-hint");

      const mm = gsap.matchMedia();

      const buildTimeline = (scaleFactor: number) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=155%",
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        });

        // Start scattered across the viewport, smoothly converge into clean lines (and vice versa on scroll up)
        words.forEach((word, i) => {
          const dx = Number(word.dataset.dx || 0) * scaleFactor;
          const dy = Number(word.dataset.dy || 0) * scaleFactor;
          const rot = Number(word.dataset.rot || 0) * scaleFactor;

          tl.fromTo(
            word,
            {
              x: () => (dx / 100) * window.innerWidth,
              y: () => (dy / 100) * window.innerHeight,
              rotation: rot,
              opacity: 0.92,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              opacity: 1,
              ease: "power2.out",
              duration: 1,
            },
            i * 0.015,
          );
        });

        // Signature lone dot floats from upper right down to its resting space beside the paragraphs
        if (floatDot) {
          tl.fromTo(
            floatDot,
            {
              x: () => window.innerWidth * 0.06 * scaleFactor,
              y: () => -window.innerHeight * 0.24 * scaleFactor,
              scale: 1.15,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              ease: "power2.out",
              duration: 1.05,
            },
            0,
          );
        }

        // Scroll hint gently fades away as text comes together
        if (hintLabel) {
          tl.fromTo(
            hintLabel,
            { opacity: 0.75, y: 0 },
            { opacity: 0, y: -12, duration: 0.35, ease: "power1.out" },
            0,
          );
        }

        // Two plain-language paragraphs settle in once the headline locks together
        if (copyBlock) {
          tl.fromTo(
            copyBlock,
            { opacity: 0, y: 34 },
            { opacity: 1, y: 0, duration: 0.52, ease: "power3.out" },
            0.68,
          );
        }
      };

      mm.add("(min-width: 768px)", () => buildTimeline(1));
      mm.add("(max-width: 767px)", () => buildTimeline(0.45));
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="About CircleHq"
      className="relative min-h-[100svh] w-full bg-canvas flex flex-col justify-center overflow-hidden px-5 sm:px-8 md:px-12 lg:px-16 py-20 md:py-24"
    >
      {/* Subtle scroll cue that fades out as words assemble */}
      <p
        aria-hidden="true"
        className="scatter-hint hidden sm:block absolute top-24 left-8 md:left-12 lg:left-16 font-mono-data text-[11px] uppercase tracking-[0.14em] text-muted pointer-events-none"
      >
        Scroll to bring it together ↓
      </p>

      <div className="max-w-380 w-full mx-auto">
        {/* Monumental Scattered-to-Assembled Headline */}
        <h2
          aria-label={FULL_SENTENCE}
          className="font-display font-bold tracking-[-0.045em] leading-[1.03] text-[clamp(2.05rem,5.2vw,5.15rem)] text-primary"
        >
          {STATEMENT_LINES.map((line, lineIdx) => (
            <span
              key={lineIdx}
              aria-hidden="true"
              className={`block ${
                lineIdx === 0 ? "sm:pl-[14%] lg:pl-[17%]" : ""
              }`}
            >
              {line.map((word, wordIdx) => (
                <span
                  key={`${lineIdx}-${wordIdx}-${word.text}`}
                  data-dx={word.dx}
                  data-dy={word.dy}
                  data-rot={word.rot}
                  className={`scatter-word inline-block mr-[0.23em] last:mr-0 will-change-transform ${
                    word.highlight === "red" ? "text-[#FF0000]" : ""
                  }`}
                >
                  {word.text}
                  {word.highlight === "dot" && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-[0.17em] h-[0.17em] rounded-full bg-[#FF0000] ml-[0.04em] align-baseline"
                    />
                  )}
                </span>
              ))}
            </span>
          ))}
        </h2>

        {/* Settled Plain-Language Body Paragraphs + Signature Lone Dot */}
        <div className="mt-12 md:mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="scatter-copy lg:col-start-3 lg:col-span-5 space-y-5 text-[15px] sm:text-base leading-[1.68] text-secondary">
            <p>
              CircleHq is a Lagos marketing company built to help brands grow
              without stress. Instead of splitting your work across many
              different teams, we handle strategy, social media, film, audio,
              podcasts, paid ads, and live events under one roof.
            </p>
            <p>
              People move fast online and offline, so your message has to be
              clear and real. We understand local culture and global
              standards—building campaigns that connect with your audience and
              bring real results, while keeping you involved from the first idea
              to the final day.
            </p>
          </div>

          <div className="hidden lg:flex lg:col-start-9 lg:col-span-3 justify-center items-center">
            <span
              aria-hidden="true"
              className="scatter-dot inline-block w-4 h-4 rounded-full bg-primary will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
