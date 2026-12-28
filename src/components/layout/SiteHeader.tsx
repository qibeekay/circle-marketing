import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { BRAND_INFO } from "@/data/siteConfig";
import { CircleLogo } from "@/components/ui/CircleLogo";
import { CircleLink, useRouter } from "@/context/RouterContext";
import { useTheme } from "@/context/ThemeContext";

interface SiteHeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
}

const LINKS = [
  { label: "SERVICES", to: "/services" },
  { label: "WORK", to: "/work" },
  { label: "ABOUT", to: "/about" },
  { label: "CONTACT", to: "/contact" },
];

/**
 * Adaptive navbar preserving the exact max-w-[1600px] grid width and spacing:
 * - Two synchronized fixed bars share the exact same container (`max-w-[1600px] mx-auto px-5 md:px-10 lg:px-12`):
 *   1. True-color layer: keeps the red Circle logo and red active link accents untouched.
 *   2. Blended layer (`mix-blend-difference`): blends "Marketing", the theme switcher,
 *      and the hamburger menu button seamlessly into whatever page section scrolls beneath.
 */
export function SiteHeader({ menuOpen, onToggleMenu }: SiteHeaderProps) {
  const { path } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let ticking = false;
    const syncScroll = () => {
      ticking = false;
      const next = window.scrollY > 72;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(syncScroll);
      }
    };
    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const barPadding = scrolled ? "py-4" : "py-5 md:py-7";

  return (
    <>
      {/* LAYER 1: True-Color Layer (Red Logo + Desktop Nav Links) */}
      <header
        className={`fixed top-0 inset-x-0 z-50 pointer-events-none transition-[padding] duration-300 ${barPadding}`}
      >
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 lg:px-12 flex items-center justify-between gap-6">
          {/* Left: Red Logo + transparent spacer matching "Marketing" */}
          <CircleLink
            to="/"
            aria-label={`${BRAND_INFO.shortName} Marketing home`}
            className="pointer-events-auto flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <CircleLogo
              size={30}
              className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <span className="font-display text-base md:text-lg font-extrabold tracking-[-0.03em] opacity-0 select-none">
              Marketing
            </span>
          </CircleLink>

          {/* Right: Desktop Nav Links + invisible width spacers matching Theme & Menu buttons */}
          <div className="relative flex items-center shrink-0">
            <nav
              aria-label="Primary navigation"
              aria-hidden={scrolled}
              className={`hidden md:flex items-center gap-8 lg:gap-11 mr-4 md:mr-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                scrolled
                  ? "opacity-0 -translate-y-3 pointer-events-none select-none"
                  : "opacity-100 translate-y-0 pointer-events-auto"
              }`}
            >
              {LINKS.map((link) => {
                const active = path.startsWith(link.to);
                return (
                  <CircleLink
                    key={link.to}
                    to={link.to}
                    tabIndex={scrolled ? -1 : 0}
                    className={`relative text-[11px] font-bold tracking-[0.09em] whitespace-nowrap shrink-0 py-1 transition-colors ${
                      active
                        ? "text-[#FF0000]"
                        : "text-primary hover:text-[#FF0000]"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-1 h-1 rounded-full bg-[#FF0000] transition-opacity duration-200 ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </CircleLink>
                );
              })}
            </nav>

            {/* Exact spacers so nav links align identically next to the blended buttons */}
            <div aria-hidden="true" className="w-9 h-9 shrink-0" />
            <div
              aria-hidden="true"
              className={`transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 ${
                scrolled || menuOpen
                  ? "w-11 h-11 ml-4 md:ml-6"
                  : "w-11 h-11 ml-4 md:w-0 md:h-0 md:ml-0"
              }`}
            />
          </div>
        </div>
      </header>

      {/* LAYER 2: Background-Blended Layer ("Marketing" + Theme Switcher + Menu Button) */}
      <div
        className={`fixed top-0 inset-x-0 z-50 pointer-events-none mix-blend-difference text-white transition-[padding] duration-300 ${barPadding}`}
      >
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 lg:px-12 flex items-center justify-between gap-6">
          {/* Left: Invisible logo spacer + Blended "Marketing" text */}
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <CircleLogo size={30} className="opacity-0 pointer-events-none" />
            <CircleLink
              to="/"
              tabIndex={-1}
              aria-hidden="true"
              className="pointer-events-auto font-display text-base md:text-lg font-extrabold tracking-[-0.03em] text-white"
            >
              Marketing
            </CircleLink>
          </div>

          {/* Right: Blended Theme Switcher & Blended Hamburger Menu Button */}
          <div className="relative flex items-center shrink-0">
            {/* Compact Blended Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              className="pointer-events-auto w-9 h-9 rounded-full border border-white/35 hover:border-white hover:bg-white hover:text-black flex items-center justify-center transition-all duration-300 shrink-0"
            >
              {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
            </button>

            {/* Animated Blended Hamburger Menu Button */}
            <button
              type="button"
              onClick={onToggleMenu}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              className={`pointer-events-auto relative rounded-full border border-white/40 bg-white text-black hover:bg-transparent hover:text-white flex flex-col items-center justify-center gap-1.25 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 ${
                scrolled || menuOpen
                  ? "w-11 h-11 ml-4 md:ml-6 opacity-100 scale-100"
                  : "w-11 h-11 ml-4 opacity-100 scale-100 md:opacity-0 md:scale-75 md:pointer-events-none md:w-0 md:h-0 md:ml-0 md:border-0 md:overflow-hidden"
              }`}
            >
              <span
                className={`block w-4 h-[1.75px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen ? "translate-y-[3.4px] rotate-45" : ""
                }`}
              />
              <span
                className={`block w-4 h-[1.75px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen ? "translate-y-[-3.4px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
