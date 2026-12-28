import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND_INFO, SERVICES } from "@/data/siteConfig";
import type { ServiceDefinition } from "@/types/site";
import { CircleLink, useRouter } from "@/context/RouterContext";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ServicesHumanWireframe } from "@/components/visuals/ServicesHumanWireframe";
import { ServicesDepthShowcase } from "@/components/sections/ServicesDepthShowcase";
import { ServicesProcessTimeline } from "@/components/sections/ServicesProcessTimeline";
import { smoothScrollTo } from "@/utils/smoothScroll";

gsap.registerPlugin(ScrollTrigger);

type ActFilter = "All" | "See" | "Hear" | "Remember";

export function ServicesPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<ActFilter>("All");
  const { navigate } = useRouter();

  const visibleServices: ServiceDefinition[] =
    filter === "All" ? SERVICES : SERVICES.filter((s) => s.act === filter);

  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".srv-hero-meta", {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
      })
        .from(
          ".srv-hero-word",
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.92,
            stagger: 0.1,
          },
          "-=0.45",
        )
        .from(
          ".srv-hero-wireframe",
          {
            scale: 0.92,
            opacity: 0,
            duration: 1.15,
            ease: "power3.out",
          },
          "-=0.85",
        )
        .from(
          ".srv-hero-bottom",
          {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          "-=0.65",
        );

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    smoothScrollTo("#services-depth-stage");
  };

  return (
    <div ref={rootRef} className="bg-canvas text-primary overflow-x-clip">
      {/* =================================================================
          1. SERVICES HERO — Editorial Geist Type + Interactive Human Wireframe
      ================================================================== */}
      <section className="relative min-h-[94svh] flex flex-col justify-between pt-28 md:pt-32 pb-14 md:pb-20 px-6 md:px-12 overflow-hidden">
        {/* Interactive continuous-line human figure wireframe sculpture */}
        <ServicesHumanWireframe className="srv-hero-wireframe absolute inset-0 w-full h-full z-0" />

        {/* Subtle vertical Lagos coordinate edge label */}
        <span
          aria-hidden="true"
          className="srv-hero-meta hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono-data text-[10px] tracking-[0.16em] text-muted/70 whitespace-nowrap select-none pointer-events-none z-10"
        >
          06.4541° N · 03.3947° E — LAGOS
        </span>

        {/* Flanking Top Corner Labels: (Services) / (Scroll) */}
        <div className="relative z-10 max-w-380 w-full mx-auto flex items-center justify-between">
          <span className="srv-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
            ( Services · 01 — 07 )
          </span>
          <button
            type="button"
            onClick={handleScrollDown}
            className="srv-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted hover:text-brand-red-safe transition-colors"
          >
            ( Scroll )
          </button>
        </div>

        {/* Center Monumental Two-Line Offset Geist Headline */}
        <div className="relative z-10 max-w-380 w-full mx-auto py-12 md:py-16">
          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.85rem,9.2vw,8.6rem)] text-primary select-none">
            <span className="block overflow-hidden">
              <span className="srv-hero-word block">What we do</span>
            </span>
            <span className="block overflow-hidden md:pl-[12vw]">
              <span className="srv-hero-word block">
                under one roof<span className="text-[#FF0000]">.</span>
              </span>
            </span>
          </h1>
        </div>

        {/* Lower Split Row: Short intro + Primary Action */}
        <div className="relative z-10 max-w-380 w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <p className="srv-hero-bottom text-base sm:text-lg text-primary/85 leading-[1.52] max-w-[42ch]">
            Pick one sharp discipline for a focused sprint or connect all seven
            inside {BRAND_INFO.shortName} so strategy, film, audio, ads, and
            live events move as one team.
          </p>

          <div className="srv-hero-bottom shrink-0 self-start sm:self-end">
            <MagneticButton>
              <CircleLink
                to="/contact"
                className="inline-flex items-center gap-3 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Start a brief</span>
                <ArrowRight size={15} />
              </CircleLink>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. DARK 3D DEPTH-ZOOM SERVICES SHOWCASE (Scroll-scrubbed forward & reverse)
      ================================================================== */}
      <ServicesDepthShowcase services={SERVICES} />

      {/* =================================================================
          3. SCROLL-LIT PROCESS TIMELINE (Discover -> Define -> Create -> Launch -> Grow)
      ================================================================== */}
      <ServicesProcessTimeline />

      {/* =================================================================
          4. CLEAN FILTERABLE SERVICES INDEX (All 7 disciplines at a glance)
      ================================================================== */}
      <section className="max-w-380 mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-hairline">
          <div className="space-y-2">
            <p className="font-mono-data text-xs text-brand-red-safe">
              Full directory
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.02]">
              Every discipline, side by side
              <span className="text-[#FF0000]">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", "See", "Hear", "Remember"] as ActFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 h-9 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#FF0000] text-white"
                      : "border border-hairline-strong text-secondary hover:text-primary"
                  }`}
                >
                  {tab === "All" ? "All seven" : `Act · ${tab}`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-hairline border-b border-hairline">
          {visibleServices.map((srv) => (
            <article
              key={srv.slug}
              className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start group"
            >
              <div className="lg:col-span-1 font-mono-data text-xs text-brand-red-safe pt-1.5">
                {srv.index}
              </div>

              <div className="lg:col-span-4 space-y-1.5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-[1.05]">
                  <CircleLink
                    to={`/services/${srv.slug}`}
                    className="group-hover:text-brand-red-safe transition-colors"
                  >
                    {srv.title}
                  </CircleLink>
                </h3>
                <p className="font-mono-data text-[11px] text-muted">
                  Act {srv.act} · {srv.typicalCadence}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-2">
                <p className="text-sm sm:text-base text-secondary leading-relaxed">
                  {srv.summary}
                </p>
                <p className="font-mono-data text-[11px] text-muted leading-relaxed">
                  {srv.deliverables.slice(0, 3).join(" · ")}
                </p>
              </div>

              <div className="lg:col-span-2 flex flex-wrap lg:flex-col lg:items-end gap-3 pt-1">
                <CircleLink
                  to={`/services/${srv.slug}`}
                  data-cursor="Open"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary border-b border-hairline-strong pb-0.5 hover:border-[#FF0000] transition-colors whitespace-nowrap"
                >
                  <span>Open</span>
                  <ArrowUpRight size={14} className="text-brand-red-safe" />
                </CircleLink>

                <button
                  type="button"
                  onClick={() => navigate("/contact", { service: srv.slug })}
                  className="text-xs text-secondary hover:text-primary transition-colors whitespace-nowrap"
                >
                  + Add to brief
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
