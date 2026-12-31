import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  BRAND_INFO,
  INDUSTRIES_SERVED,
  STUDIO_PRINCIPLES,
  STUDIO_ROLES,
} from "@/data/siteConfig";
import { PORTFOLIO_IMAGES } from "@/data/portfolioAssets";
import { CircleLink } from "@/context/RouterContext";
import { MotionImage } from "@/components/ui/MotionImage";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AboutWireframeSculpture } from "@/components/visuals/AboutWireframeSculpture";
import { HorizontalActsBand } from "@/components/sections/HorizontalActsBand";
import { ClientLogosSection } from "@/components/sections/ClientLogosSection";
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
          1. ABOUT HERO — ABOUT CIRCLE HQ MARKETING
      ================================================================== */}
      <section className="relative min-h-[96svh] flex flex-col justify-between pt-28 md:pt-32 px-6 md:px-12 overflow-hidden">
        <AboutWireframeSculpture className="about-hero-wireframe absolute inset-0 w-full h-full z-0" />

        <span
          aria-hidden="true"
          className="about-hero-meta hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono-data text-[10px] tracking-[0.16em] text-muted/70 whitespace-nowrap select-none pointer-events-none z-10"
        >
          06.4541° N · 03.3947° E — LAGOS
        </span>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto flex items-center justify-between">
          <span className="about-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
            ( About {BRAND_INFO.shortName} )
          </span>
          <button
            type="button"
            onClick={handleScrollDown}
            className="about-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted hover:text-brand-red-safe transition-colors"
          >
            ( Scroll )
          </button>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto py-12 md:py-16">
          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.65rem,8.8vw,8.2rem)] text-primary select-none">
            <span className="block overflow-hidden">
              <span className="about-hero-word block">Well-rounded</span>
            </span>
            <span className="block overflow-hidden md:pl-[10vw]">
              <span className="about-hero-word block">
                marketing<span className="text-[#FF0000]">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto space-y-10 md:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
            <p className="about-hero-bottom text-base sm:text-lg text-primary/85 leading-[1.55] max-w-[52ch] font-normal">
              Good marketing takes more than good ideas. It takes strategy,
              creativity, execution and an understanding of the people you’re
              trying to reach. {BRAND_INFO.shortName} brings these elements
              together to help brands build their presence, communicate their
              value and connect with their audiences.
            </p>

            <div className="about-hero-bottom shrink-0 self-start sm:self-end">
              <MagneticButton>
                <CircleLink
                  to="/contact"
                  className="inline-flex items-center gap-3 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Work With Us</span>
                  <ArrowRight size={15} />
                </CircleLink>
              </MagneticButton>
            </div>
          </div>

          {/* Real Portfolio Photograph Plate */}
          <div
            id="about-studio-plate"
            className="about-hero-bottom relative w-full h-[240px] sm:h-[360px] md:h-[460px] lg:h-[540px] rounded-t-md overflow-hidden bg-[#080808] scroll-mt-24"
          >
            <MotionImage
              src={PORTFOLIO_IMAGES.ehSeasonWrapTeam}
              alt="Circle HQ Marketing community and client event production in Lagos"
              fallbackTitle={BRAND_INFO.shortName}
              wrapperClassName="w-full h-full"
              className="about-plate-img w-full h-full object-cover object-center will-change-transform"
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1560px) 94vw, 1520px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15 pointer-events-none" />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-white">
              <span className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-white/85">
                {BRAND_INFO.shortName} · Founded by {BRAND_INFO.founder}
              </span>
              <span className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-white/85">
                {BRAND_INFO.studioLocation}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. WHO WE ARE (Page 4)
      ================================================================== */}
      <section
        aria-label="Who We Are"
        className="max-w-380 mx-auto px-6 md:px-12 py-20 md:py-28 border-t border-hairline"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Who We Are
            </p>
            <h2 className="font-display font-bold tracking-[-0.035em] leading-[1.06] text-3xl sm:text-4xl lg:text-5xl text-primary text-balance">
              Founded by Flora Nnamaka to help ambitious businesses grow
              <span className="text-[#FF0000]">.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base sm:text-lg text-secondary leading-[1.68]">
              <p>
                <strong className="text-primary font-semibold">
                  {BRAND_INFO.legalName}
                </strong>{" "}
                is a marketing and business growth company founded by{" "}
                <strong className="text-primary font-semibold">
                  {BRAND_INFO.founder}
                </strong>
                , a marketer and strategist with over six years of experience
                helping businesses build their brands, strengthen their digital
                presence and acquire customers.
              </p>
              <p>
                Our experience spans energy, technology, hospitality, beauty,
                real estate and importation. From developing strategies and
                creating content to managing social media, executing advertising
                campaigns, positioning brands and producing media, we bring
                together the skills required to help businesses grow.
              </p>
              <p>
                At Circle HQ, we combine strategic thinking, creativity,
                data-driven marketing and emerging technology to deliver
                practical solutions that deliver the results you desire.
              </p>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-hairline">
              <div>
                <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-brand-red-safe">
                  6+ yrs
                </p>
                <p className="text-xs text-muted mt-1">Strategic leadership</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-primary">
                  25+
                </p>
                <p className="text-xs text-muted mt-1">
                  Brands &amp; clients served
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-primary">
                  9+
                </p>
                <p className="text-xs text-muted mt-1">Industries covered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. WHAT WE BELIEVE — 4 CORE BELIEFS (Pages 4–5)
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 py-20 md:py-28 border-t border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              What We Believe
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.05]">
              Marketing that delivers on its promise.
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              Every brand has a goal. Our job is to produce the results that
              achieve that goal.
            </p>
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

      {/* =================================================================
          4. OUR APPROACH (Page 5) + 3-ACT METHOD + CAPABILITY UNITS
      ================================================================== */}
      <section
        aria-label="Our Approach"
        className="max-w-[1520px] mx-auto px-6 md:px-12 py-20 md:py-28 border-t border-hairline"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Our Approach
            </p>
            <h2 className="font-display font-bold tracking-[-0.035em] leading-[1.06] text-3xl sm:text-4xl lg:text-5xl text-primary text-balance">
              Well-rounded marketing, that delivers results
              <span className="text-[#FF0000]">.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-secondary leading-[1.68]">
            <p>
              We bring together marketing strategy, content development,
              advertising, production and event promotion.
            </p>
            <p>
              This allows us to approach projects with a broader understanding
              of what a brand needs, rather than treating every marketing
              activity as an isolated task.
            </p>
            <p>
              Whether you need ongoing marketing support, a specific campaign or
              production for a project, we can build an approach around your
              objectives.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Pinned Horizontal 3-Act Method Showcase */}
      <HorizontalActsBand />

      {/* =================================================================
          4. FOUR CONNECTED CAPABILITY UNITS
      ================================================================== */}
      <section className="bg-surface border-b border-hairline py-20 md:py-28">
        <div className="max-w-[1520px] mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-hairline">
            <div>
              <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe mb-3">
                How We Operate
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em]">
                Four connected disciplines
                <span className="text-[#FF0000]">.</span>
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
                <h3 className="md:col-span-4 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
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

      {/* =================================================================
          5. INDUSTRIES WE SERVE — ARCHITECTURAL HAIRLINE LEDGER
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 py-20 md:py-28 border-b border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              More Than One Industry · 01 — 0{INDUSTRIES_SERVED.length}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.02] text-primary text-balance">
              Different industries. One standard of work
              <span className="text-[#FF0000]">.</span>
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-md">
              We’ve worked with more than 25 clients across different sectors,
              adapting our strategy, voice and channel mix to the realities of
              each market.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-hairline grid grid-cols-1 sm:grid-cols-3">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <div
                key={ind}
                className={`group py-5 px-4 border-b border-hairline flex items-baseline justify-between gap-3 transition-colors hover:bg-surface/70 ${
                  idx % 3 !== 2 ? "sm:border-r" : ""
                }`}
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-mono-data text-[11px] text-brand-red-safe shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-primary group-hover:text-brand-red-safe transition-colors">
                    {ind}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-[#FF0000] transition-colors shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientLogosSection />

      {/* =================================================================
          6. CLOSING — LET'S BUILD SOMETHING WORTH REMEMBERING
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Location &amp; Contact
            </p>
            <div className="border-y border-hairline py-6 space-y-3">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
                {BRAND_INFO.studioLocation}
              </h3>
              <p className="text-sm sm:text-base text-secondary">
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-brand-red-safe transition-colors"
                >
                  {BRAND_INFO.email}
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {BRAND_INFO.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-data text-xs uppercase tracking-[0.1em] text-muted hover:text-brand-red-safe transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12 space-y-6 lg:pt-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              {BRAND_INFO.tagline}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.02]">
              Let’s build something worth remembering
              <span className="text-[#FF0000]">.</span>
            </h2>
            <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-xl">
              If you’re looking for a marketing partner who understands both the
              creative and strategic sides of marketing, we’d like to hear from
              you.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <CircleLink
                to="/contact"
                className="inline-flex items-center gap-2 px-8 h-12 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors"
              >
                <span>Work With Us</span>
                <ArrowRight size={16} />
              </CircleLink>
              <CircleLink
                to="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary border-b border-hairline-strong pb-1 hover:border-[#FF0000] transition-colors"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight size={14} className="text-brand-red-safe" />
              </CircleLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
