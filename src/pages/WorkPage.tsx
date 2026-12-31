import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { FEATURED_CASE_STUDY, OTHER_PROJECTS } from '@/data/siteConfig';
import { PORTFOLIO_IMAGES } from '@/data/portfolioAssets';
import { CircleLink } from '@/context/RouterContext';
import { MotionImage } from '@/components/ui/MotionImage';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { WorkContainerWireframe } from '@/components/visuals/WorkContainerWireframe';
import { ClientLogosSection } from '@/components/sections/ClientLogosSection';
import { smoothScrollTo } from '@/utils/smoothScroll';

export function WorkPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.work-hero-meta', {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
      })
        .from(
          '.work-hero-word',
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.92,
            stagger: 0.1,
          },
          '-=0.45'
        )
        .from(
          '.work-hero-wireframe',
          {
            scale: 0.92,
            opacity: 0,
            duration: 1.15,
            ease: 'power3.out',
          },
          '-=0.85'
        )
        .from(
          '.work-hero-bottom',
          {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          '-=0.65'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    smoothScrollTo('#featured-case-study', { offset: -88 });
  };

  return (
    <div ref={rootRef} className="bg-canvas text-primary min-h-screen overflow-x-clip">
      {/* =================================================================
          1. WORK HERO — OUR WORK
      ================================================================== */}
      <section className="relative min-h-[92svh] flex flex-col justify-between pt-28 md:pt-32 pb-14 md:pb-20 px-6 md:px-12 overflow-hidden border-b border-hairline">
        <WorkContainerWireframe className="work-hero-wireframe absolute inset-0 w-full h-full z-0" />

        <span
          aria-hidden="true"
          className="work-hero-meta hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono-data text-[10px] tracking-[0.16em] text-muted/70 whitespace-nowrap select-none pointer-events-none z-10"
        >
          06.4541° N · 03.3947° E — LAGOS
        </span>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto flex items-center justify-between">
          <span className="work-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
            ( Our Work · Portfolio )
          </span>
          <button
            type="button"
            onClick={handleScrollDown}
            className="work-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted hover:text-brand-red-safe transition-colors"
          >
            ( Scroll ↓ )
          </button>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto py-12 md:py-16">
          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.85rem,9.2vw,8.6rem)] text-primary select-none">
            <span className="block overflow-hidden">
              <span className="work-hero-word block">The work</span>
            </span>
            <span className="block overflow-hidden md:pl-[12vw]">
              <span className="work-hero-word block">
                speaks<span className="text-[#FF0000]">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <p className="work-hero-bottom text-base sm:text-lg text-primary/85 leading-[1.52] max-w-[46ch]">
            A look at the brands, campaigns, content and projects we’ve worked on. We believe the best way to demonstrate what we do is to show you.
          </p>

          <div className="work-hero-bottom shrink-0 self-start sm:self-end">
            <MagneticButton>
              <CircleLink
                to="/contact"
                className="inline-flex items-center gap-3 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Let’s Work Together</span>
                <ArrowRight size={15} />
              </CircleLink>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. FEATURED CASE STUDY — THE ENERGY HACK PODCAST (Design Note #4)
      ================================================================== */}
      <section
        id="featured-case-study"
        className="bg-[#0B0B0A] text-[#F2F0EC] py-20 md:py-28 px-6 md:px-12 border-b border-white/12 scroll-mt-20"
      >
        <div className="max-w-[1520px] mx-auto space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
            <div className="space-y-3 max-w-3xl">
              <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-[#FF4D4D]">
                Featured Case Study · {FEATURED_CASE_STUDY.industry}
              </p>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[0.95] text-white">
                {FEATURED_CASE_STUDY.title}
                <span className="text-[#FF0000]">.</span>
              </h2>
              <p className="text-lg sm:text-xl text-white/75 leading-snug">
                Building a recognisable voice in Nigeria’s energy industry.
              </p>
            </div>

            <CircleLink
              to={`/work/${FEATURED_CASE_STUDY.slug}`}
              data-cursor="Explore"
              className="inline-flex items-center gap-2.5 px-8 h-13 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Explore the Case Study</span>
              <ArrowRight size={16} />
            </CircleLink>
          </div>

          {/* Showcase Visual Mosaic + Involvement & Results */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <CircleLink
                to={`/work/${FEATURED_CASE_STUDY.slug}`}
                data-cursor="Case Study"
                className="group block rounded-md overflow-hidden border border-white/15 bg-[#141412]"
              >
                <MotionImage
                  src={FEATURED_CASE_STUDY.heroImage}
                  alt={FEATURED_CASE_STUDY.heroAlt}
                  sizes="(max-width: 1024px) 92vw, 56vw"
                  fallbackTitle={FEATURED_CASE_STUDY.title}
                  wrapperClassName="w-full aspect-[16/11]"
                  className="w-full h-full object-cover group-hover:scale-[1.03]"
                />
              </CircleLink>

              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-md overflow-hidden border border-white/12 bg-[#141412] aspect-[4/5]">
                  <MotionImage
                    src={PORTFOLIO_IMAGES.ehYoutubeProof}
                    alt="YouTube 14,400+ subscribers proof"
                    sizes="(max-width: 1024px) 30vw, 18vw"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-md overflow-hidden border border-white/12 bg-[#141412] aspect-[4/5]">
                  <MotionImage
                    src={PORTFOLIO_IMAGES.ehPressNairametrics}
                    alt="Nairametrics press feature"
                    sizes="(max-width: 1024px) 30vw, 18vw"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-md overflow-hidden border border-white/12 bg-[#141412] aspect-[4/5]">
                  <MotionImage
                    src={PORTFOLIO_IMAGES.ehPressBusinessday}
                    alt="BusinessDay press feature"
                    sizes="(max-width: 1024px) 30vw, 18vw"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <p className="text-base text-white/75 leading-relaxed">
                {FEATURED_CASE_STUDY.summary}
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                {FEATURED_CASE_STUDY.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4.5 rounded-md bg-white/[0.04] border border-white/10 space-y-1"
                  >
                    <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#FF4D4D]">
                      {m.value}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-white">{m.label}</p>
                    <p className="text-[11px] text-white/50">{m.detail}</p>
                  </div>
                ))}
              </div>

              {/* Our Involvement */}
              <div className="space-y-3 pt-2 border-t border-white/12">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#FF4D4D]">
                  Our Involvement
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FEATURED_CASE_STUDY.involvement.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-white/80">
                      <Check size={14} className="text-[#FF4D4D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-md bg-white/[0.03] border border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono-data text-[10px] uppercase tracking-[0.12em] text-white/50">
                    Media Placements
                  </p>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {FEATURED_CASE_STUDY.mediaPlacements.join(' & ')}
                  </p>
                </div>
                <CircleLink
                  to={`/work/${FEATURED_CASE_STUDY.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono-data uppercase tracking-[0.1em] text-[#FF4D4D] hover:text-white transition-colors"
                >
                  <span>14-Photo Gallery</span>
                  <ArrowUpRight size={14} />
                </CircleLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. OTHER PROJECTS — PAID ADS, EVENT COVERAGE & BRAND CAMPAIGNS
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 py-20 md:py-28 border-b border-hairline">
        <div className="space-y-3 max-w-2xl pb-14 border-b border-hairline">
          <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
            Other Projects
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.02]">
            Campaigns, paid acquisition &amp; live event coverage<span className="text-[#FF0000]">.</span>
          </h2>
        </div>

        <div className="divide-y divide-hairline">
          {OTHER_PROJECTS.map((proj, i) => {
            const reverse = i % 2 === 1;
            return (
              <article
                key={proj.id}
                className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
              >
                <div className={`lg:col-span-7 space-y-4 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="rounded-md overflow-hidden border border-hairline bg-[#0E0E0D]">
                    <MotionImage
                      src={proj.coverImage}
                      alt={proj.coverAlt}
                      sizes="(max-width: 1024px) 92vw, 56vw"
                      fallbackTitle={proj.title}
                      wrapperClassName="w-full aspect-[16/10]"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {proj.proofImages && proj.proofImages.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {proj.proofImages.map((pf) => (
                        <figure
                          key={pf.caption}
                          className="rounded-md overflow-hidden border border-hairline bg-surface flex flex-col justify-between"
                        >
                          <div className="w-full aspect-[16/10] bg-[#0E0E0D] overflow-hidden">
                            <MotionImage
                              src={pf.image}
                              alt={pf.caption}
                              sizes="(max-width: 1024px) 90vw, 28vw"
                              wrapperClassName="w-full h-full"
                              className="w-full h-full object-contain p-2"
                            />
                          </div>
                          <figcaption className="p-3.5 text-xs text-secondary border-t border-hairline">
                            {pf.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>

                <div className={`lg:col-span-5 space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="font-mono-data text-xs uppercase tracking-[0.12em] text-brand-red-safe">
                    {proj.index} · {proj.category}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.05]">
                    {proj.title}
                  </h3>
                  <p className="text-base text-primary/90 leading-relaxed">
                    {proj.summary}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed">
                    {proj.detail}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {proj.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5 text-sm text-primary">
                        <Check size={15} className="text-brand-red-safe shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <CircleLink
                      to={`/services/${proj.primaryService}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary border-b border-hairline-strong pb-1 hover:border-[#FF0000] transition-colors"
                    >
                      <span>Explore {proj.serviceLabels[0]}</span>
                      <ArrowUpRight size={15} className="text-brand-red-safe" />
                    </CircleLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          4. BRANDS WE'VE WORKED WITH — LOGOS ONLY (Page 4 & Design Note #7)
      ================================================================== */}
      <ClientLogosSection
        eyebrow="Brands We’ve Worked With"
        heading="A selection of brands and projects from our portfolio."
        subheading="Over 25 clients supported across energy, real estate, beauty, technology, hospitality, entertainment and trade."
      />

      {/* =================================================================
          5. CLOSING — YOUR BRAND COULD BE OUR NEXT PROJECT
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 py-20 md:py-28 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-xl space-y-3">
          <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
            Start a Project
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03]">
            Your brand could be our next project<span className="text-[#FF0000]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            Tell us about your brand, campaign, podcast or event goals and let’s build an approach that delivers measurable results.
          </p>
        </div>
        <CircleLink
          to="/contact"
          className="inline-flex items-center gap-2.5 px-8 h-13 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors shrink-0 self-start md:self-auto"
        >
          <span>Let’s Work Together</span>
          <ArrowRight size={16} />
        </CircleLink>
      </section>
    </div>
  );
}
