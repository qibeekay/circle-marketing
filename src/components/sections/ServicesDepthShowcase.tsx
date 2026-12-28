import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import type { ServiceDefinition } from '@/types/site';
import { CircleLink } from '@/context/RouterContext';
import { MotionImage } from '@/components/ui/MotionImage';
import { smoothScrollTo } from '@/utils/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

interface ServicesDepthShowcaseProps {
  services: ServiceDefinition[];
}

/**
 * Full-screen dark pinned 3D Z-tunnel depth showcase for Services.
 * Cards sit far apart along the Z-axis inside a true perspective stage:
 * upcoming services appear small and softly blurred deep in the background,
 * glide dramatically forward into crisp alternating left/right focus, then
 * rush past the viewer with depth blur—reversing smoothly when scrolling up.
 */
export function ServicesDepthShowcase({ services }: ServicesDepthShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dimOverlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || services.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const count = services.length;

        const applyFrame = (progress: number) => {
          const virtualIdx = count > 1 ? progress * (count - 1) : 0;
          const nearest = Math.max(0, Math.min(count - 1, Math.round(virtualIdx)));
          if (nearest !== activeIdxRef.current) {
            activeIdxRef.current = nearest;
            setActiveIdx(nearest);
          }

          for (let i = 0; i < count; i++) {
            const el = cardRefs.current[i];
            if (!el) continue;

            // d < 0: far behind in Z-depth; d = 0: crisp hero focus; d > 0: rushing past camera
            const d = virtualIdx - i;
            const sideDir = i % 2 === 0 ? -1 : 1; // 01 left, 02 right, 03 left...

            let scale = 1;
            let zPx = 0;
            let opacity = 0;
            let xVw = 0;
            let yVh = 0;
            let blurPx = 0;
            let brightness = 1;
            let pointerEvents: 'auto' | 'none' = 'none';
            let zIndex = 1;

            if (d < -2.2) {
              // Beyond the far vanishing horizon
              scale = 0.2;
              zPx = -1200;
              opacity = 0;
              xVw = sideDir * 4;
              yVh = -3;
              blurPx = 8;
              brightness = 0.35;
              zIndex = 1;
            } else if (d < -0.14) {
              // Approaching from deep distance -> crisp focal plane
              // t goes 0 (far away) -> 1 (arriving at focus)
              const rawT = (d + 2.2) / 2.06;
              const t = Math.max(0, Math.min(1, rawT));
              // Exponential easing keeps distant cards feeling far away longer, then accelerating close!
              const depthCurve = Math.pow(t, 2.35);

              scale = 0.26 + depthCurve * 0.74;
              zPx = -960 * (1 - depthCurve);
              // Stay dimly visible far away for true tunnel depth without bleeding text loudly
              opacity = Math.min(1, Math.max(0, 0.14 + Math.pow(t, 1.8) * 0.86));
              // Distant cards sit tucked toward the opposite horizon so foreground never covers them completely
              xVw = -sideDir * 11 * (1 - depthCurve) + sideDir * 15 * depthCurve;
              yVh = -4.5 * (1 - depthCurve);
              blurPx = Math.max(0, (1 - depthCurve) * 5.5);
              brightness = 0.42 + depthCurve * 0.58;
              zIndex = Math.round(10 + depthCurve * 35);
              pointerEvents = d > -0.35 ? 'auto' : 'none';
            } else if (d <= 0.14) {
              // Crisp focal sweet spot — solid, opaque, zero blur!
              scale = 1;
              zPx = 0;
              opacity = 1;
              xVw = sideDir * 15;
              yVh = 0;
              blurPx = 0;
              brightness = 1;
              zIndex = 50;
              pointerEvents = 'auto';
            } else if (d <= 1.05) {
              // Passing right past the camera — zooms huge, sweeps wide, blurs & fades rapidly
              const t = Math.min(1, (d - 0.14) / 0.91);
              const rush = Math.pow(t, 1.75);

              scale = 1 + rush * 1.45;
              zPx = rush * 620;
              opacity = Math.max(0, 1 - Math.pow(t, 1.25));
              xVw = sideDir * 15 + sideDir * 14 * rush;
              yVh = -4 * rush;
              blurPx = rush * 9;
              brightness = 1 - rush * 0.25;
              zIndex = 60 + Math.round((1 - t) * 10);
              pointerEvents = t < 0.22 ? 'auto' : 'none';
            } else {
              scale = 2.5;
              zPx = 650;
              opacity = 0;
              blurPx = 10;
              zIndex = 0;
            }

            el.style.transform = `translate3d(calc(-50% + ${xVw.toFixed(2)}vw), calc(-50% + ${yVh.toFixed(2)}vh), ${zPx.toFixed(1)}px) scale(${scale.toFixed(4)})`;
            el.style.opacity = opacity.toFixed(3);
            if (opacity <= 0.005) {
              el.style.visibility = 'hidden';
            } else {
              el.style.visibility = 'visible';
              // Quantize blur slightly & use GPU opacity scrim for brightness so compositor avoids unnecessary filter reallocations
              const qBlur = blurPx > 0.35 ? Math.round(blurPx * 2.5) / 2.5 : 0;
              const nextFilter = qBlur > 0 ? `blur(${qBlur.toFixed(1)}px)` : 'none';
              if (el.dataset.lastFilter !== nextFilter) {
                el.dataset.lastFilter = nextFilter;
                el.style.filter = nextFilter;
              }
              const dimOverlay = dimOverlayRefs.current[i];
              if (dimOverlay) {
                dimOverlay.style.opacity = Math.max(0, 1 - brightness).toFixed(3);
              }
            }
            el.style.zIndex = `${zIndex}`;
            el.style.pointerEvents = pointerEvents;
          }
        };

        applyFrame(0);

        scrollTriggerRef.current = ScrollTrigger.create({
          trigger: section,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight * (count - 0.35) * 1.15, 3400)}`,
          onUpdate: (self) => applyFrame(self.progress),
        });
      });
    }, sectionRef);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [services]);

  const jumpToIndex = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st || services.length <= 1) return;
    const progress = idx / (services.length - 1);
    const targetY = st.start + (st.end - st.start) * progress;
    smoothScrollTo(targetY);
  };

  const totalLabel = services.length < 10 ? `0${services.length}` : `${services.length}`;
  const currentLabel = activeIdx + 1 < 10 ? `0${activeIdx + 1}` : `${activeIdx + 1}`;

  return (
    <section
      id="services-depth-stage"
      ref={sectionRef}
      aria-label="Interactive showcase of CircleHq services"
      className="relative bg-[#0B0B0A] text-[#F2F0EC] overflow-hidden border-y border-white/10 md:h-[100svh]"
    >
      {/* Persistent Top Chrome Bar safely cleared beneath floating CircleHq header */}
      <div className="relative md:absolute top-0 left-0 right-0 z-[80] px-6 md:px-12 pt-10 md:pt-24 pb-6 md:pb-0 flex items-center justify-between gap-6">
        <span className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-white/55 whitespace-nowrap shrink-0">
          ( Our Services )
        </span>

        {/* Crisp Live Index Counter */}
        <span className="hidden md:inline-block font-mono-data text-[11px] tracking-[0.14em] text-white/85 whitespace-nowrap shrink-0">
          <strong className="text-white font-semibold">{currentLabel}</strong>
          <span className="text-white/35 mx-1.5">/</span>
          <span className="text-white/55">{totalLabel}</span>
        </span>

        <CircleLink
          to="/contact"
          className="inline-flex items-center gap-1.5 font-mono-data text-[11px] uppercase tracking-[0.12em] text-white/75 hover:text-[#FF4D4D] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Start a brief</span>
          <ArrowRight size={13} />
        </CircleLink>
      </div>

      {/* DESKTOP TRUE 3D PERSPECTIVE DEPTH-TUNNEL STAGE */}
      <div
        className="hidden md:block motion-reduce:hidden relative w-full h-full overflow-hidden"
        style={{ perspective: '1300px', transformStyle: 'preserve-3d' }}
      >
        {/* Subtle vanishing-point ambient vignette drawing eye into deep center */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(255,255,255,0.035)_0%,rgba(11,11,10,0)_52%)] z-0"
        />

        {/* Faint deep backdrop watermark word */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0"
        >
          <span
            className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.84] text-center text-[clamp(4.5rem,14vw,13rem)] text-transparent opacity-[0.07]"
            style={{ WebkitTextStroke: '1px rgba(242, 240, 236, 0.5)' }}
          >
            FULL
            <br />
            CIRCLE
          </span>
        </div>

        {/* Stacked 3D Service Cards */}
        {services.map((srv, idx) => (
          <div
            key={srv.slug}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute top-[55%] left-1/2 w-[48vw] max-w-[680px] will-change-transform origin-center"
          >
            <CircleLink
              to={`/services/${srv.slug}`}
              data-cursor="Open"
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0000] rounded-sm"
            >
              {/* Solid Opaque Visual Frame */}
              <div className="relative aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-[#141412] border border-white/15 shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
                <MotionImage
                  src={srv.image}
                  alt={srv.imageAlt}
                  fallbackTitle={srv.title}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                  {/* Top & bottom readability scrim so corner numbers & title stay sharp on light images */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/75 pointer-events-none" />
                  {/* GPU opacity depth-dimming scrim (replaces expensive CSS brightness filter) */}
                  <div
                    ref={(el) => {
                      dimOverlayRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    style={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0B0B0A] pointer-events-none will-change-[opacity]"
                  />

                <span className="absolute top-4 left-4 font-mono-data text-[11px] tracking-[0.1em] text-white/90">
                  {srv.index} / {totalLabel}
                </span>

                <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
                  <span className="font-display font-bold tracking-[-0.045em] text-center text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[0.95] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.72)]">
                    {srv.shortTitle}
                    <span className="text-[#FF0000]">.</span>
                  </span>
                </div>
              </div>

              {/* Clean Metadata Row Beneath Frame */}
              <div className="mt-3.5 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-semibold text-white truncate">
                    ({srv.index}) {srv.title}
                  </p>
                  <p className="text-xs text-white/55 truncate mt-0.5">
                    Act {srv.act} · {srv.typicalCadence}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-data text-[11px] uppercase tracking-[0.1em] text-white/85 group-hover:text-[#FF4D4D] transition-colors whitespace-nowrap shrink-0">
                  <span>Open service</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </CircleLink>
          </div>
        ))}

        {/* Bottom Quiet Jump Navigation */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[80] flex items-center gap-2">
          {services.map((srv, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={srv.slug}
                type="button"
                onClick={() => jumpToIndex(idx)}
                aria-label={`Jump to ${srv.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isCurrent ? 'w-7 bg-[#FF0000]' : 'w-1.5 bg-white/30 hover:bg-white/60'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* MOBILE / REDUCED-MOTION CLEAN VERTICAL STACK */}
      <div className="md:hidden motion-reduce:block px-6 pb-16 space-y-12 max-w-4xl mx-auto">
        {services.map((srv) => (
          <CircleLink
            key={srv.slug}
            to={`/services/${srv.slug}`}
            className="block space-y-3"
          >
            <div className="relative aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-[#141412] border border-white/10">
              <MotionImage
                src={srv.image}
                alt={srv.imageAlt}
                fallbackTitle={srv.title}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/75 pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center p-4 pointer-events-none">
                <span className="font-display font-bold tracking-[-0.04em] text-2xl text-white">
                  {srv.shortTitle}
                  <span className="text-[#FF0000]">.</span>
                </span>
              </div>
            </div>
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-white truncate">
                  ({srv.index}) {srv.title}
                </p>
                <p className="text-xs text-white/55 truncate mt-0.5">
                  Act {srv.act} · {srv.typicalCadence}
                </p>
              </div>
              <ArrowRight size={15} className="text-[#FF4D4D] shrink-0" />
            </div>
          </CircleLink>
        ))}
      </div>
    </section>
  );
}
