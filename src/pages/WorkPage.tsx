import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { BRAND_INFO, CAMPAIGN_PLAYBOOKS, SERVICES } from "@/data/siteConfig";
import type { ServiceSlug } from "@/types/site";
import { CircleLink } from "@/context/RouterContext";
import { MotionImage } from "@/components/ui/MotionImage";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { WorkContainerWireframe } from "@/components/visuals/WorkContainerWireframe";
import { smoothScrollTo } from "@/utils/smoothScroll";

export function WorkPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [selectedService, setSelectedService] = useState<"all" | ServiceSlug>(
    "all",
  );
  const [viewMode, setViewMode] = useState<"gallery" | "index">("gallery");

  const filtered =
    selectedService === "all"
      ? CAMPAIGN_PLAYBOOKS
      : CAMPAIGN_PLAYBOOKS.filter((pb) =>
          pb.serviceSlugs.includes(selectedService),
        );

  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".work-hero-meta", {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
      })
        .from(
          ".work-hero-word",
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.92,
            stagger: 0.1,
          },
          "-=0.45",
        )
        .from(
          ".work-hero-wireframe",
          {
            scale: 0.92,
            opacity: 0,
            duration: 1.15,
            ease: "power3.out",
          },
          "-=0.85",
        )
        .from(
          ".work-hero-bottom",
          {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          "-=0.65",
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    smoothScrollTo("#work-playbooks", { offset: -96 });
  };

  return (
    <div
      ref={rootRef}
      className="bg-canvas text-primary min-h-screen overflow-x-clip"
    >
      {/* WORK HERO — Editorial Geist Type + Interactive Shipping Container Wireframe */}
      <section className="relative min-h-[92svh] flex flex-col justify-between pt-28 md:pt-32 pb-14 md:pb-20 px-6 md:px-12 overflow-hidden border-b border-hairline">
        <WorkContainerWireframe className="work-hero-wireframe absolute inset-0 w-full h-full z-0" />

        <span
          aria-hidden="true"
          className="work-hero-meta hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono-data text-[10px] tracking-[0.16em] text-muted/70 whitespace-nowrap select-none pointer-events-none z-10"
        >
          06.4541° N · 03.3947° E — LAGOS
        </span>

        <div className="relative z-10 max-w-380 w-full mx-auto flex items-center justify-between">
          <span className="work-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
            ( Work · Playbooks )
          </span>
          <button
            type="button"
            onClick={handleScrollDown}
            className="work-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted hover:text-brand-red-safe transition-colors"
          >
            ( Scroll )
          </button>
        </div>

        <div className="relative z-10 max-w-380 w-full mx-auto py-12 md:py-16">
          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.85rem,9.2vw,8.6rem)] text-primary select-none">
            <span className="block overflow-hidden">
              <span className="work-hero-word block">First work</span>
            </span>
            <span className="block overflow-hidden md:pl-[12vw]">
              <span className="work-hero-word block">
                ready to ship<span className="text-[#FF0000]">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 max-w-380 w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <p className="work-hero-bottom text-base sm:text-lg text-primary/85 leading-[1.52] max-w-[44ch]">
            {BRAND_INFO.shortName} is just starting out, so we won’t fill this
            page with fake clients or made-up numbers. Below are the campaign
            playbooks we are built to run—ready for our first real partners.
          </p>

          <div className="work-hero-bottom shrink-0 self-start sm:self-end">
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

      <section
        id="work-playbooks"
        className="max-w-380 mx-auto px-6 md:px-12 pt-14 pb-10 border-b border-hairline scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="font-mono-data text-xs text-brand-red-safe">
            Playbooks &amp; formats · Ready for founding partners
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("gallery")}
              aria-label="Gallery view"
              className={`px-4 h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
                viewMode === "gallery"
                  ? "bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] border-transparent"
                  : "border-hairline-strong text-secondary hover:text-primary"
              }`}
            >
              <LayoutGrid size={14} />
              <span>Plates</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-label="Index view"
              className={`px-4 h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
                viewMode === "index"
                  ? "bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] border-transparent"
                  : "border-hairline-strong text-secondary hover:text-primary"
              }`}
            >
              <List size={14} />
              <span>Index</span>
            </button>
          </div>
        </div>

        {/* Service Filter Bar */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedService("all")}
            className={`px-4 h-9 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              selectedService === "all"
                ? "bg-[#FF0000] text-white"
                : "border border-hairline text-secondary hover:text-primary"
            }`}
          >
            All ({CAMPAIGN_PLAYBOOKS.length})
          </button>
          {SERVICES.map((srv) => (
            <button
              key={srv.slug}
              type="button"
              onClick={() => setSelectedService(srv.slug)}
              className={`px-4 h-9 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedService === srv.slug
                  ? "bg-[#FF0000] text-white"
                  : "border border-hairline text-secondary hover:text-primary"
              }`}
            >
              {srv.shortTitle}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-380 mx-auto px-6 md:px-12 py-16 md:py-24">
        {filtered.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <p className="text-lg font-medium text-primary">
              No playbooks match that filter right now.
            </p>
            <button
              type="button"
              onClick={() => setSelectedService("all")}
              className="text-sm text-brand-red-safe underline underline-offset-4"
            >
              Reset filter
            </button>
          </div>
        ) : viewMode === "gallery" ? (
          <div className="space-y-20 md:space-y-28">
            {filtered.map((pb, i) => {
              const isWide = i % 3 === 0;
              return (
                <CircleLink
                  key={pb.slug}
                  to={`/services/${pb.primaryService}`}
                  data-cursor="Explore"
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end"
                >
                  <div
                    className={`${
                      isWide
                        ? "lg:col-span-8"
                        : i % 2 === 0
                          ? "lg:col-span-7"
                          : "lg:col-span-7 lg:order-2"
                    }`}
                  >
                    <MotionImage
                      src={pb.coverImage}
                      alt={pb.coverAlt}
                      sizes={
                        isWide
                          ? "(max-width: 1024px) 92vw, 66vw"
                          : "(max-width: 1024px) 92vw, 58vw"
                      }
                      fallbackTitle={pb.title}
                      wrapperClassName={`w-full rounded-sm ${
                        isWide ? "aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                      className="w-full h-full object-cover group-hover:scale-105"
                    />
                  </div>

                  <div
                    className={`space-y-4 pb-2 border-b border-hairline ${
                      isWide
                        ? "lg:col-span-4"
                        : i % 2 === 0
                          ? "lg:col-span-5"
                          : "lg:col-span-5 lg:order-1"
                    }`}
                  >
                    <p className="font-mono-data text-xs text-muted">
                      {pb.index} · {pb.category} · {pb.timeline}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] leading-none group-hover:text-brand-red-safe transition-colors">
                      {pb.title}
                    </h2>
                    <p className="text-sm sm:text-base text-secondary leading-relaxed">
                      {pb.summary}
                    </p>
                    <div className="pt-2 flex items-center justify-between gap-4">
                      <span className="font-mono-data text-sm text-brand-red-safe">
                        {pb.deliverableHighlight}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-muted group-hover:text-[#FF0000]"
                      />
                    </div>
                  </div>
                </CircleLink>
              );
            })}
          </div>
        ) : (
          <div className="divide-y divide-hairline border-y border-hairline">
            {filtered.map((pb) => (
              <CircleLink
                key={pb.slug}
                to={`/services/${pb.primaryService}`}
                data-cursor="Explore"
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-7 transition-colors"
              >
                <span className="md:col-span-1 font-mono-data text-xs text-brand-red-safe">
                  {pb.index}
                </span>
                <span className="md:col-span-4 font-display text-2xl sm:text-3xl font-bold tracking-tight group-hover:text-brand-red-safe group-hover:translate-x-1.5 transition-all">
                  {pb.title}
                </span>
                <span className="md:col-span-2 text-sm text-secondary">
                  {pb.category}
                </span>
                <span className="md:col-span-3 text-xs font-mono-data text-muted">
                  {pb.serviceLabels.join(" · ")}
                </span>
                <span className="md:col-span-2 text-sm font-mono-data text-brand-red-safe md:text-right flex items-center md:justify-end gap-2">
                  <span>{pb.timeline}</span>
                  <ArrowUpRight size={15} />
                </span>
              </CircleLink>
            ))}
          </div>
        )}

        {/* Honest Founding Partner CTA */}
        <div className="mt-24 pt-14 border-t border-hairline flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <p className="font-mono-data text-xs text-brand-red-safe">
              Real case studies start here
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
              Want to be our first featured story?
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              Share your launch, product, or event goal. Founding partners get
              direct access to our whole team from day one.
            </p>
          </div>
          <CircleLink
            to="/contact"
            className="inline-flex items-center gap-2 px-7 h-12 rounded-full bg-[#FF0000] text-white text-sm font-medium hover:bg-[#cc0000] transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Start a brief</span>
            <ArrowUpRight size={16} />
          </CircleLink>
        </div>
      </section>
    </div>
  );
}
