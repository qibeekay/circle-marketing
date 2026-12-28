import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { BRAND_INFO } from '@/data/siteConfig';
import { CircleLogo } from '@/components/ui/CircleLogo';
import { CircleLink, useRouter } from '@/context/RouterContext';
import { useTheme } from '@/context/ThemeContext';

interface SiteHeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
}

const LINKS = [
  { label: 'SERVICES', to: '/services' },
  { label: 'WORK', to: '/work' },
  { label: 'ABOUT', to: '/about' },
  { label: 'CONTACT', to: '/contact' },
];

/**
 * Anakle-inspired adaptive navbar:
 * - At the top of the page: clean CircleHq mark left, crisp uppercase links right.
 * - On scroll: nav links smoothly hide away and the animated hamburger button
 *   reveals cleanly to open the full-screen menu overlay.
 * - On mobile: always shows the animated hamburger menu button.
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
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-4 bg-transparent'
          : 'py-5 md:py-7 bg-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 lg:px-12 flex items-center justify-between gap-6">
        {/* Left: Brand Lockup */}
        <CircleLink
          to="/"
          aria-label={`${BRAND_INFO.shortName} home`}
          className={`flex items-center gap-2.5 whitespace-nowrap shrink-0 group transition-all duration-300 ${
            scrolled
              ? 'px-3.5 py-1.5 rounded-full bg-canvas/85 backdrop-blur-md border border-hairline'
              : ''
          }`}
        >
          <CircleLogo
            size={26}
            className="transition-transform duration-500 group-hover:rotate-180"
          />
          <span className="font-display text-base md:text-lg font-extrabold tracking-[-0.03em] text-primary">
            {BRAND_INFO.shortName}
          </span>
        </CircleLink>

        {/* Right: Adaptive Links (top) -> Animated Hamburger (on scroll & mobile) */}
        <div className="relative flex items-center gap-4 md:gap-6 shrink-0">
          {/* Desktop nav links — visible only at top of page */}
          <nav
            aria-label="Primary navigation"
            aria-hidden={scrolled}
            className={`hidden md:flex items-center gap-8 lg:gap-11 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              scrolled
                ? 'opacity-0 -translate-y-3 pointer-events-none select-none'
                : 'opacity-100 translate-y-0 pointer-events-auto'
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
                    active ? 'text-[#FF0000]' : 'text-primary hover:text-[#FF0000]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-1 h-1 rounded-full bg-[#FF0000] transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </CircleLink>
              );
            })}
          </nav>

          {/* Compact Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-primary hover:border-[#FF0000] transition-all duration-300 shrink-0 ${
              scrolled
                ? 'bg-canvas/85 backdrop-blur-md border border-hairline-strong'
                : 'border border-hairline'
            }`}
          >
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          </button>

          {/* Animated Hamburger Menu Button — always on mobile, reveals smoothly on desktop when scrolled */}
          <button
            type="button"
            onClick={onToggleMenu}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`relative w-11 h-11 rounded-full bg-[#111110] dark:bg-[#F2F0EC] text-[#F2F0EC] dark:text-[#111110] hover:bg-[#FF0000] dark:hover:bg-[#FF0000] dark:hover:text-white flex flex-col items-center justify-center gap-[5px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 shadow-md ${
              scrolled || menuOpen
                ? 'opacity-100 scale-100 pointer-events-auto'
                : 'opacity-100 scale-100 md:opacity-0 md:scale-75 md:pointer-events-none md:w-0 md:h-0 md:overflow-hidden'
            }`}
          >
            <span
              className={`block w-4 h-[1.75px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? 'translate-y-[3.4px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-4 h-[1.75px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? '-translate-y-[3.4px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
