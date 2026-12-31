import { CLIENT_LOGOS } from '@/data/portfolioAssets';

interface ClientLogosSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  className?: string;
}

/**
 * Dedicated client logo showcase displaying actual brand marks from the
 * Circle HQ Marketing portfolio (Design Note #7 & Page 4 "Brands We've Worked With").
 */
export function ClientLogosSection({
  eyebrow = 'Brands we’ve worked with',
  heading = 'Trusted across energy, real estate, beauty, tech & trade.',
  subheading = 'A selection of brands and media platforms from our portfolio of 25+ clients.',
  className = '',
}: ClientLogosSectionProps) {
  return (
    <section
      aria-label="Brands we have worked with"
      className={`bg-canvas border-b border-hairline py-20 md:py-24 px-6 md:px-12 ${className}`}
    >
      <div className="max-w-[1520px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              {eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] leading-[1.03] text-primary text-balance">
              {heading}
            </h2>
          </div>
          <p className="text-sm text-secondary max-w-sm leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {CLIENT_LOGOS.map((logo) => (
            <div
              key={logo.id}
              title={logo.name}
              className="group relative h-28 sm:h-32 rounded-md bg-white border border-black/10 dark:border-white/15 px-5 py-4 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF0000]/60 shadow-xs"
            >
              <picture className="flex items-center justify-center w-full h-full">
                <source type="image/webp" srcSet={logo.webpSrc} />
                <img
                  src={logo.pngSrc}
                  alt={`${logo.name} logo`}
                  loading="lazy"
                  decoding="async"
                  className={`max-h-16 sm:max-h-[70px] max-w-[150px] w-auto h-auto object-contain select-none transition-transform duration-300 group-hover:scale-105 ${
                    logo.darkSurface ? 'rounded-full' : ''
                  }`}
                />
              </picture>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
