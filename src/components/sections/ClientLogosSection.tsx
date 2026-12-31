import { ArrowUpRight } from 'lucide-react';
import { CLIENT_LOGOS } from '@/data/portfolioAssets';
import { CircleLink } from '@/context/RouterContext';

interface ClientLogosSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  showIndustriesTicker?: boolean;
  industries?: readonly string[];
  className?: string;
}

/**
 * Architectural editorial client brand ledger.
 * Zero SaaS white cards: flush hairline cells directly on the editorial canvas,
 * monochrome ink/chalk marks at rest that reveal authentic brand color on hover.
 */
export function ClientLogosSection({
  eyebrow = 'Brands We’ve Worked With · 25+ Clients',
  heading = 'Trusted across energy, real estate, beauty, tech & trade.',
  subheading = 'A curated index of brands and media platforms from our portfolio of 25+ clients across Nigeria and beyond.',
  showIndustriesTicker = false,
  industries = [],
  className = '',
}: ClientLogosSectionProps) {
  return (
    <section
      aria-label="Brands we have worked with"
      className={`bg-canvas border-b border-hairline ${className}`}
    >
      {/* Editorial Header */}
      <div className="max-w-[1520px] mx-auto px-6 md:px-12 pt-20 md:pt-28 pb-12 md:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              {eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.04em] leading-[0.98] text-primary text-balance">
              {heading}
            </h2>
          </div>

          <div className="space-y-3 max-w-sm">
            <p className="text-sm sm:text-[15px] text-secondary leading-relaxed">
              {subheading}
            </p>
            <div className="flex items-center gap-2 font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000]" aria-hidden="true" />
              <span>Hover mark to inspect</span>
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Hairline Brand Ledger (No floating white boxes) */}
      <div className="border-t border-hairline">
        <div className="max-w-[1520px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {CLIENT_LOGOS.map((logo, idx) => {
            const isCaseStudy = logo.id === 'energy-hack';
            const cellClasses = [
              'group relative h-44 sm:h-52 px-6 py-5 flex flex-col justify-between overflow-hidden',
              'border-b lg:border-b-0 border-r border-hairline transition-colors duration-300',
              'hover:bg-surface/75',
              // Remove right border on last column per breakpoint
              idx % 2 === 1 ? 'max-md:border-r-0' : '',
              idx % 3 === 2 ? 'md:max-lg:border-r-0' : '',
              idx === CLIENT_LOGOS.length - 1 ? 'lg:border-r-0' : '',
              // Remove bottom border on final row on mobile/tablet because outer section already has border-b
              idx >= 4 ? 'max-md:border-b-0' : '',
              idx >= 3 ? 'md:max-lg:border-b-0' : '',
            ]
              .filter(Boolean)
              .join(' ');

            const inner = (
              <>
                {/* Top Hairline Sweep Accent */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#FF0000] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                {/* Top Corner Editorial Index & Sector */}
                <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono-data uppercase tracking-[0.12em]">
                  <span className="text-muted group-hover:text-brand-red-safe transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="text-muted/80 truncate text-right">
                    {logo.industry}
                  </span>
                </div>

                {/* Centered Mark: Editorial Monochrome at Rest -> Full Brand Color on Hover */}
                <div className="relative z-10 flex-1 flex items-center justify-center py-3">
                  <picture className="flex items-center justify-center w-full h-full">
                    <source type="image/webp" srcSet={logo.webpSrc} />
                    <img
                      src={logo.pngSrc}
                      alt={`${logo.name} logo`}
                      loading="lazy"
                      decoding="async"
                      className={`max-h-14 sm:max-h-16 max-w-[144px] w-auto h-auto object-contain select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] ${
                        logo.darkSurface
                          ? 'rounded-full ring-1 ring-black/10 dark:ring-white/15 grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100'
                          : 'grayscale brightness-[0.14] contrast-150 opacity-70 dark:invert dark:brightness-200 dark:opacity-80 group-hover:filter-none group-hover:opacity-100 dark:group-hover:invert-0 dark:group-hover:brightness-100'
                      }`}
                    />
                  </picture>
                </div>

                {/* Bottom Brand Caption */}
                <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
                  <span className="font-display text-xs font-semibold tracking-[-0.015em] text-secondary group-hover:text-primary transition-colors truncate">
                    {logo.name}
                  </span>
                  {isCaseStudy ? (
                    <span className="inline-flex items-center gap-0.5 font-mono-data text-[10px] uppercase tracking-[0.1em] text-brand-red-safe shrink-0">
                      <span>Case</span>
                      <ArrowUpRight size={11} />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-hairline-strong group-hover:bg-[#FF0000] transition-colors shrink-0"
                    />
                  )}
                </div>
              </>
            );

            if (isCaseStudy) {
              return (
                <CircleLink
                  key={logo.id}
                  to="/work/the-energy-hack-podcast"
                  data-cursor="Case Study"
                  className={cellClasses}
                >
                  {inner}
                </CircleLink>
              );
            }

            return (
              <div key={logo.id} className={cellClasses}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>

      {/* Optional Architectural Sector Marquee Strip (replaces generic pill tags) */}
      {showIndustriesTicker && industries.length > 0 && (
        <div
          aria-label="Industries served"
          className="border-t border-hairline py-4.5 overflow-hidden bg-surface/55"
        >
          <div className="animate-marquee items-center gap-10">
            {[...industries, ...industries].map((sector, i) => {
              const num = String((i % industries.length) + 1).padStart(2, '0');
              return (
                <div
                  key={`${sector}-${i}`}
                  className="flex items-center gap-3.5 whitespace-nowrap shrink-0"
                >
                  <span className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-brand-red-safe">
                    {num}
                  </span>
                  <span className="font-display text-sm sm:text-base font-bold tracking-[-0.02em] text-primary">
                    {sector}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-muted/45 font-mono-data text-xs pl-3"
                  >
                    /
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
