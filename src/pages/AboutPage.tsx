import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  BRAND_INFO,
  MEDIA_ASSETS,
  OFFICES,
  STUDIO_PRINCIPLES,
  STUDIO_ROLES,
} from "@/data/siteConfig";
import { CircleLink } from "@/context/RouterContext";
import { MotionImage } from "@/components/ui/MotionImage";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AboutWireframeSculpture } from "@/components/visuals/AboutWireframeSculpture";
import { HorizontalActsBand } from "@/components/sections/HorizontalActsBand";
import { smoothScrollTo } from "@/utils/smoothScroll";

gsap.registerPlugin(ScrollTrigger);

export function AboutPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".about-hero-meta", {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
      })
        .from(
          ".about-hero-word",
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.92,
            stagger: 0.1,
          },
          "-=0.45",
        )
        .from(
          ".about-hero-wireframe",
          {
            scale: 0.92,
            opacity: 0,
            duration: 1.15,
            ease: "power3.out",
          },
          "-=0.85",
        )
        .from(
          ".about-hero-bottom",
          {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          "-=0.65",
        );

      // Subtle scroll parallax scrub on the peeking studio plate
      gsap.fromTo(
        ".about-plate-img",
        { scale: 1.07, yPercent: -3 },
        {
          scale: 1,
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: "#about-studio-plate",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    smoothScrollTo("#about-studio-plate", { offset: -96 });
  };

  return (
    <div ref={rootRef} className="bg-canvas text-primary overflow-x-clip">
      {/* =================================================================
          ABOUT HERO — Editorial Monumental Geist Type + Interactive Wireframe
      ================================================================== */}
      <section className="relative min-h-[96svh] flex flex-col justify-between pt-28 md:pt-32 px-6 md:px-12 overflow-hidden">
        {/* Interactive continuous-line ink wireframe sculpture layered behind headline */}
        <AboutWireframeSculpture className="about-hero-wireframe absolute inset-0 w-full h-full z-0" />

        {/* Subtle vertical edge coordinate (desktop only) */}
        <span
          aria-hidden="true"
          className="about-hero-meta hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono-data text-[10px] tracking-[0.16em] text-muted/70 whitespace-nowrap select-none pointer-events-none z-10"
        >
          06.4541° N · 03.3947° E — LAGOS
        </span>

        {/* Top flanking micro-labels: (ABOUT) / (SCROLL) */}
        <div className="relative z-10 max-w-380 w-full mx-auto flex items-center justify-between">
          <span className="about-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
            ( About )
          </span>
          <button
            type="button"
            onClick={handleScrollDown}
            className="about-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted hover:text-brand-red-safe transition-colors"
          >
            ( Scroll )
          </button>
        </div>

        {/* Center Monumental Two-Line Offset Geist Headline */}
        <div className="relative z-10 max-w-380 w-full mx-auto py-12 md:py-16">
          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.85rem,9.2vw,8.6rem)] text-primary select-none">
            <span className="block overflow-hidden">
              <span className="about-hero-word block">A studio built on</span>
            </span>
            <span className="block overflow-hidden md:pl-[12vw]">
              <span className="about-hero-word block">
                one clear voice<span className="text-[#FF0000]">.</span>
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom Split Row: Concise Intro + Single Primary CTA + Peeking Media Frame */}
        <div className="relative z-10 max-w-380 w-full mx-auto space-y-10 md:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
            <p className="about-hero-bottom text-base sm:text-lg text-primary/85 leading-[1.52] max-w-[40ch] font-normal">
              {BRAND_INFO.shortName} started in Lagos after watching too many
              good brands lose their edge between separate agencies. Now we keep
              strategy, content, film, audio, ads, and live events under one
              roof.
            </p>

            <div className="about-hero-bottom shrink-0 self-start sm:self-end">
              <MagneticButton>
                <CircleLink
                  to="/contact"
                  className="inline-flex items-center gap-3 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Book an intro call</span>
                  <ArrowRight size={15} />
                </CircleLink>
              </MagneticButton>
            </div>
          </div>

          {/* Dark Full-Width Peeking Studio Plate right below the fold */}
          <div
            id="about-studio-plate"
            className="about-hero-bottom relative w-full h-55 sm:h-85 md:h-110 lg:h-130 rounded-t-md overflow-hidden bg-[#080808] scroll-mt-24"
          >
            <MotionImage
              src={MEDIA_ASSETS.agencyTeam}
              alt="CircleHQCompany team space inside our Lagos studio"
              fallbackTitle="CircleHQCompany Studio"
              wrapperClassName="w-full h-full"
              className="about-plate-img w-full h-full object-cover object-top will-change-transform"
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1560px) 94vw, 1520px"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-black/15 pointer-events-none" />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-white">
              <span className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-white/80">
                {BRAND_INFO.legalName}
              </span>
              <span className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-white/80">
                {BRAND_INFO.studioLocation}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Statements */}
      <section
        aria-label="Mission and Vision"
        className="max-w-380 mx-auto px-6 md:px-12 py-20 md:py-28 border-t border-hairline"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Mission Statement */}
          <article className="space-y-5 lg:pr-10 lg:border-r lg:border-hairline">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              01 · Mission statement
            </p>
            <h2 className="font-display font-bold tracking-[-0.035em] leading-[1.08] text-3xl sm:text-4xl lg:text-[2.65rem] text-primary text-balance">
              To bring strategy, content, film, audio, ads, and live events
              under one roof<span className="text-[#FF0000]">.</span>
            </h2>
            <p className="text-base text-secondary leading-relaxed max-w-[54ch]">
              We exist so growing brands get sharp, connected work without
              chasing separate agencies, repeating their story four times, or
              watching good ideas lose their edge along the way.
            </p>
          </article>

          {/* Vision Statement */}
          <article className="space-y-5 pt-10 border-t border-hairline lg:pt-0 lg:border-t-0 lg:pl-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              02 · Vision statement
            </p>
            <h2 className="font-display font-bold tracking-[-0.035em] leading-[1.08] text-3xl sm:text-4xl lg:text-[2.65rem] text-primary text-balance">
              To be the partner ambitious brands in Lagos and beyond trust to be
              seen, heard, and remembered
              <span className="text-[#FF0000]">.</span>
            </h2>
            <p className="text-base text-secondary leading-relaxed max-w-[54ch]">
              We are building a studio known for honesty, direct teamwork, and
              creative work that lasts long after the campaign ends—one real
              brand partnership at a time.
            </p>
          </article>
        </div>
      </section>

      {/* 4 Studio Principles */}
      <section className="max-w-380 mx-auto px-6 md:px-12 py-20 md:py-28 border-t border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="font-mono-data text-xs text-brand-red-safe mb-3">
              How we work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.05]">
              Four simple rules that shape every project.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {STUDIO_PRINCIPLES.map((p) => (
              <div
                key={p.index}
                className="space-y-3 border-t border-hairline pt-5"
              >
                <span className="font-mono-data text-xs text-brand-red-safe">
                  {p.index}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
                  {p.title}
                </h3>
                <p className="text-sm sm:text-base text-secondary leading-relaxed">
                  {p.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Pinned Horizontal 3-Act Method Showcase (01 / 02 / 03) */}
      <HorizontalActsBand />

      {/* Core Studio Units (Honest — zero fake team names) */}
      <section className="bg-surface border-y border-hairline py-20 md:py-28">
        <div className="max-w-380 mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-hairline">
            <div>
              <p className="font-mono-data text-xs text-brand-red-safe mb-3">
                Our team structure
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em]">
                Four connected units<span className="text-[#FF0000]">.</span>
              </h2>
            </div>
            <p className="text-xs font-mono-data text-muted">
              Based in {BRAND_INFO.studioLocation}
            </p>
          </div>

          <div className="divide-y divide-hairline">
            {STUDIO_ROLES.map((item) => (
              <div
                key={item.index}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <span className="md:col-span-1 font-mono-data text-xs text-brand-red-safe pt-1">
                  {item.index}
                </span>
                <h3 className="md:col-span-4 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {item.unit}
                </h3>
                <p className="md:col-span-4 text-sm sm:text-base text-primary font-medium leading-relaxed">
                  {item.focus}
                </p>
                <p className="md:col-span-3 text-sm text-secondary leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Office & Founding Partner CTA */}
      <section className="max-w-380 mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono-data text-xs text-brand-red-safe">
              Where to find us
            </p>
            <div className="divide-y divide-hairline border-y border-hairline">
              {OFFICES.map((office) => (
                <div key={office.city} className="py-6 space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {office.city}
                  </h3>
                  <p className="text-sm sm:text-base text-secondary">
                    {office.address}
                  </p>
                  <p className="font-mono-data text-xs text-muted">
                    {office.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-12 space-y-6 lg:pt-8">
            <p className="font-mono-data text-xs text-brand-red-safe">
              Now booking · Founding partners
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.02]">
              Ready to make your brand seen, heard and remembered
              <span className="text-[#FF0000]">?</span>
            </h2>
            <p className="text-base text-secondary leading-relaxed max-w-lg">
              We are just starting out and keeping our partner list small on
              purpose. Every founding brand gets direct access to our whole team
              from day one.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <CircleLink
                to="/contact"
                className="inline-flex items-center gap-2 px-7 h-12 rounded-full bg-[#FF0000] text-white text-sm font-medium hover:bg-[#cc0000] transition-colors"
              >
                <span>Start a brief</span>
                <ArrowUpRight size={16} />
              </CircleLink>
              <CircleLink
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary border-b border-hairline-strong pb-1 hover:border-[#FF0000] transition-colors"
              >
                <span>See all 7 services</span>
                <ArrowUpRight size={14} className="text-brand-red-safe" />
              </CircleLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
