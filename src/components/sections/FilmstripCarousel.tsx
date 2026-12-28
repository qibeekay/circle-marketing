import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { ImageSource } from "@/types/site";
import { CircleLink } from "@/context/RouterContext";
import { MotionImage } from "@/components/ui/MotionImage";

gsap.registerPlugin(ScrollTrigger);

export interface FilmstripItem {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: ImageSource;
  imageAlt: string;
  href: string;
  ctaLabel: string;
}

interface FilmstripCarouselProps {
  items: FilmstripItem[];
  sectionLabel?: string;
}

// Stepped ascending heights aligned along a shared bottom baseline (mirrors reference cadence)
const STEP_HEIGHTS = [
  "h-[240px] sm:h-[260px] lg:h-[260px]",
  "h-[280px] sm:h-[310px] lg:h-[325px]",
  "h-[320px] sm:h-[365px] lg:h-[390px]",
  "h-[350px] sm:h-[420px] lg:h-[455px]",
  "h-[380px] sm:h-[465px] lg:h-[515px]",
];

const STEP_WIDTHS = [
  "w-[74vw] sm:w-[40vw] lg:w-[23vw] xl:w-[20vw]",
  "w-[76vw] sm:w-[42vw] lg:w-[25vw] xl:w-[22vw]",
  "w-[78vw] sm:w-[44vw] lg:w-[27vw] xl:w-[24vw]",
  "w-[80vw] sm:w-[46vw] lg:w-[29vw] xl:w-[26vw]",
  "w-[82vw] sm:w-[48vw] lg:w-[31vw] xl:w-[28vw]",
];

/**
 * Stepped bottom-aligned scroll-to-slide showcase band.
 * Pins on desktop and glides cards horizontally as the user scrolls vertically,
 * while staying naturally swipeable on touch devices.
 */
export function FilmstripCarousel({
  items,
  sectionLabel = "Campaign playbooks showcase",
}: FilmstripCarouselProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || !items.length) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 96);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(1100, getDistance() * 1.15)}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
              }
            },
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [items.length]);

  if (!items.length) return null;

  return (
    <section
      ref={sectionRef}
      aria-label={sectionLabel}
      style={{ backgroundColor: "var(--band-crimson)" }}
      className="relative min-h-svh flex flex-col justify-between overflow-hidden pt-20 md:pt-24 pb-8 md:pb-10 text-white"
    >
      {/* Top Split Header: Plain-language statement left + honest studio counts right */}
      <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 pb-8 md:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-7 space-y-4">
          <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-white/75">
            Campaign Playbooks · Scroll to slide
          </p>
          <h2 className="font-display font-bold tracking-[-0.04em] leading-[1.03] text-[clamp(1.75rem,3.4vw,3.1rem)] text-white max-w-2xl text-balance">
            Strategy, content, video, audio, ads, and live events—shaped into
            ready launch plans for day one.
          </h2>
        </div>

        {/* Honest real counts (zero fake client stats) */}
        <div className="lg:col-span-5 grid grid-cols-3 gap-6 lg:justify-items-end">
          <div className="space-y-1">
            <p className="font-display font-extrabold tracking-[-0.045em] text-4xl sm:text-5xl text-white leading-none">
              07
            </p>
            <p className="text-[11px] sm:text-xs text-white/75 leading-tight">
              Services
              <br />
              under one roof
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display font-extrabold tracking-[-0.045em] text-4xl sm:text-5xl text-white leading-none">
              05
            </p>
            <p className="text-[11px] sm:text-xs text-white/75 leading-tight">
              Ready launch
              <br />
              playbooks
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display font-extrabold tracking-[-0.045em] text-4xl sm:text-5xl text-white leading-none">
              01
            </p>
            <p className="text-[11px] sm:text-xs text-white/75 leading-tight">
              Lagos studio
              <br />
              one desk
            </p>
          </div>
        </div>
      </div>

      {/* Bottom-Aligned Ascending Stepped Horizontal Gallery */}
      <div className="relative w-full mt-auto">
        <div
          ref={trackRef}
          className="flex flex-row items-end gap-4 sm:gap-5 md:gap-6 px-6 md:px-12 pb-6 lg:w-max overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar will-change-transform"
        >
          {items.map((item, idx) => {
            const heightClass = STEP_HEIGHTS[idx % STEP_HEIGHTS.length];
            const widthClass = STEP_WIDTHS[idx % STEP_WIDTHS.length];

            return (
              <CircleLink
                key={item.id}
                to={item.href}
                data-cursor="Open"
                className={`group relative shrink-0 ${widthClass} ${heightClass} rounded-xl overflow-hidden bg-[#140505] shadow-2xl border border-white/15 snap-start block`}
              >
                <MotionImage
                  src={item.image}
                  alt={item.imageAlt}
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 48vw, 28vw"
                  fallbackTitle={item.title}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Clean bottom readability scrim */}
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Minimal top index badge */}
                <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono-data text-white/85">
                  <span>{item.index}</span>
                  <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-[#FF0000] group-hover:border-[#FF0000] transition-colors">
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                {/* Bottom title & timeline */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 space-y-1">
                  <h3 className="font-display text-lg sm:text-2xl font-bold tracking-tight leading-[1.08] text-white">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs font-mono-data text-white/75 line-clamp-1">
                    {item.subtitle}
                  </p>
                </div>
              </CircleLink>
            );
          })}
        </div>

        {/* Bottom Progress Rail & Archive Link */}
        <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono-data text-[11px] text-white/80">01</span>
            <div className="hidden lg:block w-48 h-0.5 bg-white/25 overflow-hidden">
              <div
                ref={progressRef}
                className="h-full w-full bg-white origin-left scale-x-0"
              />
            </div>
            <span className="lg:hidden text-[11px] font-mono-data text-white/75">
              Swipe to explore →
            </span>
            <span className="font-mono-data text-[11px] text-white/60">
              {String(items.length).padStart(2, "0")}
            </span>
          </div>

          <CircleLink
            to="/work"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white border-b border-white/60 pb-0.5 hover:border-white transition-colors"
          >
            <span>View all playbooks</span>
            <ArrowUpRight size={14} />
          </CircleLink>
        </div>
      </div>
    </section>
  );
}
