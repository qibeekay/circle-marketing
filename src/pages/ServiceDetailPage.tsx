import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { FEATURED_CASE_STUDY, OTHER_PROJECTS, SERVICES } from '@/data/siteConfig';
import type { ServiceSlug } from '@/types/site';
import { CircleLink, useRouter } from '@/context/RouterContext';
import { MotionImage } from '@/components/ui/MotionImage';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ServicePreviewWidget } from '@/components/sections/ServicePreviewWidget';

interface ServiceDetailPageProps {
  slug: ServiceSlug;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const { navigate } = useRouter();
  const idx = SERVICES.findIndex((s) => s.slug === slug);
  const service = SERVICES[idx >= 0 ? idx : 0];
  const prevService = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(idx + 1) % SERVICES.length];

  const matchesEnergyHack = FEATURED_CASE_STUDY.serviceSlugs.includes(service.slug);
  const relatedProjects = OTHER_PROJECTS.filter((p) =>
    p.serviceSlugs.includes(service.slug)
  );

  return (
    <div className="pt-28 md:pt-36 bg-canvas text-primary overflow-x-clip">
      {/* Breadcrumb & Hero */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 pb-16">
        <CircleLink
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-mono-data uppercase tracking-[0.12em] text-muted hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>All Services</span>
        </CircleLink>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Service {service.index} / 07 · Act {service.act}
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.045em] leading-[0.94] text-balance">
              {service.title}
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-primary leading-snug max-w-xl">
              {service.headline}
            </p>
            <p className="text-base text-secondary leading-relaxed max-w-2xl">
              {service.description}
            </p>

            {/* The Objective Callout */}
            <div className="p-5 rounded-md bg-surface border-l-2 border-[#FF0000] max-w-2xl space-y-1">
              <p className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-brand-red-safe">
                The objective
              </p>
              <p className="text-sm sm:text-base font-medium text-primary leading-relaxed">
                {service.objective}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => navigate('/contact', { service: service.slug })}
                className="px-7 h-12 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors gap-2"
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={16} />
              </MagneticButton>
              <span className="text-xs font-mono-data text-muted">
                {service.typicalCadence}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MotionImage
              src={service.image}
              alt={service.imageAlt}
              fallbackTitle={service.title}
              wrapperClassName="w-full aspect-[4/3] rounded-md border border-hairline"
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 92vw, 40vw"
            />
          </div>
        </div>
      </section>

      {/* Our Work Covers + Interactive Widget */}
      <section className="bg-surface border-y border-hairline py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Our work covers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
              What we deliver for your brand.
            </h2>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-3.5 flex items-center gap-3.5 text-sm sm:text-base text-primary"
                >
                  <Check size={15} className="text-brand-red-safe shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:pl-6 space-y-6">
            <p className="font-mono-data text-xs uppercase tracking-[0.12em] text-muted">
              Interactive preview
            </p>
            <ServicePreviewWidget service={service} />
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe mb-4">
          Our Process
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] mb-12">
          Four steps from discovery to measurable execution.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {service.process.map((phase) => (
            <div
              key={phase.step}
              className="pt-6 border-t border-hairline-strong space-y-3"
            >
              <span className="font-mono-data text-xs text-brand-red-safe">
                Step {phase.step}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                {phase.title}
              </h3>
              <p className="text-sm text-secondary leading-relaxed">{phase.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Portfolio Proof */}
      {(matchesEnergyHack || relatedProjects.length > 0) && (
        <section className="bg-elevated border-t border-hairline py-16 md:py-24">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe mb-2">
                  Portfolio Proof
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em]">
                  {service.shortTitle} in practice
                </h2>
              </div>
              <CircleLink
                to="/work"
                className="inline-flex items-center gap-1.5 text-xs font-mono-data uppercase tracking-[0.12em] text-secondary hover:text-primary"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight size={14} />
              </CircleLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchesEnergyHack && (
                <CircleLink
                  to={`/work/${FEATURED_CASE_STUDY.slug}`}
                  data-cursor="Case Study"
                  className="group bg-surface rounded-md overflow-hidden border border-hairline"
                >
                  <MotionImage
                    src={FEATURED_CASE_STUDY.heroImage}
                    alt={FEATURED_CASE_STUDY.heroAlt}
                    sizes="(max-width: 1024px) 92vw, 30vw"
                    fallbackTitle={FEATURED_CASE_STUDY.title}
                    wrapperClassName="w-full aspect-[4/3]"
                    className="w-full h-full object-cover group-hover:scale-105"
                  />
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs font-mono-data text-brand-red-safe">
                      Featured Case Study · {FEATURED_CASE_STUDY.industry}
                    </p>
                    <h3 className="font-display text-xl font-bold group-hover:text-brand-red-safe transition-colors">
                      {FEATURED_CASE_STUDY.title}
                    </h3>
                    <p className="text-xs text-secondary">
                      14,400+ YouTube subscribers · 35% monthly growth
                    </p>
                  </div>
                </CircleLink>
              )}

              {relatedProjects.map((proj) => (
                <CircleLink
                  key={proj.id}
                  to="/work"
                  data-cursor="View"
                  className="group bg-surface rounded-md overflow-hidden border border-hairline"
                >
                  <MotionImage
                    src={proj.coverImage}
                    alt={proj.coverAlt}
                    sizes="(max-width: 1024px) 92vw, 30vw"
                    fallbackTitle={proj.title}
                    wrapperClassName="w-full aspect-[4/3]"
                    className="w-full h-full object-cover group-hover:scale-105"
                  />
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs font-mono-data text-muted">
                      {proj.category}
                    </p>
                    <h3 className="font-display text-xl font-bold group-hover:text-brand-red-safe transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-secondary line-clamp-2">{proj.summary}</p>
                  </div>
                </CircleLink>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Prev / Next Service Navigation */}
      <section className="border-t border-hairline bg-canvas">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-hairline">
          <CircleLink
            to={`/services/${prevService.slug}`}
            className="p-8 md:p-12 hover:bg-surface transition-colors group"
          >
            <p className="font-mono-data text-xs text-muted flex items-center gap-2">
              <ArrowLeft size={13} />
              <span>Previous service</span>
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] mt-2 group-hover:text-brand-red-safe transition-colors">
              {prevService.title}
            </p>
          </CircleLink>
          <CircleLink
            to={`/services/${nextService.slug}`}
            className="p-8 md:p-12 hover:bg-surface transition-colors text-left sm:text-right group"
          >
            <p className="font-mono-data text-xs text-muted inline-flex items-center gap-2">
              <span>Next service</span>
              <ArrowRight size={13} />
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] mt-2 group-hover:text-brand-red-safe transition-colors">
              {nextService.title}
            </p>
          </CircleLink>
        </div>
      </section>
    </div>
  );
}
