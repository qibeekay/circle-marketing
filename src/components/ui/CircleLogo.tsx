import { BRAND_LOGO_URL } from '@/data/siteConfig';

interface CircleLogoProps {
  size?: number;
  className?: string;
}

/**
 * Renders the official Circle brand logo using lossless WebP (4.9 KB) with
 * optimized PNG fallback, preserving its exact 383:327 proportions.
 */
export function CircleLogo({ size = 32, className = '' }: CircleLogoProps) {
  if (BRAND_LOGO_URL) {
    const webpUrl = BRAND_LOGO_URL.endsWith('.png')
      ? BRAND_LOGO_URL.replace(/\.png$/, '.webp')
      : null;

    return (
      <picture className="shrink-0 select-none inline-block">
        {webpUrl && <source type="image/webp" srcSet={webpUrl} />}
        <img
          src={BRAND_LOGO_URL}
          alt="Circle logo"
          width={Math.round((size * 383) / 327)}
          height={size}
          decoding="async"
          fetchPriority="high"
          style={{ height: size, width: 'auto' }}
          className={`object-contain shrink-0 select-none block ${className}`}
        />
      </picture>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 select-none ${className}`}
    >
      <circle cx="50" cy="50" r="50" fill="#FF0000" />
      <path
        d="M66.5 34.5C61.8 29.8 55.4 27 48.2 27C33.7 27 22 38.4 22 52.5C22 66.6 33.7 78 48.2 78C56.1 78 63.1 74.6 67.8 69.2"
        stroke="#FFFFFF"
        strokeWidth="12.5"
        strokeLinecap="round"
      />
      <circle cx="71.5" cy="65.5" r="8.5" fill="#0D0D0D" />
    </svg>
  );
}
