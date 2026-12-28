import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { ACTS, BRAND_INFO } from '@/data/siteConfig';
import { CircleLink } from '@/context/RouterContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-bleed dark pinned horizontal 3-act showcase matching the open editorial
 * composition: each 100vw panel pairs a bottom-left act title & summary with a
 * giant thin outlined numeral (01 / 02 / 03) resting cleanly in the right space.
 */
export function HorizontalActsBand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const progressDotRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const panelCount = ACTS.length;
        const getScrollWidth = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -getScrollWidth(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.58,
            anticipatePin: 1,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
            end: () => `+=${Math.max(window.innerWidth * (panelCount - 0.7), 1800)}`,
            onUpdate: (self) => {
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
              }
              if (progressDotRef.current) {
                progressDotRef.current.style.transform = `translate3d(0, -50%, 0)`;
                progressDotRef.current.style.left = `${(self.progress * 100).toFixed(2)}%`;
              }
            },
          },
        });

        // Gentle contained parallax depth on the right-hand numeral (clipped inside each slide)
        gsap.utils.toArray<HTMLElement>('.act-outline-num').forEach((el) => {
          gsap.fromTo(
            el,
            { x: 28 },
            {
              x: -24,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('.act-slide') as HTMLElement,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="How CircleHq builds a brand in three acts"
      className="relative bg-[#0D0D0C] text-[#F2F0EC] overflow-hidden border-y border-white/10 md:h-[100svh]"
    >
      {/* Persistent Top Chrome Bar safely cleared beneath the floating site header */}
      <div className="relative md:absolute top-0 left-0 right-0 z-20 max-w-[1380px] w-full mx-auto px-6 md:px-12 pt-10 md:pt-24 pb-6 md:pb-0 flex items-center justify-between gap-6">
        <span className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-white/55 whitespace-nowrap shrink-0">
          ( The {BRAND_INFO.shortName} Method )
        </span>

        {/* Thin Center Progress Line with Red Tracking Dot */}
        <div
          aria-hidden="true"
          className="hidden md:flex relative w-44 lg:w-64 h-[1px] bg-white/15 items-center"
        >
          <div
            ref={progressFillRef}
            className="absolute inset-0 bg-white/80 origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
          <span
            ref={progressDotRef}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#FF0000]"
            style={{ left: '0%' }}
          />
        </div>

        <CircleLink
          to="/services"
          className="inline-flex items-center gap-1.5 font-mono-data text-[11px] uppercase tracking-[0.12em] text-white/75 hover:text-[#FF4D4D] transition-colors whitespace-nowrap shrink-0"
        >
          <span>See services</span>
          <ArrowRight size={13} />
        </CircleLink>
      </div>

      {/* Horizontal Track — Consistent Open Layout inside every 100vw Panel */}
      <div
        ref={trackRef}
        className="flex flex-col md:flex-row md:h-full md:w-max will-change-transform"
      >
        {ACTS.map((act, idx) => (
          <article
            key={act.index}
            className={`act-slide relative w-full md:w-[100vw] md:h-full px-6 md:px-12 py-14 md:pt-32 md:pb-16 flex items-center justify-center overflow-hidden shrink-0 ${
              idx > 0 ? 'border-t border-white/[0.08] md:border-t-0 md:border-l md:border-white/[0.07]' : ''
            }`}
          >
            {/* Contained staggered canvas: preserves top-right count + bottom-left copy, comfortably wide */}
            <div className="relative w-full max-w-[1360px] mx-auto flex flex-col justify-between gap-6 md:gap-4">
              {/* Upper-Right Giant Editorial Numeral (crisp solid gradient display glyph — zero jagged WebkitTextStroke artifacts) */}
              <div
                aria-hidden="true"
                className="act-outline-num self-end pointer-events-none select-none will-change-transform md:-mb-10 lg:-mb-14"
              >
                <span className="block font-display font-extrabold leading-[0.8] tracking-[-0.065em] tabular-nums text-[clamp(6.8rem,21vw,19.5rem)] bg-gradient-to-b from-[#F2F0EC]/32 via-[#F2F0EC]/18 to-[#F2F0EC]/[0.04] bg-clip-text text-transparent">
                  {act.index}
                </span>
              </div>

              {/* Lower-Left Monumental Act Copy */}
              <div className="relative z-10 max-w-xl space-y-4">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-white/55">
                  ( {act.act} )
                </p>

                <h2 className="font-display font-bold uppercase tracking-[-0.05em] leading-[0.88] text-[clamp(3.2rem,8vw,7rem)] text-[#F2F0EC]">
                  {act.title.replace('.', '')}
                  <span className="text-[#FF0000]">.</span>
                </h2>

                <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-[46ch]">
                  {act.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {act.serviceSlugs.map((slug) => (
                    <CircleLink
                      key={slug}
                      to={`/services/${slug}`}
                      className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-white/75 border-b border-white/25 pb-0.5 hover:text-[#FF4D4D] hover:border-[#FF4D4D] transition-colors"
                    >
                      {slug.replace(/-/g, ' ')}
                    </CircleLink>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
