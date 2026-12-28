import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import type { ServiceDefinition } from "@/types/site";
import { CircleLink } from "@/context/RouterContext";
import { MotionImage } from "@/components/ui/MotionImage";
import { smoothScrollTo } from "@/utils/smoothScroll";

gsap.registerPlugin(ScrollTrigger);

interface ServicesDepthShowcaseProps {
  services: ServiceDefinition[];
}

/**
 * Full-screen dark pinned 3D Z-tunnel depth showcase for Services.
 * Continuous C1-smooth depth trajectory (zero dead-zone stalls, zero CSS filter
 * layer breaks, and zero double-lag over Lenis) so every card glides seamlessly
 * from the deep horizon through crisp focus and past the camera as you scroll.
 */
export function ServicesDepthShowcase({
  services,
}: ServicesDepthShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dimOverlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || services.length === 0) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const count = services.length;

        const applyFrame = (progress: number) => {
          const virtualIdx = count > 1 ? progress * (count - 1) : 0;
          const nearest = Math.max(
            0,
            Math.min(count - 1, Math.round(virtualIdx)),
          );
          if (nearest !== activeIdxRef.current) {
            activeIdxRef.current = nearest;
            setActiveIdx(nearest);
          }

          for (let i = 0; i < count; i++) {
            const el = cardRefs.current[i];
            if (!el) continue;

            // Continuous relative depth distance:
            // d < 0 -> approaching from deep background
            // d = 0 -> exact focal plane (z = 0, scale = 1, x = +/-15vw)
            // d > 0 -> sweeping forward past the viewer
            const d = virtualIdx - i;
            const sideDir = i % 2 === 0 ? -1 : 1;

            // Cull cards completely outside visible Z-range [-2.5, +1.05]
            if (d < -2.5 || d > 1.05) {
              if (el.dataset.culled !== "1") {
                el.dataset.culled = "1";
                el.style.visibility = "hidden";
                el.style.opacity = "0";
                el.style.pointerEvents = "none";
              }
              continue;
            }

            if (el.dataset.culled === "1") {
              el.dataset.culled = "0";
              el.style.visibility = "visible";
            }

            let zPx: number;
            let scale: number;
            let opacity: number;
            let xVw: number;
            let yVh: number;
            let dimAlpha: number;
            let zIndex: number;

            if (d <= 0) {
              // Approaching continuously from d = -2.5 -> 0 (no dead-zone pause!)
              // u goes 0 (horizon) -> 1 (focal plane) with smooth non-zero velocity at u = 1
              const u = Math.max(0, Math.min(1, (d + 2.5) / 2.5));
              const approach = Math.pow(u, 1.45);

              // Pure 3D perspective + gentle scale lift keeps motion fluid all the way through d = 0
              zPx = -1050 * (1 - approach);
              scale = 0.62 + 0.38 * approach;
              opacity =
                u < 0.14
                  ? (u / 0.14) * 0.22
                  : 0.22 + Math.pow((u - 0.14) / 0.86, 1.25) * 0.78;
              xVw = -sideDir * 9 * (1 - approach) + sideDir * 15 * approach;
              yVh = -3.8 * (1 - approach);
              dimAlpha = (1 - approach) * 0.62;
              zIndex = Math.round(10 + approach * 40);
            } else {
              // Passing continuously past camera from d = 0 -> 1.05 with matching velocity at d = 0
              const v = Math.min(1, d / 1.05);
              const rush = Math.pow(v, 1.2);

              zPx = rush * 640;
              scale = 1 + rush * 0.65;
              // Holds crisp briefly while moving forward, then dissolves cleanly as it sweeps past
              const fadeT = Math.max(0, (v - 0.08) / 0.92);
              opacity = Math.max(0, 1 - Math.pow(fadeT, 1.15));
              xVw = sideDir * (15 + 14 * rush);
              yVh = -3.2 * rush;
              dimAlpha = rush * 0.18;
              zIndex = 55 + Math.round((1 - v) * 15);
            }

            const pointerEvents: "auto" | "none" =
              d > -0.45 && d < 0.35 ? "auto" : "none";

            el.style.transform = `translate3d(calc(-50% + ${xVw.toFixed(2)}vw), calc(-50% + ${yVh.toFixed(2)}vh), ${zPx.toFixed(1)}px) scale(${scale.toFixed(4)})`;
            el.style.opacity = opacity.toFixed(3);
            el.style.zIndex = `${zIndex}`;
            el.style.pointerEvents = pointerEvents;

            const dimOverlay = dimOverlayRefs.current[i];
            if (dimOverlay) {
              dimOverlay.style.opacity = dimAlpha.toFixed(3);
            }
          }
        };

        applyFrame(0);

        scrollTriggerRef.current = ScrollTrigger.create({
          trigger: section,
          pin: true,
          // Lenis already provides silky scroll inertia; scrub: true tracks Lenis 1:1 with zero lag
          scrub: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          start: "top top",
          end: () =>
            `+=${Math.max(window.innerHeight * (count - 1) * 0.78, 2200)}`,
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

  const totalLabel =
    services.length < 10 ? `0${services.length}` : `${services.length}`;
  const currentLabel =
    activeIdx + 1 < 10 ? `0${activeIdx + 1}` : `${activeIdx + 1}`;

  return (
    <section
      id="services-depth-stage"
      ref={sectionRef}
      aria-label="Interactive showcase of CircleHq services"
      className="relative bg-[#0B0B0A] text-[#F2F0EC] overflow-hidden border-y border-white/10 md:h-svh"
    >
      {/* Persistent Top Chrome Bar safely cleared beneath floating CircleHq header */}
      <div className="relative md:absolute top-0 left-0 right-0 z-80 px-6 md:px-12 pt-10 md:pt-24 pb-6 md:pb-0 flex items-center justify-between gap-6">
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
        style={{ perspective: "1300px", transformStyle: "preserve-3d" }}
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
            style={{ WebkitTextStroke: "1px rgba(242, 240, 236, 0.5)" }}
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
            className="absolute top-[55%] left-1/2 w-[48vw] max-w-170 will-change-[transform,opacity] origin-center"
          >
            <CircleLink
              to={`/services/${srv.slug}`}
              data-cursor="Open"
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0000] rounded-sm"
            >
              {/* Solid Opaque Visual Frame */}
              <div className="relative aspect-16/10 w-full rounded-sm overflow-hidden bg-[#141412] border border-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.72)]">
                <MotionImage
                  src={srv.image}
                  alt={srv.imageAlt}
                  loading="eager"
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  sizes="(max-width: 1440px) 48vw, 680px"
                  fallbackTitle={srv.title}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                {/* Top & bottom readability scrim so corner numbers & title stay sharp on light images */}
                <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/15 to-black/75 pointer-events-none" />
                {/* GPU opacity depth-dimming scrim */}
                <div
                  ref={(el) => {
                    dimOverlayRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="absolute inset-0 bg-[#0B0B0A] pointer-events-none will-change-[opacity]"
                />

                <span className="absolute top-4 left-4 font-mono-data text-[11px] tracking-widest text-white/90">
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
                <span className="inline-flex items-center gap-1.5 font-mono-data text-[11px] uppercase tracking-widest text-white/85 group-hover:text-[#FF4D4D] transition-colors whitespace-nowrap shrink-0">
                  <span>Open service</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </CircleLink>
          </div>
        ))}

        {/* Bottom Quiet Jump Navigation */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-80 flex items-center gap-2">
          {services.map((srv, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={srv.slug}
                type="button"
                onClick={() => jumpToIndex(idx)}
                aria-label={`Jump to ${srv.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "w-7 bg-[#FF0000]"
                    : "w-1.5 bg-white/30 hover:bg-white/60"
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
            <div className="relative aspect-16/10 w-full rounded-sm overflow-hidden bg-[#141412] border border-white/10">
              <MotionImage
                src={srv.image}
                alt={srv.imageAlt}
                fallbackTitle={srv.title}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-b from-black/55 via-black/15 to-black/75 pointer-events-none" />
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
