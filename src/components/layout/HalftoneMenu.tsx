import { useEffect, useRef } from "react";
import gsap from "gsap";
import { X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { BRAND_INFO, SERVICES } from "@/data/siteConfig";
import { CircleLink } from "@/context/RouterContext";
import { useTheme } from "@/context/ThemeContext";
import { CircleLogo } from "@/components/ui/CircleLogo";
import { drawHalftoneWave } from "@/utils/halftoneWave";
import { setScrollLock } from "@/utils/smoothScroll";

interface HalftoneMenuProps {
  open: boolean;
  onClose: () => void;
  currentPath: string;
}

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

/**
 * Full-screen menu overlay with a procedural halftone dot-wave reveal canvas
 * inspired by optical print screen transitions.
 */
export function HalftoneMenu({
  open,
  onClose,
  currentPath,
}: HalftoneMenuProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current || !contentRef.current)
      return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const progress = { value: open ? 0 : 1 };
    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const drawHalftone = (p: number) => {
      drawHalftoneWave(ctx, w, h, p, {
        bgColor: "#0D0D0D",
        accentColor: "#FF0000",
        rimColor: "#F5F4F2",
        revealOut: false,
      });
    };

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    gsap.killTweensOf([progress, contentRef.current]);

    if (open) {
      setScrollLock("halftone-menu", true);
      gsap.set(containerRef.current, {
        display: "block",
        pointerEvents: "all",
      });
      if (prefersReduced) {
        drawHalftone(1);
        gsap.set(contentRef.current, { opacity: 1, y: 0 });
      } else {
        gsap.set(contentRef.current, { opacity: 0, y: 18 });
        gsap.to(progress, {
          value: 1,
          duration: 0.64,
          ease: "power3.inOut",
          onUpdate: () => drawHalftone(progress.value),
        });
        gsap.to(contentRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.42,
          delay: 0.28,
          ease: "power3.out",
        });
      }
    } else {
      setScrollLock("halftone-menu", false);
      if (prefersReduced) {
        gsap.set(containerRef.current, {
          display: "none",
          pointerEvents: "none",
        });
      } else {
        gsap.to(contentRef.current, {
          opacity: 0,
          y: -12,
          duration: 0.18,
          ease: "power2.in",
        });
        gsap.to(progress, {
          value: 0,
          duration: 0.46,
          delay: 0.06,
          ease: "power3.inOut",
          onUpdate: () => drawHalftone(progress.value),
          onComplete: () => {
            if (containerRef.current) {
              gsap.set(containerRef.current, {
                display: "none",
                pointerEvents: "none",
              });
            }
          },
        });
      }
    }

    window.addEventListener("resize", resize, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      setScrollLock("halftone-menu", false);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
      style={{ display: "none" }}
      className="fixed inset-0 z-100 pointer-events-none"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
      />

      <div
        ref={contentRef}
        data-lenis-prevent
        className="relative z-10 h-full w-full flex flex-col justify-between px-6 md:px-12 lg:px-16 py-6 md:py-8 text-[#F5F4F2] overflow-y-auto will-change-transform"
      >
        {/* Overlay Header */}
        <div className="flex items-center justify-between gap-4">
          <CircleLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-2.5 text-xl font-extrabold tracking-[-0.03em] text-white whitespace-nowrap shrink-0"
          >
            <CircleLogo size={32} />
            <span>Marketing</span>
          </CircleLink>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-[#FF0000] text-white text-sm font-medium hover:bg-[#d60000] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Close</span>
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Overlay Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 my-10 items-end">
          <nav
            className="lg:col-span-7 flex flex-col gap-1"
            aria-label="Full screen navigation"
          >
            {NAV_ITEMS.map((item, idx) => {
              const active =
                item.to === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(item.to);
              return (
                <CircleLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  data-cursor="Open"
                  className="group flex items-baseline gap-5 py-2 border-b border-white/10 transition-colors"
                >
                  <span className="font-mono-data text-xs text-white/45 w-6">
                    0{idx + 1}
                  </span>
                  <span
                    className={`font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.98] transition-transform duration-300 group-hover:translate-x-3 ${
                      active ? "text-[#FF0000]" : "text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                  <ArrowUpRight
                    size={28}
                    className="ml-auto text-white/30 group-hover:text-[#FF0000] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </CircleLink>
              );
            })}
          </nav>

          <div className="lg:col-span-5 lg:pl-8 space-y-8">
            <div>
              <p className="text-xs font-mono-data text-white/50 mb-4">
                Seven disciplines
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {SERVICES.map((srv) => (
                  <li key={srv.slug}>
                    <CircleLink
                      to={`/services/${srv.slug}`}
                      onClick={onClose}
                      className="group inline-flex items-center gap-3 text-sm text-white/75 hover:text-white transition-colors"
                    >
                      <span className="font-mono-data text-[11px] text-[#FF5454]">
                        {srv.index}
                      </span>
                      <span className="group-hover:underline underline-offset-4">
                        {srv.title}
                      </span>
                    </CircleLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-sm text-white/70">
              <div>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-white font-medium hover:text-[#FF4D4D] transition-colors"
                >
                  {BRAND_INFO.email}
                </a>
                <p className="mt-1">{BRAND_INFO.studioLocation}</p>
                <div className="flex items-center gap-4 mt-2.5 text-xs font-mono-data uppercase tracking-[0.1em]">
                  {BRAND_INFO.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/65 hover:text-[#FF4D4D] transition-colors"
                    >
                      {social.label} ↗
                    </a>
                  ))}
                </div>
              </div>
              <p className="font-mono-data text-xs text-white/45">
                {BRAND_INFO.hours}
              </p>
            </div>
          </div>
        </div>

        {/* Footer row */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/45">
          <span>
            {BRAND_INFO.legalName} — {BRAND_INFO.tagline}
          </span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
