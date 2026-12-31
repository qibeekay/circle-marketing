import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  BRAND_INFO,
  FEATURED_CASE_STUDY,
  INDUSTRIES_SERVED,
  OTHER_PROJECTS,
  SERVICES,
  STUDIO_PRINCIPLES,
} from '@/data/siteConfig';
import { PORTFOLIO_IMAGES } from '@/data/portfolioAssets';
import type { ImageSource } from '@/types/site';
import { KineticRingCanvas } from '@/components/visuals/KineticRingCanvas';
import { FilmstripCarousel, type FilmstripItem } from '@/components/sections/FilmstripCarousel';
import { ClientLogosSection } from '@/components/sections/ClientLogosSection';
import { CircleLink, useRouter } from '@/context/RouterContext';
import { MotionImage } from '@/components/ui/MotionImage';
import { ScatteredStatement } from '@/components/sections/ScatteredStatement';
import { LiveLagosClock } from '@/components/ui/LiveLagosClock';
import { FluidHeroWordmark } from '@/components/visuals/FluidHeroWordmark';
import { ProcessRollerSection } from '@/components/sections/ProcessRollerSection';
import { smoothScrollTo } from '@/utils/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const HERO_DECK = [
  {
    src: PORTFOLIO_IMAGES.ehStudioSession,
    alt: 'The Energy Hack Podcast studio recording session managed by Circle HQ Marketing',
    label: 'Podcast & Media',
    serviceSlug: 'podcast-production',
    href: '/work/the-energy-hack-podcast',
    index: '01',
    caption: 'Grew The Energy Hack Podcast to 14,400+ YouTube subscribers & ~10k views/episode.',
    rotate: -2.5,
  },
  {
    src: PORTFOLIO_IMAGES.ehInstagramGrowth,
    alt: 'Instagram +303% first-month follower growth for The Energy Hack Podcast',
    label: 'Social Media Growth',
    serviceSlug: 'social-media-management',
    href: '/services/social-media-management',
    index: '02',
    caption: '+303% Instagram follower surge in month one, scaling to nearly 8,000 followers.',
    rotate: 6.5,
  },
  {
    src: PORTFOLIO_IMAGES.paidAdsDashboard,
    alt: 'Meta Ads Manager lead generation campaign dashboard',
    label: 'Paid Advertising',
    serviceSlug: 'media-buying',
    href: '/services/media-buying',
    index: '03',
    caption: 'Targeted Meta, Google, LinkedIn & YouTube ad campaigns driving qualified leads.',
    rotate: -7.5,
  },
  {
    src: PORTFOLIO_IMAGES.ehConferencePanel,
    alt: 'Energy Sustainability Conference panel session and live event coverage',
    label: 'Events & Coverage',
    serviceSlug: 'event-coverage',
    href: '/services/event-coverage',
    index: '04',
    caption: 'Conference photography, videography, live updates and post-event highlight content.',
    rotate: 4.0,
  },
  {
    src: PORTFOLIO_IMAGES.ehPressNairametrics,
    alt: 'Nairametrics national publication feature for The Energy Hack Podcast',
    label: 'PR & Positioning',
    serviceSlug: 'branding-and-strategy',
    href: '/work/the-energy-hack-podcast',
    index: '05',
    caption: 'Thought-leadership positioning and media placements in Nairametrics & BusinessDay.',
    rotate: -4.0,
  },
];

interface ObsidianPortfolioRow {
  id: string;
  index: string;
  title: string;
  servicesLabel: string;
  highlight: string;
  subDetail: string;
  href: string;
  coverImage: ImageSource;
  coverAlt: string;
  badge?: string;
}

const OBSIDIAN_PORTFOLIO_ROWS: ObsidianPortfolioRow[] = [
  {
    id: FEATURED_CASE_STUDY.slug,
    index: '01',
    title: FEATURED_CASE_STUDY.title,
    servicesLabel: FEATURED_CASE_STUDY.serviceLabels.join(' / '),
    highlight: '14,400+ YouTube · +303% IG',
    subDetail: 'Featured Case Study · Energy & Media',
    href: `/work/${FEATURED_CASE_STUDY.slug}`,
    coverImage: FEATURED_CASE_STUDY.heroImage,
    coverAlt: FEATURED_CASE_STUDY.heroAlt,
    badge: 'Featured Project',
  },
  ...OTHER_PROJECTS.map((proj) => ({
    id: proj.id,
    index: proj.index,
    title: proj.title,
    servicesLabel: proj.serviceLabels.join(' / '),
    highlight:
      proj.id === 'proj-paid-ads'
        ? '81 Meta Leads · ₦1,132 CPL'
        : proj.id === 'proj-event-coverage'
          ? 'Live Panels, Dinners & Recaps'
          : '25+ Brands · 9+ Industries',
    subDetail: proj.category,
    href: '/work',
    coverImage: proj.coverImage,
    coverAlt: proj.coverAlt,
  })),
];

