import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '@/data/siteConfig';
import type { ServiceDefinition } from '@/types/site';
import { CircleLink, useRouter } from '@/context/RouterContext';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ServicesHumanWireframe } from '@/components/visuals/ServicesHumanWireframe';
import { ServicesDepthShowcase } from '@/components/sections/ServicesDepthShowcase';
import { ServicesProcessTimeline } from '@/components/sections/ServicesProcessTimeline';
import { smoothScrollTo } from '@/utils/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

type ActFilter = 'All' | 'See' | 'Hear' | 'Remember';

export function ServicesPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<ActFilter>('All');
  const { navigate } = useRouter();

  const visibleServices: ServiceDefinition[] =
    filter === 'All' ? SERVICES : SERVICES.filter((s) => s.act === filter);

  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.srv-hero-meta', {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
      })
        .from(
          '.srv-hero-word',
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.92,
            stagger: 0.1,
          },
          '-=0.45'
        )
        .from(
          '.srv-hero-wireframe',
          {
            scale: 0.92,
            opacity: 0,
            duration: 1.15,
            ease: 'power3.out',
          },
          '-=0.85'
        )
        .from(
          '.srv-hero-bottom',
          {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          '-=0.65'
        );

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    smoothScrollTo('#services-depth-stage');
  };

  return (
    <div ref={rootRef} className="bg-canvas text-primary overflow-x-clip">
      {/* =================================================================
          1. SERVICES HERO — WHAT WE DO
      ================================================================== */}
      <section className="relative min-h-[94svh] flex flex-col justify-between pt-28 md:pt-32 pb-14 md:pb-20 px-6 md:px-12 overflow-hidden">
        <ServicesHumanWireframe className="srv-hero-wireframe absolute inset-0 w-full h-full z-0" />

        <span
          aria-hidden="true"
          className="srv-hero-meta hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono-data text-[10px] tracking-[0.16em] text-muted/70 whitespace-nowrap select-none pointer-events-none z-10"
        >
          06.4541° N · 03.3947° E — LAGOS
        </span>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto flex items-center justify-between">
          <span className="srv-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
            ( Services · 01 — 07 )
          </span>
          <button
            type="button"
            onClick={handleScrollDown}
            className="srv-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted hover:text-brand-red-safe transition-colors"
          >
            ( Explore our services ↓ )
          </button>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto py-12 md:py-16">
          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.85rem,9.2vw,8.6rem)] text-primary select-none">
            <span className="block overflow-hidden">
              <span className="srv-hero-word block">What we do</span>
            </span>
            <span className="block overflow-hidden md:pl-[12vw]">
              <span className="srv-hero-word block">
                end to end<span className="text-[#FF0000]">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <p className="srv-hero-bottom text-base sm:text-lg text-primary/85 leading-[1.52] max-w-[46ch]">
            From strategy to execution, we provide the marketing services brands need to build visibility, reach audiences and communicate effectively.
          </p>

          <div className="srv-hero-bottom shrink-0 self-start sm:self-end">
            <MagneticButton>
              <CircleLink
                to="/contact"
                className="inline-flex items-center gap-3 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={15} />
              </CircleLink>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. DARK 3D DEPTH-ZOOM SERVICES SHOWCASE
      ================================================================== */}
      <ServicesDepthShowcase services={SERVICES} />

      {/* =================================================================
          3. DETAILED SERVICES DIRECTORY (Design Note #6 — Full detail + Objectives)
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 py-20 md:py-28 border-b border-hairline">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-hairline">
          <div className="space-y-2">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Full Service Breakdown
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.02]">
              Seven connected services<span className="text-[#FF0000]">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'See', 'Hear', 'Remember'] as ActFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 h-9 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FF0000] text-white'
                      : 'border border-hairline-strong text-secondary hover:text-primary'
                  }`}
                >
                  {tab === 'All' ? 'All seven' : `Act · ${tab}`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-hairline border-b border-hairline">
          {visibleServices.map((srv) => (
            <article
              key={srv.slug}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start group"
            >
              <div className="lg:col-span-1 font-mono-data text-sm font-semibold text-brand-red-safe pt-1">
                {srv.index}
              </div>

              <div className="lg:col-span-4 space-y-3">
                <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.05]">
                  <CircleLink
                    to={`/services/${srv.slug}`}
                    className="group-hover:text-brand-red-safe transition-colors"
                  >
                    {srv.title}
                  </CircleLink>
                </h3>
                <p className="text-base sm:text-lg font-medium text-primary leading-snug">
                  {srv.headline}
                </p>
                <p className="text-sm sm:text-base text-secondary leading-relaxed">
                  {srv.description}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <CircleLink
                    to={`/services/${srv.slug}`}
                    data-cursor="Open"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary border-b border-hairline-strong pb-0.5 hover:border-[#FF0000] transition-colors"
                  >
                    <span>Interactive overview</span>
                    <ArrowUpRight size={14} className="text-brand-red-safe" />
                  </CircleLink>

                  <button
                    type="button"
                    onClick={() => navigate('/contact', { service: srv.slug })}
                    className="px-4 h-9 rounded-full bg-surface border border-hairline-strong text-xs font-medium text-primary hover:border-[#FF0000] transition-colors"
                  >
                    Enquire about {srv.shortTitle}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6 lg:pl-6">
                <div>
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted mb-3">
                    Our work covers:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {srv.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-primary">
                        <Check size={14} className="text-brand-red-safe shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* The Objective Box */}
                <div className="p-5 rounded-md bg-surface border-l-2 border-[#FF0000] space-y-1">
                  <p className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-brand-red-safe">
                    The objective
                  </p>
                  <p className="text-sm sm:text-base font-medium text-primary leading-relaxed">
                    {srv.objective}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =================================================================
          4. SCROLL-LIT PROCESS TIMELINE
      ================================================================== */}
      <ServicesProcessTimeline />

      {/* =================================================================
          5. SERVICES CTA — HAVE A PROJECT IN MIND?
      ================================================================== */}
      <section className="bg-surface py-24 md:py-28 px-6 md:px-12">
        <div className="max-w-[1520px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Services Enquiry
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03]">
              Have a project in mind<span className="text-[#FF0000]">?</span>
            </h2>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              Tell us what you’re working on and what you want to achieve. We’ll help you identify the right approach.
            </p>
          </div>

          <CircleLink
            to="/contact"
            className="inline-flex items-center gap-2.5 px-8 h-13 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>Discuss Your Project</span>
            <ArrowRight size={16} />
          </CircleLink>
        </div>
      </section>
    </div>
  );
}
