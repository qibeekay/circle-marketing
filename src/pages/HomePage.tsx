import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  BRAND_INFO,
  CAMPAIGN_PLAYBOOKS,
  MEDIA_ASSETS,
  SERVICES,
  STUDIO_PRINCIPLES,
} from "@/data/siteConfig";
import { STUDIO_NOTES } from "@/data/studioNotes";
import type { StudioNote } from "@/types/site";
import { KineticRingCanvas } from "@/components/visuals/KineticRingCanvas";
import {
  FilmstripCarousel,
  type FilmstripItem,
} from "@/components/sections/FilmstripCarousel";
import { CircleLink, useRouter } from "@/context/RouterContext";
import { MotionImage } from "@/components/ui/MotionImage";
import { StudioNoteModal } from "@/components/sections/StudioNoteModal";
import { ScatteredStatement } from "@/components/sections/ScatteredStatement";
import { LiveLagosClock } from "@/components/ui/LiveLagosClock";
import { FluidHeroWordmark } from "@/components/visuals/FluidHeroWordmark";
import { ProcessRollerSection } from "@/components/sections/ProcessRollerSection";
import { smoothScrollTo } from "@/utils/smoothScroll";

gsap.registerPlugin(ScrollTrigger);

const HERO_DECK = [
  {
    src: MEDIA_ASSETS.brandCampaign,
    alt: "High-contrast crimson campaign portrait",
    label: "Brand & Identity",
    serviceSlug: "branding-and-strategy",
    index: "01",
    caption: "Clear positioning, strong messaging and bold visual identity.",
    rotate: -2.5,
  },
  {
    src: MEDIA_ASSETS.liveEvent,
    alt: "Packed launch gallery beneath glowing red circular ring",
    label: "Live Events",
    serviceSlug: "event-marketing",
    index: "02",
    caption: "Launch campaigns, RSVPs and full live room coverage.",
    rotate: 6.5,
  },
  {
    src: MEDIA_ASSETS.socialCreative,
    alt: "Minimalist studio plinth art direction",
    label: "Social Creative",
    serviceSlug: "social-media-management",
    index: "03",
    caption: "Daily posts and stories built to catch and hold attention.",
    rotate: -7.5,
  },
  {
    src: MEDIA_ASSETS.podcastStudio,
    alt: "Warm walnut podcast recording room",
    label: "Audio & Podcasts",
    serviceSlug: "podcast-production",
    index: "04",
    caption:
      "Video podcasts, voice-overs, jingles and clips that grow listeners.",
    rotate: 4.0,
  },
  {
    src: MEDIA_ASSETS.agencyTeam,
    alt: "CircleHq creative studio team on dark staircase",
    label: "Event Coverage",
    serviceSlug: "event-coverage",
    index: "05",
    caption: "On-site photo, video and same-night highlight reels.",
    rotate: -4.0,
  },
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
  const [activeNote, setActiveNote] = useState<StudioNote | null>(null);

  // Smoothly scroll into #card-strip so clicking the hero deck plays the exact same physical fall transition
  const handleDropToStrip = () => {
    const strip = stripSectionRef.current;
    if (!strip) return;
    smoothScrollTo(strip);
  };

  // GSAP cursor-following preview inside the dark Selected Work stage
  useEffect(() => {
    const preview = floatPreviewRef.current;
    if (!preview) return;
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!fine) return;

    const xTo = gsap.quickTo(preview, "x", {
      duration: 0.36,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(preview, "y", {
      duration: 0.36,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 140);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Main GSAP hero reveal + ScrollTrigger choreography
  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      cardsLandedRef.current = true;
      setCardsLanded(true);
      gsap.set(".hero-curtain", { scaleY: 0, display: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      // Hero page-reveal transition choreography
      const revealTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      revealTl
        .fromTo(
          ".hero-curtain",
          { scaleY: 1 },
          {
            scaleY: 0,
            duration: 0.85,
            ease: "power4.inOut",
            transformOrigin: "top center",
            onComplete: () => {
              gsap.set(".hero-curtain", { display: "none" });
            },
          },
        )
        .fromTo(
          ".hero-word-reveal",
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95 },
          "-=0.45",
        )
        .fromTo(
          ".hero-ring-reveal",
          { scale: 0.72, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.05, ease: "power3.out" },
          "-=0.72",
        )
        .fromTo(
          ".hero-meta-reveal",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
          "-=0.72",
        );

      // Unified scroll/click morph: the exact 5 cards fly directly from the hero stack into #card-strip
      const stage = heroStageRef.current;
      const anchor = heroAnchorRef.current;
      const stripSection = stripSectionRef.current;
      const stripTrack =
        rootRef.current?.querySelector<HTMLElement>(".horiz-strip-track");
      const stripProgress = rootRef.current?.querySelector<HTMLElement>(
        ".horiz-strip-progress",
      );
      const cardFrames = rootRef.current
        ? Array.from(
            rootRef.current.querySelectorAll<HTMLElement>(".morph-card-frame"),
          )
        : [];
      const cardMetas = rootRef.current
        ? Array.from(
            rootRef.current.querySelectorAll<HTMLElement>(".strip-card-meta"),
          )
        : [];
      const stripHeader = rootRef.current?.querySelector<HTMLElement>(
        ".strip-section-header",
      );
      const heroCue =
        rootRef.current?.querySelector<HTMLElement>(".hero-deck-cue");

      if (stage && anchor && stripSection && cardFrames.length > 0) {
        // Measure each card's resting slot relative to the hero anchor box (independent of active transforms)
        let cachedDeltas = cardFrames.map(() => ({ x: 0, y: 0, scale: 1 }));
        const computeDeltas = () => {
          const prevTrackTransform = stripTrack
            ? stripTrack.style.transform
            : "";
          if (stripTrack) stripTrack.style.transform = "none";
          const prevScrollLeft = stripTrack ? stripTrack.scrollLeft : 0;
          if (stripTrack) stripTrack.scrollLeft = 0;

          const anchorRect = anchor.getBoundingClientRect();
          const prevTransforms = cardFrames.map((el) => el.style.transform);
          cardFrames.forEach((el) => {
            el.style.transform = "none";
          });

          cachedDeltas = cardFrames.map((el, i) => {
            const rect = el.getBoundingClientRect();
            const shiftX = (i - 2) * 12;
            const shiftY = Math.abs(i - 2) * 6;
            return {
              x:
                anchorRect.left +
                anchorRect.width / 2 -
                (rect.left + rect.width / 2) +
                shiftX,
              y:
                anchorRect.top +
                anchorRect.height / 2 -
                (rect.top + rect.height / 2) +
                shiftY,
              scale:
                rect.width > 0
                  ? (anchorRect.width / rect.width) * (1 - i * 0.032)
                  : 1,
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

        // Hide captions & header while cards are stacked in the hero
        if (cardMetas.length > 0) gsap.set(cardMetas, { opacity: 0, y: 18 });
        if (stripHeader) gsap.set(stripHeader, { opacity: 0, y: 24 });

        const fallTl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            endTrigger: stripSection,
            end: "top top",
            scrub: 0.45,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              computeDeltas();
            },
            onUpdate: (self) => {
              const landed = self.progress > 0.78;
              anchor.style.pointerEvents =
                self.progress < 0.35 ? "auto" : "none";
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
              ease: "power2.inOut",
              duration: 0.85,
            },
            i * 0.032,
          );
        });

        if (heroCue) {
          fallTl.to(
            heroCue,
            { opacity: 0, y: -12, duration: 0.22, ease: "power1.out" },
            0,
          );
        }
        if (stripHeader) {
          fallTl.to(
            stripHeader,
            { opacity: 1, y: 0, duration: 0.38, ease: "power2.out" },
            0.55,
          );
        }
        if (cardMetas.length > 0) {
          fallTl.to(
            cardMetas,
            {
              opacity: 1,
              y: 0,
              duration: 0.36,
              stagger: 0.03,
              ease: "power2.out",
            },
            0.58,
          );
        }
      }

      // Pinned horizontal scroll strip after cards have landed (desktop)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (stripSection && stripTrack) {
          const getShift = () =>
            Math.min(0, -(stripTrack.scrollWidth - window.innerWidth + 96));
          gsap.to(stripTrack, {
            x: getShift,
            ease: "none",
            scrollTrigger: {
              trigger: stripSection,
              start: "top top",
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

      // Scroll-driven dark obsidian expanding circle wipe pairing centered text with atmospheric imagery
      const wipeWrap = rootRef.current?.querySelector(".red-wipe-wrap");
      const wipeDot = rootRef.current?.querySelector(".red-wipe-dot");
      const wipeText = rootRef.current?.querySelector(".red-wipe-text");
      const wipeMedia = rootRef.current
        ? Array.from(
            rootRef.current.querySelectorAll<HTMLElement>(".dark-wipe-media"),
          )
        : [];
      if (wipeWrap && wipeDot && wipeText) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wipeWrap,
            start: "top top",
            end: "+=115%",
            pin: true,
            scrub: 0.48,
            anticipatePin: 1,
            fastScrollEnd: true,
          },
        });
        tl.fromTo(
          wipeDot,
          { scale: 0.04 },
          { scale: 2.35, ease: "power2.inOut", duration: 1 },
        );
        if (wipeMedia.length > 0) {
          tl.fromTo(
            wipeMedia,
            { scale: 1.18, opacity: 0, y: 36 },
            {
              scale: 1,
              opacity: 1,
              y: 0,
              stagger: 0.08,
              ease: "power3.out",
              duration: 0.6,
            },
            "-=0.58",
          );
        }
        tl.fromTo(
          wipeText,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, ease: "power3.out", duration: 0.45 },
          "-=0.42",
        );
      }

      // Update active sticky discipline image on scroll
      gsap.utils
        .toArray<HTMLElement>(".discipline-step")
        .forEach((step, idx) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top 52%",
            end: "bottom 48%",
            onEnter: () => setActiveServiceIdx(idx),
            onEnterBack: () => setActiveServiceIdx(idx),
          });
        });

      gsap.utils.toArray<HTMLElement>(".mono-reveal").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Ensure pinned sections (horizontal strip -> scattered statement -> red wipe) compute in DOM order
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const currentService = SERVICES[activeServiceIdx] ?? SERVICES[0];
  const hoveredPlaybook =
    hoveredWorkIdx !== null ? CAMPAIGN_PLAYBOOKS[hoveredWorkIdx] : null;
  const playbookFilmstrip: FilmstripItem[] = CAMPAIGN_PLAYBOOKS.map((pb) => ({
    id: pb.slug,
    index: pb.index,
    eyebrow: `Campaign Playbook · ${pb.category}`,
    title: pb.title,
    subtitle: `${pb.deliverableHighlight} — ${pb.timeline}`,
    image: pb.coverImage,
    imageAlt: pb.coverAlt,
    href: `/services/${pb.primaryService}`,
    ctaLabel: "Explore this service",
  }));

  return (
    <div ref={rootRef} className="bg-canvas text-primary overflow-x-clip">
      {/* =================================================================
          1 + 2. UNIFIED HERO & CARD STRIP STAGE
          The exact 5 cards fly continuously from the hero stack into #card-strip
          on scroll OR when the user clicks the stacked deck.
      ================================================================== */}
      <div ref={heroStageRef} className="relative">
        {/* 1. HERO */}
        <section className="relative min-h-svh flex flex-col justify-between pt-24 md:pt-28 pb-6 md:pb-10 px-5 md:px-10 lg:px-12 overflow-visible">
          {/* Page-reveal curtain */}
          <div
            aria-hidden="true"
            className="hero-curtain fixed inset-0 z-140 bg-[#111110] pointer-events-none origin-top motion-reduce:hidden"
          />

          {/* Top-Left Intro Statement */}
          <div className="hero-meta-reveal relative z-30 max-w-[1600px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <p className="md:col-span-5 lg:col-span-4 text-sm sm:text-[15px] leading-[1.45] text-primary">
              <strong className="font-bold">{BRAND_INFO.shortName}</strong> — a
              Lagos marketing company helping brands get seen, heard and
              remembered from strategy through production, promotion and live
              events.
            </p>
          </div>

          {/* Center Interactive Hero Deck Anchor (cards sit visually here at scroll 0 and fall seamlessly into #card-strip) */}
          <div className="relative z-40 flex-1 flex flex-col items-center justify-center py-6 md:py-2 min-h-62.5 sm:min-h-75">
            <button
              ref={heroAnchorRef}
              type="button"
              onClick={handleDropToStrip}
              aria-label="Scroll or click to drop the cards down into the horizontal strip"
              data-cursor="Drop ↓"
              className="relative w-52.5 sm:w-63.75 lg:w-71.25 aspect-4/5 rounded-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0000] cursor-pointer"
            />
            <span
              aria-hidden="true"
              className="hero-deck-cue hero-meta-reveal mt-5 inline-flex items-center gap-2 text-[11px] font-mono-data uppercase tracking-[0.12em] text-muted pointer-events-none"
            >
              Scroll or click ↓
            </span>
          </div>

          {/* Bottom Colossal Uppercase "CIRCLEHQ" Wordmark (z-30 sits ON TOP OF kinetic ring!) */}
          <div className="relative z-30 max-w-[1600px] w-full mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="pt-12 -mt-12 pb-1">
              <FluidHeroWordmark />
            </div>

            <div className="hero-meta-reveal lg:pb-4 shrink-0 relative z-30">
              <LiveLagosClock />
            </div>
          </div>

          {/* Enlarged Kinetic Ring Canvas WITH Concentric Ripples — SITS BEHIND CIRCLEHQ */}
          <div
            aria-hidden="true"
            className="hero-ring-reveal absolute inset-0 z-15 flex items-center justify-center pointer-events-none overflow-hidden"
          >
            <div className="w-125 h-125 sm:w-170 sm:h-170 lg:w-220 lg:h-220 translate-y-10 sm:translate-y-14">
              <KineticRingCanvas />
            </div>
          </div>
        </section>

        {/* 2. HORIZONTAL SCROLLING CARD STRIP (Landing target for the hero cards) */}
        <section
          id="card-strip"
          ref={stripSectionRef}
          className="horiz-strip-section relative z-35 lg:h-svh lg:flex lg:flex-col lg:justify-center bg-surface border-y border-hairline overflow-visible"
        >
          <div className="strip-section-header max-w-[1600px] w-full mx-auto px-6 md:px-12 pt-14 md:pt-16 lg:pt-16 pb-6 lg:pb-6 flex flex-wrap items-end justify-between gap-6 shrink-0 motion-reduce:opacity-100">
            <div>
              <p className="font-mono-data text-xs text-brand-red-safe mb-1.5">
                Inside the Circle · Scroll horizontally
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] text-primary leading-[0.98]">
                Five ways we show up<span className="text-[#FF0000]">.</span>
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
              <div className="hidden lg:block w-44 h-0.5 bg-hairline overflow-hidden">
                <div className="horiz-strip-progress h-full w-full bg-[#FF0000] origin-left scale-x-0" />
              </div>
            </div>
          </div>

          <div
            className={`horiz-strip-track flex flex-row lg:w-max gap-6 md:gap-8 px-6 md:px-12 pb-14 lg:pb-6 no-scrollbar ${
              cardsLanded
                ? "overflow-x-auto lg:overflow-visible snap-x snap-mandatory"
                : "overflow-visible"
            }`}
          >
            {HERO_DECK.map((card, i) => (
              <a
                key={card.label}
                href={`#/services/${card.serviceSlug}`}
                data-cursor={cardsLanded ? "Open" : "Drop ↓"}
                style={{ zIndex: HERO_DECK.length - i }}
                onClick={(e) => {
                  if (
                    e.metaKey ||
                    e.ctrlKey ||
                    e.shiftKey ||
                    e.altKey ||
                    e.button !== 0
                  )
                    return;
                  e.preventDefault();
                  if (!cardsLandedRef.current) {
                    handleDropToStrip();
                  } else {
                    navigate(`/services/${card.serviceSlug}`, {
                      origin: { x: e.clientX, y: e.clientY },
                    });
                  }
                }}
                className="horiz-strip-card group relative shrink-0 w-[78vw] sm:w-[46vw] lg:w-[min(29vw,42vh)] xl:w-[min(26vw,44vh)] snap-start block"
              >
                <div className="morph-card-frame relative w-full aspect-4/5 rounded-sm overflow-hidden bg-[#111110] shadow-2xl border border-white/15 will-change-transform origin-center">
                  <MotionImage
                    src={card.src}
                    alt={card.alt}
                    loading="eager"
                    fetchPriority={i === 0 ? "high" : "auto"}
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 28vw"
                    fallbackTitle={card.label}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105"
                  />
                </div>
                <div className="strip-card-meta pt-3.5 flex items-start justify-between gap-4 border-t border-hairline mt-3.5 motion-reduce:opacity-100">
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
          3. SCATTERED-TO-ASSEMBLED MANIFESTO (Converges on scroll & vice versa)
      ================================================================== */}
      <ScatteredStatement />

      {/* 4 Clear Principles & quick links */}
      <section className="bg-canvas pb-20 md:pb-24 px-6 md:px-12">
        <div className="max-w-380 mx-auto space-y-10">
          <div className="mono-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-hairline">
            {STUDIO_PRINCIPLES.map((p) => (
              <div key={p.index} className="space-y-2.5">
                <span className="font-mono-data text-[11px] text-muted">
                  {p.index}
                </span>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-primary">
                  {p.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {p.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="mono-reveal flex flex-wrap items-center gap-8 pt-2">
            <CircleLink
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary border-b border-hairline-strong pb-1 hover:border-[#FF0000] transition-colors"
            >
              <span>Read our story</span>
              <ArrowUpRight size={15} className="text-brand-red-safe" />
            </CircleLink>
            <CircleLink
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
            >
              <span>See all seven services</span>
              <ArrowRight size={14} />
            </CircleLink>
          </div>
        </div>
      </section>

      {/* Whisper-thin services & formats ticker */}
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
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#FF0000]"
                aria-hidden="true"
              />
              <span className="font-display text-base font-bold tracking-[-0.02em] text-primary">
                {srv.shortTitle}
              </span>
              <span className="text-[11px] font-mono-data text-muted">
                {srv.accentLabel}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* =================================================================
          3B. THE FLOW — Full-width stepped slabs with rolling ball physics
      ================================================================== */}
      <ProcessRollerSection />

      {/* =================================================================
          4. SCROLL-DRIVEN DARK CIRCLE WIPE (Centered text paired with images)
      ================================================================== */}
      <section className="red-wipe-wrap relative h-svh w-full overflow-hidden bg-canvas">
        {/* Initial light-canvas centered intro */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
          <p className="font-mono-data text-xs text-muted mb-3">
            01 · Full-circle execution
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-primary max-w-3xl">
            Work tested in real life and on real feeds.
          </h2>
        </div>

        {/* Expanding dark obsidian circle */}
        <div
          aria-hidden="true"
          className="red-wipe-dot absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vmax] h-[92vmax] rounded-full bg-[#080808] pointer-events-none will-change-transform"
        />

        {/* Paired atmospheric image triptych floating inside dark stage */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-5 max-w-380 mx-auto px-6 md:px-12 grid grid-cols-3 gap-4 md:gap-8 items-center pointer-events-none"
        >
          <div className="dark-wipe-media aspect-3/4 rounded-md overflow-hidden opacity-0 -translate-y-8 shadow-2xl">
            <MotionImage
              src={MEDIA_ASSETS.brandCampaign}
              alt=""
              sizes="30vw"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover opacity-55"
            />
          </div>
          <div className="dark-wipe-media aspect-4/5 rounded-md overflow-hidden opacity-0 translate-y-6 shadow-2xl">
            <MotionImage
              src={MEDIA_ASSETS.liveEvent}
              alt=""
              sizes="30vw"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover opacity-65"
            />
          </div>
          <div className="dark-wipe-media aspect-3/4 rounded-md overflow-hidden opacity-0 -translate-y-4 shadow-2xl">
            <MotionImage
              src={MEDIA_ASSETS.podcastStudio}
              alt=""
              sizes="30vw"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover opacity-55"
            />
          </div>
        </div>

        {/* Dark gradient readability scrim */}
        <div
          aria-hidden="true"
          className="dark-wipe-media absolute inset-0 z-6 bg-[#080808]/50 pointer-events-none opacity-0"
        />

        {/* Dead-center bold typography paired over the dark image stage */}
        <div className="red-wipe-text absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white pointer-events-none">
          <p className="font-mono-data text-xs uppercase tracking-[0.16em] text-[#FF4D4D] mb-5">
            Full-circle execution
          </p>
          <h2 className="font-display font-black uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.8rem,8.5vw,7.4rem)] max-w-5xl">
            Work people <span className="text-[#FF0000]">talk</span> about
            <span className="text-[#FF0000]">.</span>
          </h2>
        </div>
      </section>

      {/* =================================================================
          5. OBSIDIAN PLAYBOOK INDEX — Honest startup capability showcase
      ================================================================== */}
      <section className="relative bg-[#080808] text-[#F2F0EC] py-20 md:py-28 px-6 md:px-12">
        {/* Desktop Cursor-Following Preview Card (uses responsive 320px AVIF/WebP thumbnails — 7–32 KB) */}
        <div
          ref={floatPreviewRef}
          aria-hidden="true"
          className={`hidden lg:block fixed top-0 left-0 z-40 w-[320px] aspect-4/5 overflow-hidden rounded-sm pointer-events-none shadow-2xl will-change-transform transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hoveredPlaybook ? "opacity-100" : "opacity-0"
          }`}
        >
          {CAMPAIGN_PLAYBOOKS.map((pb, idx) => (
            <div
              key={pb.slug}
              className={`absolute inset-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hoveredWorkIdx === idx ? "opacity-100" : "opacity-0"
              }`}
            >
              <MotionImage
                src={pb.coverImage}
                alt=""
                sizes="320px"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="max-w-380 mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-12 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="font-mono-data text-xs text-[#FF4D4D] mb-2">
                What we are built to ship · Starting fresh
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white">
                Five launch playbooks, ready for day one.
              </h2>
            </div>

            <p className="text-sm text-white/60 max-w-sm leading-relaxed">
              We are a new Lagos studio—no fake stats or borrowed trophies. Here
              is the exact kind of work we are built to execute for our first
              partners.
            </p>
          </div>

          {/* Interactive Giant Playbook Rows */}
          <div
            className="divide-y divide-white/15 border-b border-white/15"
            onMouseLeave={() => setHoveredWorkIdx(null)}
          >
            {CAMPAIGN_PLAYBOOKS.map((pb, idx) => (
              <CircleLink
                key={pb.slug}
                to={`/services/${pb.primaryService}`}
                data-cursor="Explore"
                onMouseEnter={() => setHoveredWorkIdx(idx)}
                onFocus={() => setHoveredWorkIdx(idx)}
                className="group block py-8 md:py-10 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <span className="lg:col-span-1 font-mono-data text-xs text-[#FF4D4D]">
                    {pb.index}
                  </span>

                  <div className="lg:col-span-6 space-y-1.5">
                    <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-none text-white group-hover:text-[#FF4D4D] group-hover:translate-x-2 transition-all duration-300">
                      {pb.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/55">
                      {pb.serviceLabels.join(" / ")}
                    </p>
                  </div>

                  <div className="lg:col-span-4 lg:text-right">
                    <p className="font-mono-data text-lg sm:text-xl text-white">
                      {pb.deliverableHighlight}
                    </p>
                    <p className="text-xs text-white/50">{pb.timeline}</p>
                  </div>

                  <div className="hidden lg:flex lg:col-span-1 justify-end">
                    <ArrowUpRight
                      size={26}
                      className="text-white/40 group-hover:text-[#FF0000] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    />
                  </div>
                </div>

                {/* Inline thumbnail on mobile/tablet */}
                <div className="mt-5 lg:hidden">
                  <MotionImage
                    src={pb.coverImage}
                    alt={pb.coverAlt}
                    fallbackTitle={pb.title}
                    wrapperClassName="w-full aspect-[16/10] rounded-sm"
                    className="w-full h-full object-cover"
                  />
                </div>
              </CircleLink>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <CircleLink
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-white border-b border-white/40 pb-1 hover:border-[#FF0000] transition-colors"
            >
              <span>See all playbooks</span>
              <ArrowRight size={15} className="text-[#FF4D4D]" />
            </CircleLink>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. DEEP CRIMSON DRAGGABLE FILMSTRIP
      ================================================================== */}
      <FilmstripCarousel
        items={playbookFilmstrip}
        sectionLabel="Campaign playbook showcase"
      />

      {/* =================================================================
          7. STICKY SPLIT — ALL SEVEN DISCIPLINES (Editorial vertical cadence)
      ================================================================== */}
      <section className="bg-canvas py-24 md:py-32 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-380 mx-auto">
          <div className="mono-reveal flex flex-wrap items-end justify-between gap-6 pb-16 border-b border-hairline">
            <div className="max-w-2xl">
              <p className="font-mono-data text-xs text-brand-red-safe mb-3">
                Services · 01 — 07
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.98] text-primary">
                Seven services. One team.
              </h2>
            </div>
            <CircleLink
              to="/services"
              className="text-sm font-medium text-secondary hover:text-primary border-b border-hairline-strong pb-1"
            >
              View overview
            </CircleLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14 items-start">
            {/* Left Sticky Live Media Column (stacked crossfade avoids DOM remount flash during scroll) */}
            <div className="hidden lg:block lg:col-span-5 sticky top-28 space-y-5">
              <div className="relative w-full aspect-4/5 rounded-sm overflow-hidden bg-elevated">
                {SERVICES.map((srv, idx) => (
                  <div
                    key={srv.slug}
                    aria-hidden={activeServiceIdx !== idx}
                    className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity] ${
                      activeServiceIdx === idx
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0"
                    }`}
                  >
                    <MotionImage
                      src={srv.image}
                      alt={srv.imageAlt}
                      sizes="38vw"
                      fallbackTitle={srv.title}
                      wrapperClassName="w-full h-full"
                      className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        activeServiceIdx === idx ? "scale-100" : "scale-[1.03]"
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-baseline justify-between gap-4 pt-1">
                <span className="font-display text-4xl font-extrabold tracking-[-0.04em] text-brand-red-safe">
                  {currentService.index}
                  <span className="text-muted text-lg font-mono-data ml-1">
                    / 07
                  </span>
                </span>
                <span className="font-mono-data text-xs text-muted">
                  {currentService.accentLabel}
                </span>
              </div>
            </div>

            {/* Right Scrolling Editorial Chapters */}
            <div className="lg:col-span-7 divide-y divide-hairline">
              {SERVICES.map((srv, idx) => (
                <article
                  key={srv.slug}
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  className="discipline-step py-10 first:pt-2 space-y-4 group"
                >
                  <div className="flex items-center justify-between text-xs font-mono-data text-muted">
                    <span className="text-brand-red-safe font-medium">
                      {srv.index} · Act {srv.act}
                    </span>
                    <span>{srv.typicalCadence}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.04]">
                    <CircleLink
                      to={`/services/${srv.slug}`}
                      data-cursor="Open"
                      className="text-primary group-hover:text-brand-red-safe transition-colors"
                    >
                      {srv.title}
                    </CircleLink>
                  </h3>

                  <p className="text-base text-secondary leading-relaxed max-w-xl">
                    {srv.description}
                  </p>

                  <p className="text-xs font-mono-data text-muted pt-1">
                    {srv.deliverables.slice(0, 3).join(" · ")}
                  </p>

                  <div className="pt-2">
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
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. FOUNDING PARTNERS INVITATION (Honest startup band)
      ================================================================== */}
      <section className="bg-surface py-24 md:py-28 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-380 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-6">
            <p className="font-mono-data text-xs text-brand-red-safe">
              Now booking · Founding partners
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.02] text-primary text-balance">
              We are just starting out. That means your brand gets our full
              focus.
            </h2>
            <p className="text-base sm:text-lg text-secondary max-w-2xl leading-relaxed">
              No big-agency queue, no junior hand-offs, and no made-up awards.
              If you want a hungry Lagos team ready to treat your launch like
              our own reputation depends on it, let’s talk.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <CircleLink
              to="/contact"
              data-cursor="Start"
              className="inline-flex items-center gap-3 px-7 h-13 rounded-full bg-[#FF0000] text-white text-sm font-medium hover:bg-[#cc0000] transition-colors"
            >
              <span>Be one of our first clients</span>
              <ArrowUpRight size={17} />
            </CircleLink>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. STUDIO NOTES BROADSHEET (Horizontal Clickable Rows)
      ================================================================== */}
      {STUDIO_NOTES.length > 0 && (
        <section className="bg-canvas py-24 md:py-28 px-6 md:px-12">
          <div className="max-w-380 mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-hairline">
              <div>
                <p className="font-mono-data text-xs text-brand-red-safe mb-2">
                  Studio notes
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-primary">
                  Ideas, lessons &amp; studio notes.
                </h2>
              </div>
              <span className="text-xs font-mono-data text-muted">
                Click any row to read
              </span>
            </div>

            <div className="divide-y divide-hairline border-b border-hairline">
              {STUDIO_NOTES.map((note) => (
                <button
                  key={note.slug}
                  type="button"
                  onClick={() => setActiveNote(note)}
                  data-cursor="Read"
                  className="group w-full py-7 md:py-9 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors"
                >
                  <span className="md:col-span-3 font-mono-data text-xs text-muted">
                    {note.category} · {note.date}
                  </span>
                  <span className="md:col-span-8 font-display text-2xl sm:text-3xl font-bold tracking-tight text-primary group-hover:text-brand-red-safe group-hover:translate-x-1.5 transition-all">
                    {note.title}
                  </span>
                  <span className="md:col-span-1 flex md:justify-end">
                    <ArrowRight
                      size={20}
                      className="text-muted group-hover:text-[#FF0000] group-hover:translate-x-1 transition-all"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <StudioNoteModal note={activeNote} onClose={() => setActiveNote(null)} />
    </div>
  );
}