export function HomePage() {
  const { navigate } = useRouter();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const heroAnchorRef = useRef<HTMLButtonElement | null>(null);
  const floatPreviewRef = useRef<HTMLDivElement | null>(null);
  const stripSectionRef = useRef<HTMLElement | null>(null);
  const cardsLandedRef = useRef<boolean>(false);

  const [cardsLanded, setCardsLanded] = useState(false);
  const [hoveredWorkIdx, setHoveredWorkIdx] = useState<number | null>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const handleDropToStrip = () => {
    const strip = stripSectionRef.current;
    if (!strip) return;
    smoothScrollTo(strip);
  };

  // GSAP cursor-following preview inside the dark Obsidian Featured Work stage
  useEffect(() => {
    const preview = floatPreviewRef.current;
    if (!preview) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    const xTo = gsap.quickTo(preview, 'x', {
      duration: 0.36,
      ease: 'power3.out',
    });
    const yTo = gsap.quickTo(preview, 'y', {
      duration: 0.36,
      ease: 'power3.out',
    });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 140);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const revealTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      revealTl
        .fromTo(
          '.hero-curtain',
          { scaleY: 1 },
          {
            scaleY: 0,
            duration: 0.85,
            ease: 'power4.inOut',
            transformOrigin: 'top center',
            onComplete: () => {
              gsap.set('.hero-curtain', { display: 'none' });
            },
          }
        )
        .fromTo(
          '.hero-word-reveal',
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95 },
          '-=0.45'
        )
        .fromTo(
          '.hero-ring-reveal',
          { scale: 0.72, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.05, ease: 'power3.out' },
          '-=0.72'
        )
        .fromTo(
          '.hero-meta-reveal',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
          '-=0.72'
        );

      const stage = heroStageRef.current;
      const anchor = heroAnchorRef.current;
      const stripSection = stripSectionRef.current;
      const stripTrack = rootRef.current?.querySelector<HTMLElement>('.horiz-strip-track');
      const stripProgress = rootRef.current?.querySelector<HTMLElement>('.horiz-strip-progress');
      const cardFrames = rootRef.current
        ? Array.from(rootRef.current.querySelectorAll<HTMLElement>('.morph-card-frame'))
        : [];
      const cardMetas = rootRef.current
        ? Array.from(rootRef.current.querySelectorAll<HTMLElement>('.strip-card-meta'))
        : [];
      const stripHeader = rootRef.current?.querySelector<HTMLElement>('.strip-section-header');
      const heroCue = rootRef.current?.querySelector<HTMLElement>('.hero-deck-cue');

      if (stage && anchor && stripSection && cardFrames.length > 0) {
        let cachedDeltas = cardFrames.map(() => ({ x: 0, y: 0, scale: 1 }));
        const computeDeltas = () => {
          const prevTrackTransform = stripTrack ? stripTrack.style.transform : '';
          if (stripTrack) stripTrack.style.transform = 'none';
          const prevScrollLeft = stripTrack ? stripTrack.scrollLeft : 0;
          if (stripTrack) stripTrack.scrollLeft = 0;

          const anchorRect = anchor.getBoundingClientRect();
          const prevTransforms = cardFrames.map((el) => el.style.transform);
          cardFrames.forEach((el) => {
            el.style.transform = 'none';
          });

          cachedDeltas = cardFrames.map((el, i) => {
            const rect = el.getBoundingClientRect();
            const shiftX = (i - 2) * 12;
            const shiftY = Math.abs(i - 2) * 6;
            return {
              x: anchorRect.left + anchorRect.width / 2 - (rect.left + rect.width / 2) + shiftX,
              y: anchorRect.top + anchorRect.height / 2 - (rect.top + rect.height / 2) + shiftY,
              scale: rect.width > 0 ? (anchorRect.width / rect.width) * (1 - i * 0.032) : 1,
            };
          });

          cardFrames.forEach((el, i) => {
            el.style.transform = prevTransforms[i];
          });
          if (stripTrack) {
            stripTrack.scrollLeft = prevScrollLeft;
            stripTrack.style.transform = prevTrackTransform;
          }
        };

        computeDeltas();

        if (cardMetas.length > 0) gsap.set(cardMetas, { opacity: 0, y: 18 });
        if (stripHeader) gsap.set(stripHeader, { opacity: 0, y: 24 });

        const fallTl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            endTrigger: stripSection,
            end: 'top top',
            scrub: 0.45,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              computeDeltas();
            },
            onUpdate: (self) => {
              const landed = self.progress > 0.78;
              anchor.style.pointerEvents = self.progress < 0.35 ? 'auto' : 'none';
              if (landed !== cardsLandedRef.current) {
                cardsLandedRef.current = landed;
                setCardsLanded(landed);
              }
            },
          },
        });

        cardFrames.forEach((frame, i) => {
          const cardCfg = HERO_DECK[i];
          fallTl.fromTo(
            frame,
            {
              x: () => cachedDeltas[i]?.x ?? 0,
              y: () => cachedDeltas[i]?.y ?? 0,
              scale: () => cachedDeltas[i]?.scale ?? 1,
              rotation: cardCfg.rotate,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              ease: 'power2.inOut',
              duration: 0.85,
            },
            i * 0.032
          );
        });

        if (heroCue) {
          fallTl.to(heroCue, { opacity: 0, y: -12, duration: 0.22, ease: 'power1.out' }, 0);
        }
        if (stripHeader) {
          fallTl.to(stripHeader, { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }, 0.55);
        }
        if (cardMetas.length > 0) {
          fallTl.to(
            cardMetas,
            { opacity: 1, y: 0, duration: 0.36, stagger: 0.03, ease: 'power2.out' },
            0.58
          );
        }
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (stripSection && stripTrack) {
          const getShift = () => Math.min(0, -(stripTrack.scrollWidth - window.innerWidth + 96));
          gsap.to(stripTrack, {
            x: getShift,
            ease: 'none',
            scrollTrigger: {
              trigger: stripSection,
              start: 'top top',
              end: () => `+=${Math.max(1000, stripTrack.scrollWidth * 0.8)}`,
              pin: true,
              scrub: 0.52,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              fastScrollEnd: true,
              onUpdate: (self) => {
                if (stripProgress) {
                  stripProgress.style.transform = `scaleX(${self.progress.toFixed(4)})`;
                }
              },
            },
          });
        }
      });

      // Scroll-driven dark obsidian expanding circle wipe
      const wipeWrap = rootRef.current?.querySelector('.red-wipe-wrap');
      const wipeDot = rootRef.current?.querySelector('.red-wipe-dot');
      const wipeText = rootRef.current?.querySelector('.red-wipe-text');
      const wipeMedia = rootRef.current
        ? Array.from(rootRef.current.querySelectorAll<HTMLElement>('.dark-wipe-media'))
        : [];
      if (wipeWrap && wipeDot && wipeText) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wipeWrap,
            start: 'top top',
            end: '+=115%',
            pin: true,
            scrub: 0.48,
            anticipatePin: 1,
            fastScrollEnd: true,
          },
        });
        tl.fromTo(
          wipeDot,
          { scale: 0.04 },
          { scale: 2.35, ease: 'power2.inOut', duration: 1 }
        );
        if (wipeMedia.length > 0) {
          tl.fromTo(
            wipeMedia,
            { scale: 1.18, opacity: 0, y: 36 },
            { scale: 1, opacity: 1, y: 0, stagger: 0.08, ease: 'power3.out', duration: 0.6 },
            '-=0.58'
          );
        }
        tl.fromTo(
          wipeText,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, ease: 'power3.out', duration: 0.45 },
          '-=0.42'
        );
      }

      gsap.utils.toArray<HTMLElement>('.discipline-step').forEach((step, idx) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveServiceIdx(idx),
          onEnterBack: () => setActiveServiceIdx(idx),
        });
      });

      gsap.utils.toArray<HTMLElement>('.mono-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const currentService = SERVICES[activeServiceIdx] ?? SERVICES[0];
  const hoveredRow = hoveredWorkIdx !== null ? OBSIDIAN_PORTFOLIO_ROWS[hoveredWorkIdx] : null;

  const portfolioFilmstrip: FilmstripItem[] = [
    {
      id: 'fs-eh-studio',
      index: '01',
      eyebrow: 'Featured Case Study · Energy & Media',
      title: 'The Energy Hack Podcast',
      subtitle: '14,400+ YouTube subscribers · ~10,000 views per episode',
      image: PORTFOLIO_IMAGES.ehStudioSession,
      imageAlt: 'The Energy Hack Podcast studio recording session',
      href: '/work/the-energy-hack-podcast',
      ctaLabel: 'View Case Study',
    },
    {
      id: 'fs-eh-ig',
      index: '02',
      eyebrow: 'Social Media Management',
      title: '+303% Month-One Growth',
      subtitle: 'Grown to ~8,000 Instagram & 2,000+ LinkedIn followers',
      image: PORTFOLIO_IMAGES.ehInstagramGrowth,
      imageAlt: 'Instagram growth analytics for The Energy Hack Podcast',
      href: '/work/the-energy-hack-podcast',
      ctaLabel: 'View Case Study',
    },
    {
      id: 'fs-press',
      index: '03',
      eyebrow: 'Outbound PR & Thought Leadership',
      title: 'Nairametrics & BusinessDay',
      subtitle: 'National publication features & industry speaking invitations',
      image: PORTFOLIO_IMAGES.ehPressBusinessday,
      imageAlt: 'BusinessDay publication feature for The Energy Hack Podcast',
      href: '/work/the-energy-hack-podcast',
      ctaLabel: 'View Case Study',
    },
    {
      id: 'fs-paid-ads',
      index: '04',
      eyebrow: 'Media Buying · Paid Advertising',
      title: 'Lead Generation Campaigns',
      subtitle: 'Meta, Google, LinkedIn & YouTube customer acquisition',
      image: PORTFOLIO_IMAGES.paidAdsDashboard,
      imageAlt: 'Meta Ads Manager lead generation results',
      href: '/services/media-buying',
      ctaLabel: 'Explore Paid Advertising',
    },
    {
      id: 'fs-events',
      index: '05',
      eyebrow: 'Event Coverage & Promotion',
      title: 'Conferences & Brand Events',
      subtitle: 'Live photography, videography, real-time updates & recaps',
      image: PORTFOLIO_IMAGES.ehConferencePanel,
      imageAlt: 'Live conference panel media coverage in Lagos',
      href: '/services/event-coverage',
      ctaLabel: 'Explore Event Coverage',
    },
  ];

  return (
    <div ref={rootRef} className="bg-canvas text-primary overflow-x-clip">
      {/* =================================================================
          1. HERO SECTION (+ SIGNATURE FALLING PORTFOLIO CARD STRIP)
      ================================================================== */}
      <div ref={heroStageRef} className="relative">
        <section className="relative min-h-[100svh] flex flex-col justify-between pt-24 md:pt-28 pb-6 md:pb-10 px-5 md:px-10 lg:px-12 overflow-visible">
          <div
            aria-hidden="true"
            className="hero-curtain fixed inset-0 z-[140] bg-[#111110] pointer-events-none origin-top"
          />

          {/* Top Split Intro Statement + Primary & Secondary CTAs (Page 1: Hero Section) */}
          <div className="hero-meta-reveal relative z-30 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-2.5">
              <p className="font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-primary">
                {BRAND_INFO.heroHeadline}
              </p>
              <p className="text-sm sm:text-[15px] leading-[1.52] text-secondary max-w-xl">
                <strong className="text-primary font-semibold">{BRAND_INFO.shortName}</strong> is a Lagos-based marketing company helping brands connect with their audiences through strategy, content, advertising, media production and live events.
              </p>
              <p className="text-xs sm:text-sm leading-[1.5] text-muted max-w-xl">
                From building your digital presence to producing campaigns and bringing your brand into the room, we bring the different parts of marketing together.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center gap-3">
              <CircleLink
                to="/contact"
                className="inline-flex items-center gap-2 px-6 h-11 rounded-full bg-[#FF0000] text-white text-xs sm:text-sm font-semibold hover:bg-[#cc0000] transition-colors whitespace-nowrap"
              >
                <span>Let’s Work Together</span>
                <ArrowRight size={15} />
              </CircleLink>
              <CircleLink
                to="/work"
                className="inline-flex items-center gap-2 px-6 h-11 rounded-full border border-hairline-strong text-xs sm:text-sm font-medium text-primary hover:border-[#FF0000] transition-colors whitespace-nowrap bg-canvas/70 backdrop-blur-xs"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight size={15} />
              </CircleLink>
            </div>
          </div>

          {/* Center Interactive Hero Deck Anchor */}
          <div className="relative z-40 flex-1 flex flex-col items-center justify-center py-6 md:py-2 min-h-[240px] sm:min-h-[290px]">
            <button
              ref={heroAnchorRef}
              type="button"
              onClick={handleDropToStrip}
              aria-label="Scroll or click to drop portfolio highlights into the horizontal strip"
              data-cursor="Drop ↓"
              className="relative w-[210px] sm:w-[255px] lg:w-[285px] aspect-[4/5] rounded-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0000] cursor-pointer"
            />
            <span
              aria-hidden="true"
              className="hero-deck-cue hero-meta-reveal mt-5 inline-flex items-center gap-2 text-[11px] font-mono-data uppercase tracking-[0.12em] text-muted pointer-events-none"
            >
              Scroll or click ↓
            </span>
          </div>

          {/* Bottom Colossal Uppercase "CIRCLEHQ" Wordmark */}
          <div className="relative z-30 max-w-[1600px] w-full mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="pt-12 -mt-12 pb-1">
              <FluidHeroWordmark />
            </div>

            <div className="hero-meta-reveal lg:pb-4 shrink-0 relative z-30">
              <LiveLagosClock />
            </div>
          </div>

          {/* Enlarged Kinetic Ring Canvas */}
          <div
            aria-hidden="true"
            className="hero-ring-reveal absolute inset-0 z-[15] flex items-center justify-center pointer-events-none overflow-hidden"
          >
            <div className="w-[500px] h-[500px] sm:w-[680px] sm:h-[680px] lg:w-[880px] lg:h-[880px] translate-y-10 sm:translate-y-14">
              <KineticRingCanvas />
            </div>
          </div>
        </section>

        {/* Horizontal Scrolling Hero Portfolio Card Strip */}
        <section
          id="card-strip"
          ref={stripSectionRef}
          className="horiz-strip-section relative z-[35] lg:h-[100svh] lg:flex lg:flex-col lg:justify-center bg-surface border-y border-hairline overflow-visible"
        >
          <div className="strip-section-header max-w-[1600px] w-full mx-auto px-6 md:px-12 pt-14 md:pt-16 lg:pt-16 pb-6 lg:pb-6 flex flex-wrap items-end justify-between gap-6 shrink-0">
            <div>
              <p className="font-mono-data text-xs text-brand-red-safe mb-1.5">
                Inside the Circle · Scroll horizontally
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] text-primary leading-[0.98]">
                Real work. Measurable growth<span className="text-[#FF0000]">.</span>
              </h2>
            </div>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => smoothScrollTo(0)}
                className="text-xs font-mono-data text-secondary hover:text-brand-red-safe transition-colors"
              >
                Back to top ↑
              </button>
              <div className="hidden lg:block w-44 h-[2px] bg-hairline overflow-hidden">
                <div className="horiz-strip-progress h-full w-full bg-[#FF0000] origin-left scale-x-0" />
              </div>
            </div>
          </div>

          <div
            className={`horiz-strip-track flex flex-row lg:w-max gap-6 md:gap-8 px-6 md:px-12 pb-14 lg:pb-6 no-scrollbar ${
              cardsLanded
                ? 'overflow-x-auto lg:overflow-visible snap-x snap-mandatory'
                : 'overflow-visible'
            }`}
          >
            {HERO_DECK.map((card, i) => (
              <a
                key={card.label}
                href={`#${card.href}`}
                data-cursor={cardsLanded ? 'Open' : 'Drop ↓'}
                style={{ zIndex: HERO_DECK.length - i }}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (!cardsLandedRef.current) {
                    handleDropToStrip();
                  } else {
                    navigate(card.href, {
                      origin: { x: e.clientX, y: e.clientY },
                    });
                  }
                }}
                className="horiz-strip-card group relative shrink-0 w-[78vw] sm:w-[46vw] lg:w-[min(29vw,42vh)] xl:w-[min(26vw,44vh)] snap-start block"
              >
                <div className="morph-card-frame relative w-full aspect-[4/5] rounded-[4px] overflow-hidden bg-[#111110] shadow-2xl border border-white/15 will-change-transform origin-center">
                  <MotionImage
                    src={card.src}
                    alt={card.alt}
                    loading="eager"
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 28vw"
                    fallbackTitle={card.label}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105"
                  />
                </div>
                <div className="strip-card-meta pt-3.5 flex items-start justify-between gap-4 border-t border-hairline mt-3.5">
                  <div className="space-y-1">
                    <p className="font-mono-data text-[11px] font-medium text-brand-red-safe">
                      {card.index} · {card.label}
                    </p>
                    <p className="text-sm text-secondary leading-snug max-w-xs">
                      {card.caption}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-muted group-hover:text-[#FF0000] shrink-0 transition-colors"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* =================================================================
          2. WHY CIRCLE HQ? — SCATTERED-TO-ASSEMBLED STATEMENT + PRINCIPLES
      ================================================================== */}
      <ScatteredStatement />

      <section className="bg-canvas pb-20 md:pb-24 px-6 md:px-12">
        <div className="max-w-[1520px] mx-auto space-y-10">
          <div className="mono-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-hairline">
            {STUDIO_PRINCIPLES.map((p) => (
              <div key={p.index} className="space-y-2.5">
                <span className="font-mono-data text-[11px] text-brand-red-safe">{p.index}</span>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-primary">
                  {p.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">{p.copy}</p>
              </div>
            ))}
          </div>

          <div className="mono-reveal flex flex-wrap items-center gap-8 pt-2">
            <CircleLink
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary border-b border-hairline-strong pb-1 hover:border-[#FF0000] transition-colors"
            >
              <span>About {BRAND_INFO.shortName}</span>
              <ArrowUpRight size={15} className="text-brand-red-safe" />
            </CircleLink>
            <CircleLink
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight size={14} />
            </CircleLink>
          </div>
        </div>
      </section>

      {/* Whisper-thin services ticker */}
      <div
        aria-label="What we do"
        className="border-y border-hairline py-5 overflow-hidden bg-surface/60"
      >
        <div className="animate-marquee items-center gap-12">
          {[...SERVICES, ...SERVICES].map((srv, idx) => (
            <div
              key={`${srv.slug}-${idx}`}
              className="flex items-center gap-4 whitespace-nowrap shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000]" aria-hidden="true" />
              <span className="font-display text-base font-bold tracking-[-0.02em] text-primary">
                {srv.shortTitle}
              </span>
              <span className="text-[11px] font-mono-data text-muted">{srv.accentLabel}</span>
            </div>
          ))}
        </div>
      </div>

      {/* =================================================================
          3. OUR PROCESS — FOUR STEPS TO GETTING STARTED (Rolling Ball Physics)
      ================================================================== */}
      <ProcessRollerSection />

      {/* =================================================================
          4. SERVICES OVERVIEW — WHAT WE DO (01–07 + CTA: Explore All Services)
      ================================================================== */}

      <section className="bg-canvas py-24 md:py-32 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1520px] mx-auto">
          <div className="mono-reveal flex flex-wrap items-end justify-between gap-6 pb-16 border-b border-hairline">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
                What We Do · 01 — 07
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.98] text-primary">
                Strategy, creativity, production &amp; promotion<span className="text-[#FF0000]">.</span>
              </h2>
              <p className="text-base text-secondary leading-relaxed">
                We bring strategy, creativity, production and promotion together to help brands communicate better and reach the right people.
              </p>
            </div>
            <CircleLink
              to="/services"
              className="inline-flex items-center gap-2 px-6 h-11 rounded-full border border-hairline-strong text-sm font-medium text-primary hover:border-[#FF0000] transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight size={15} />
            </CircleLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14 items-start">
            {/* Left Sticky Live Media Column */}
            <div className="hidden lg:block lg:col-span-5 sticky top-28 space-y-5">
              <div className="relative w-full aspect-[4/5] rounded-sm overflow-hidden bg-elevated border border-hairline">
                {SERVICES.map((srv, idx) => (
                  <div
                    key={srv.slug}
                    aria-hidden={activeServiceIdx !== idx}
                    className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity] ${
                      activeServiceIdx === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    <MotionImage
                      src={srv.image}
                      alt={srv.imageAlt}
                      sizes="38vw"
                      fallbackTitle={srv.title}
                      wrapperClassName="w-full h-full"
                      className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        activeServiceIdx === idx ? 'scale-100' : 'scale-[1.03]'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-baseline justify-between gap-4 pt-1">
                <span className="font-display text-4xl font-extrabold tracking-[-0.04em] text-brand-red-safe">
                  {currentService.index}
                  <span className="text-muted text-lg font-mono-data ml-1">/ 07</span>
                </span>
                <span className="font-mono-data text-xs text-muted">
                  {currentService.accentLabel}
                </span>
              </div>
            </div>

            {/* Right Concise Homepage Service List (Design Note #6) */}
            <div className="lg:col-span-7 divide-y divide-hairline">
              {SERVICES.map((srv, idx) => (
                <article
                  key={srv.slug}
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  className="discipline-step py-9 first:pt-2 space-y-3.5 group"
                >
                  <div className="flex items-center justify-between text-xs font-mono-data text-muted">
                    <span className="text-brand-red-safe font-medium">
                      {srv.index} · Act {srv.act}
                    </span>
                    <span>{srv.accentLabel}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06]">
                    <CircleLink
                      to={`/services/${srv.slug}`}
                      data-cursor="Open"
                      className="text-primary group-hover:text-brand-red-safe transition-colors"
                    >
                      {srv.title}
                    </CircleLink>
                  </h3>

                  <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-xl">
                    {srv.homeSummary}
                  </p>

                  <p className="text-xs font-mono-data text-muted pt-0.5">
                    {srv.deliverables.slice(0, 3).join(' · ')}
                  </p>

                  <div className="pt-1.5">
                    <CircleLink
                      to={`/services/${srv.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary border-b border-hairline-strong pb-1 hover:border-[#FF0000] transition-colors"
                    >
                      <span>Explore service</span>
                      <ArrowUpRight size={15} className="text-brand-red-safe" />
                    </CircleLink>
                  </div>
                </article>
              ))}

              <div className="pt-10">
                <CircleLink
                  to="/services"
                  className="inline-flex items-center gap-2.5 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors"
                >
                  <span>Explore All Services</span>
                  <ArrowRight size={15} />
                </CircleLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. FEATURED WORK — "THE WORK SPEAKS." + THE ENERGY HACK PODCAST
      ================================================================== */}
      {/* 3A. Scroll-Driven Dark Circle Wipe */}
      <section className="red-wipe-wrap relative h-[100svh] w-full overflow-hidden bg-canvas">
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
          <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-muted mb-3">
            Featured Work
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-primary max-w-3xl">
            We have worked with brands and individuals across different industries.
          </h2>
        </div>

        <div
          aria-hidden="true"
          className="red-wipe-dot absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vmax] h-[92vmax] rounded-full bg-[#080808] pointer-events-none will-change-transform"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[5] max-w-[1520px] mx-auto px-6 md:px-12 grid grid-cols-3 gap-4 md:gap-8 items-center pointer-events-none"
        >
          <div className="dark-wipe-media aspect-[3/4] rounded-md overflow-hidden opacity-0 -translate-y-8 shadow-2xl">
            <MotionImage
              src={PORTFOLIO_IMAGES.ehPressNairametrics}
              alt=""
              sizes="30vw"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover opacity-55"
            />
          </div>
          <div className="dark-wipe-media aspect-[4/5] rounded-md overflow-hidden opacity-0 translate-y-6 shadow-2xl">
            <MotionImage
              src={PORTFOLIO_IMAGES.ehStudioSession}
              alt=""
              sizes="30vw"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover opacity-70"
            />
          </div>
          <div className="dark-wipe-media aspect-[3/4] rounded-md overflow-hidden opacity-0 -translate-y-4 shadow-2xl">
            <MotionImage
              src={PORTFOLIO_IMAGES.ehGasForumAward}
              alt=""
              sizes="30vw"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover opacity-55"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="dark-wipe-media absolute inset-0 z-[6] bg-[#080808]/55 pointer-events-none opacity-0"
        />

        <div className="red-wipe-text absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white pointer-events-none">
          <p className="font-mono-data text-xs uppercase tracking-[0.16em] text-[#FF4D4D] mb-5">
            Featured Work
          </p>
          <h2 className="font-display font-black uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.8rem,8.5vw,7.4rem)] max-w-5xl">
            The Work <span className="text-[#FF0000]">Speaks</span>
            <span className="text-[#FF0000]">.</span>
          </h2>
        </div>
      </section>

      {/* 3B. Obsidian Featured Case Study Spotlight (Design Note #4) + Interactive Portfolio Index */}
      <section className="relative bg-[#080808] text-[#F2F0EC] py-24 md:py-32 px-6 md:px-12">
        {/* Desktop Cursor-Following Preview Card */}
        <div
          ref={floatPreviewRef}
          aria-hidden="true"
          className={`hidden lg:block fixed top-0 left-0 z-40 w-[320px] aspect-[4/5] overflow-hidden rounded-sm pointer-events-none shadow-2xl border border-white/15 will-change-transform transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hoveredRow ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {OBSIDIAN_PORTFOLIO_ROWS.map((row, idx) => (
            <div
              key={row.id}
              className={`absolute inset-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hoveredWorkIdx === idx ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <MotionImage
                src={row.coverImage}
                alt=""
                sizes="320px"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="max-w-[1520px] mx-auto space-y-20">
          {/* Prominent Featured Project Spotlight: The Energy Hack Podcast (Pages 2–3) */}
          <div className="space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-[#FF4D4D]">
                  Featured Project · {FEATURED_CASE_STUDY.industry}
                </p>
                <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-white leading-[0.98]">
                  {FEATURED_CASE_STUDY.title}
                  <span className="text-[#FF0000]">.</span>
                </h2>
                <p className="text-base sm:text-xl text-white/75 leading-relaxed">
                  Building a recognisable podcast brand in Nigeria’s Energy industry.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <CircleLink
                  to={`/work/${FEATURED_CASE_STUDY.slug}`}
                  data-cursor="Case Study"
                  className="inline-flex items-center gap-2.5 px-7 h-12 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors"
                >
                  <span>View Case Study</span>
                  <ArrowRight size={16} />
                </CircleLink>
                <CircleLink
                  to="/work"
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-full border border-white/25 text-sm font-medium text-white hover:border-white transition-colors"
                >
                  <span>Explore Our Work</span>
                  <ArrowUpRight size={15} />
                </CircleLink>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <CircleLink
                  to={`/work/${FEATURED_CASE_STUDY.slug}`}
                  data-cursor="View Case Study"
                  className="group block rounded-sm overflow-hidden border border-white/15 bg-[#121210]"
                >
                  <MotionImage
                    src={PORTFOLIO_IMAGES.ehStudioSession}
                    alt="The Energy Hack Podcast studio recording session"
                    sizes="(max-width: 1024px) 92vw, 56vw"
                    fallbackTitle="The Energy Hack Podcast"
                    wrapperClassName="w-full aspect-[16/10]"
                    className="w-full h-full object-cover group-hover:scale-[1.03]"
                  />
                </CircleLink>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-sm overflow-hidden border border-white/12 bg-[#121210]">
                    <MotionImage
                      src={PORTFOLIO_IMAGES.ehInstagramGrowth}
                      alt="Instagram month-one +303% follower growth"
                      sizes="(max-width: 1024px) 45vw, 28vw"
                      wrapperClassName="w-full aspect-[16/10]"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-sm overflow-hidden border border-white/12 bg-[#121210]">
                    <MotionImage
                      src={PORTFOLIO_IMAGES.ehConferencePanel}
                      alt="Energy Sustainability Conference speaking engagement"
                      sizes="(max-width: 1024px) 45vw, 28vw"
                      wrapperClassName="w-full aspect-[16/10]"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-3">
                  <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                    We have worked with brands and individuals across different industries, helping them build visibility, reach audiences and communicate their value.
                  </p>
                  <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                    Our work covered digital strategy, social media management, video editing, content development, paid promotion, audience growth and industry positioning.
                  </p>
                </div>

                {/* 5 Results from Document (Pages 2–3) */}
                <div className="border-t border-white/15 divide-y divide-white/12">
                  {[
                    '14,400+ YouTube subscribers.',
                    'Almost 8,000 Instagram followers.',
                    '2,000+ LinkedIn followers.',
                    'Approximately 10,000 views per episode within a month of promotion.',
                    'Average monthly growth rate of 35%.',
                  ].map((res) => (
                    <div key={res} className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-white/85">
                      <Check size={16} className="text-[#FF4D4D] shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <CircleLink
                    to={`/work/${FEATURED_CASE_STUDY.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white border-b border-white/40 pb-1 hover:border-[#FF0000] transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight size={15} className="text-[#FF4D4D]" />
                  </CircleLink>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Giant Portfolio Index Rows */}
          <div className="pt-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-white/45 pb-6 border-b border-white/15">
              Portfolio Index · Hover to preview
            </p>
            <div
              className="divide-y divide-white/15 border-b border-white/15"
              onMouseLeave={() => setHoveredWorkIdx(null)}
            >
              {OBSIDIAN_PORTFOLIO_ROWS.map((row, idx) => (
                <CircleLink
                  key={row.id}
                  to={row.href}
                  data-cursor={row.badge ?? 'Explore'}
                  onMouseEnter={() => setHoveredWorkIdx(idx)}
                  onFocus={() => setHoveredWorkIdx(idx)}
                  className="group block py-8 md:py-10 transition-colors"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <span className="lg:col-span-1 font-mono-data text-xs text-[#FF4D4D]">
                      {row.index}
                    </span>

                    <div className="lg:col-span-6 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-none text-white group-hover:text-[#FF4D4D] group-hover:translate-x-2 transition-all duration-300">
                          {row.title}
                        </h3>
                        {row.badge && (
                          <span className="font-mono-data text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 border border-[#FF4D4D]/45 text-[#FF4D4D]">
                            {row.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-white/55">
                        {row.servicesLabel}
                      </p>
                    </div>

                    <div className="lg:col-span-4 lg:text-right">
                      <p className="font-mono-data text-lg sm:text-xl text-white">
                        {row.highlight}
                      </p>
                      <p className="text-xs text-white/50">{row.subDetail}</p>
                    </div>

                    <div className="hidden lg:flex lg:col-span-1 justify-end">
                      <ArrowUpRight
                        size={26}
                        className="text-white/40 group-hover:text-[#FF0000] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                      />
                    </div>
                  </div>
                </CircleLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3C. Deep Crimson Draggable Portfolio Filmstrip */}
      <FilmstripCarousel
        items={portfolioFilmstrip}
        sectionLabel="Portfolio highlights showcase"
      />

      {/* =================================================================
          4. MORE THAN ONE INDUSTRY + CLIENT LOGOS (Page 3 & Design Note #7)
      ================================================================== */}
      <section className="bg-canvas pt-24 md:pt-32 pb-16 md:pb-20 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              More Than One Industry
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03] text-primary text-balance">
              Different Industries. Different Audiences. One Standard of Work<span className="text-[#FF0000]">.</span>
            </h2>
            <p className="text-base text-secondary leading-relaxed">
              We’ve worked with more than 25 clients across different industries, adapting our approach to the needs of each brand and market.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-muted mb-4">
              Our experience spans:
            </p>
            <div className="border-t border-hairline grid grid-cols-1 sm:grid-cols-3">
              {INDUSTRIES_SERVED.map((industry, idx) => (
                <div
                  key={industry}
                  className={`group py-5 px-4 border-b border-hairline flex items-baseline justify-between gap-3 transition-colors hover:bg-surface/70 ${
                    idx % 3 !== 2 ? 'sm:border-r' : ''
                  }`}
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono-data text-[11px] text-brand-red-safe shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-primary group-hover:text-brand-red-safe transition-colors">
                      {industry}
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
        </div>
      </section>

      {/* Dedicated Client Brand Ledger (Design Note #7) */}
      <ClientLogosSection />

      {/* =================================================================
          7. FINAL CTA — WANT RESULTS THAT MATTER? (Page 4)
      ================================================================== */}
      <section className="bg-surface py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              {BRAND_INFO.tagline}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.02] text-primary text-balance">
              Want results that matter<span className="text-[#FF0000]">?</span>
            </h2>
            <p className="text-base sm:text-lg text-secondary max-w-2xl leading-relaxed">
              Let’s talk about your brand, your goals and how we can help you get there.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <CircleLink
              to="/contact"
              data-cursor="Start"
              className="inline-flex items-center gap-3 px-8 h-13 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors"
            >
              <span>Let’s Work Together</span>
              <ArrowRight size={17} />
            </CircleLink>
          </div>
        </div>
      </section>
    </div>
  );
}
