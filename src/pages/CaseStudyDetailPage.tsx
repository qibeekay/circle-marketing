import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CASE_STUDIES, FEATURED_CASE_STUDY } from '@/data/siteConfig';
import { CLIENT_LOGOS } from '@/data/portfolioAssets';
import type { CaseStudyGalleryItem } from '@/types/site';
import { CircleLink, useRouter } from '@/context/RouterContext';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { MotionImage } from '@/components/ui/MotionImage';

interface CaseStudyDetailPageProps {
  slug: string;
}

const GALLERY_FILTERS: (
  | 'All'
  | CaseStudyGalleryItem['category']
)[] = [
  'All',
  'Podcast & Studio',
  'Social & Platform Growth',
  'Industry Events & Speaking',
  'Publication Features',
];

export function CaseStudyDetailPage({ slug }: CaseStudyDetailPageProps) {
  const { navigate } = useRouter();
  const study =
    CASE_STUDIES.find((cs) => cs.slug === slug) ?? FEATURED_CASE_STUDY;
  const energyHackLogo = CLIENT_LOGOS.find((l) => l.id === 'energy-hack');

  const [galleryFilter, setGalleryFilter] = useState<
    'All' | CaseStudyGalleryItem['category']
  >('All');

  const visibleGallery =
    galleryFilter === 'All'
      ? study.gallery
      : study.gallery.filter((g) => g.category === galleryFilter);

  return (
    <div className="pt-28 md:pt-36 bg-canvas text-primary overflow-x-clip">
      {/* =================================================================
          1. HERO — THE ENERGY HACK PODCAST
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 pb-14">
        <CircleLink
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-mono-data uppercase tracking-[0.12em] text-muted hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to Our Work</span>
        </CircleLink>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
                Featured Case Study · {study.industry}
              </span>
              <span className="text-muted text-xs">·</span>
              <span className="font-mono-data text-xs text-muted">
                {study.location}
              </span>
            </div>

            <h1 className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.9] text-4xl sm:text-6xl lg:text-7xl text-primary">
              {study.title}
              <span className="text-[#FF0000]">.</span>
            </h1>

            <p className="text-lg sm:text-2xl font-medium text-secondary max-w-2xl leading-snug">
              {study.tagline}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            {energyHackLogo && (
              <div className="inline-flex items-center gap-5 pl-6 border-l border-hairline-strong py-2">
                <div className="space-y-0.5 text-right hidden sm:block">
                  <p className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-muted">
                    Client Partner
                  </p>
                  <p className="font-display text-xs font-bold tracking-[-0.01em] text-primary">
                    {energyHackLogo.name}
                  </p>
                </div>
                <picture>
                  <source type="image/webp" srcSet={energyHackLogo.webpSrc} />
                  <img
                    src={energyHackLogo.pngSrc}
                    alt={energyHackLogo.name}
                    className="h-12 sm:h-14 w-auto object-contain"
                  />
                </picture>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hero Photograph + Key Metrics Band */}
      <section className="max-w-[1520px] mx-auto px-6 md:px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 rounded-md overflow-hidden border border-hairline bg-[#0D0D0C]">
            <MotionImage
              src={study.heroImage}
              alt={study.heroAlt}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 92vw, 62vw"
              fallbackTitle={study.title}
              wrapperClassName="w-full h-full min-h-[300px] sm:min-h-[440px]"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Dark Obsidian Results Snapshot Card */}
          <div className="lg:col-span-4 rounded-md bg-[#0B0B0A] text-[#F2F0EC] p-7 sm:p-9 border border-white/10 flex flex-col justify-between space-y-8">
            <div className="space-y-2">
              <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#FF4D4D]">
                Key Results Delivered
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                Positioned from a new industry entrant into a recognised oil &amp; gas media voice.
              </p>
            </div>

            <div className="divide-y divide-white/12 border-y border-white/12">
              {study.metrics.map((m) => (
                <div key={m.label} className="py-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-white">{m.label}</p>
                    <p className="text-[11px] text-white/50">{m.detail}</p>
                  </div>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#FF4D4D] shrink-0">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <p className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-white/45">
                Featured in national media
              </p>
              <p className="text-sm font-semibold text-white">
                {study.mediaPlacements.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. THE CHALLENGE & OUR INVOLVEMENT
      ================================================================== */}
      <section className="bg-surface border-y border-hairline py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              01 · The Challenge
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] leading-[1.05] text-primary text-balance">
              Establishing credibility and audience growth in a specialised energy sector.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-secondary leading-[1.68]">
              {study.challenge.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-hairline space-y-5">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Our Involvement
            </p>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {study.involvement.map((item) => (
                <li key={item} className="py-3.5 flex items-center gap-3 text-sm sm:text-base text-primary">
                  <span className="w-5 h-5 rounded-full bg-[#FF0000]/12 text-brand-red-safe flex items-center justify-center shrink-0">
                    <Check size={12} strokeWidth={2.75} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. THE STRATEGY (5 PILLARS)
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto py-20 md:py-28 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-3xl space-y-4 mb-14">
          <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
            02 · The Strategy
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03]">
            Visibility, audience growth, industry relevance and consistent engagement.
          </h2>
          <p className="text-base sm:text-lg text-secondary leading-relaxed">
            {study.strategyIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {study.strategyPillars.map((pillar, idx) => (
            <article
              key={pillar.title}
              className="p-6 rounded-md bg-surface border border-hairline space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="font-mono-data text-xs text-brand-red-safe">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-primary">
                  {pillar.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =================================================================
          4. THE RESULTS — OUTCOMES BEYOND FOLLOWER COUNTS
      ================================================================== */}
      <section className="bg-[#0B0B0A] text-[#F2F0EC] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1520px] mx-auto space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/12">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-[#FF4D4D]">
                03 · The Results
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03] text-white">
                Measurable audience growth and real industry authority.
              </h2>
            </div>
            <p className="text-sm text-white/60 max-w-sm leading-relaxed">
              Sustaining an average monthly growth rate of 35% while opening doors to national press and flagship speaking stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {study.resultHighlights.map((item, idx) => (
              <div
                key={item.title}
                className="p-7 sm:p-8 rounded-md bg-white/[0.03] border border-white/10 space-y-3"
              >
                <span className="font-mono-data text-xs text-[#FF4D4D]">
                  Outcome 0{idx + 1}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          5. OUR WORK IN PICTURES — REAL PORTFOLIO GALLERY
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto py-20 md:py-28 px-6 md:px-12 border-b border-hairline">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-hairline">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              04 · Our Work in Pictures
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03]">
              Episodes, social growth, press &amp; industry stages.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_FILTERS.map((cat) => {
              const active = galleryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`px-4 h-9 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#FF0000] text-white'
                      : 'border border-hairline-strong text-secondary hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleGallery.map((item) => (
            <figure
              key={item.id}
              className={`group rounded-md overflow-hidden border border-hairline bg-surface flex flex-col justify-between ${
                item.aspect === 'wide' ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`w-full overflow-hidden bg-[#0E0E0D] ${
                  item.aspect === 'wide'
                    ? 'aspect-[16/10]'
                    : item.aspect === 'portrait'
                      ? 'aspect-[4/5]'
                      : 'aspect-[4/3]'
                }`}
              >
                <MotionImage
                  src={item.image}
                  alt={item.title}
                  sizes={
                    item.aspect === 'wide'
                      ? '(max-width: 1024px) 92vw, 62vw'
                      : '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw'
                  }
                  fallbackTitle={item.title}
                  wrapperClassName="w-full h-full"
                  className={`w-full h-full ${
                    item.category === 'Social & Platform Growth' ||
                    item.category === 'Publication Features'
                      ? 'object-contain bg-[#0E0E0D] p-2'
                      : 'object-cover'
                  } group-hover:scale-[1.02]`}
                />
              </div>

              <figcaption className="p-5 space-y-1.5 border-t border-hairline">
                <span className="font-mono-data text-[10px] uppercase tracking-[0.12em] text-brand-red-safe">
                  {item.category}
                </span>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-primary">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* =================================================================
          6. CLOSING CTA — GOOD CONTENT DESERVES AN AUDIENCE
      ================================================================== */}
      <section className="max-w-[1520px] mx-auto py-20 md:py-28 px-6 md:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="space-y-4 max-w-2xl">
          <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
            Podcast Production &amp; Promotion
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03]">
            Good content deserves an audience. We help build one.
          </h2>
          <p className="text-base sm:text-lg text-secondary leading-relaxed">
            Interested in developing or growing a podcast, media brand or campaign? Let’s talk about what you’re building.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <MagneticButton
            onClick={() => navigate('/contact', { service: 'podcast-production' })}
            className="px-8 h-13 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors gap-2"
          >
            <span>Let’s Talk</span>
            <ArrowRight size={16} />
          </MagneticButton>
          <CircleLink
            to="/services/podcast-production"
            className="inline-flex items-center gap-1.5 px-6 h-13 rounded-full border border-hairline-strong text-sm font-medium text-primary hover:border-[#FF0000] transition-colors"
          >
            <span>Podcast Service Details</span>
            <ArrowUpRight size={15} />
          </CircleLink>
        </div>
      </section>
    </div>
  );
}
