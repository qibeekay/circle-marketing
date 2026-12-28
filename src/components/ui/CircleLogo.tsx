import { BRAND_LOGO_URL } from '@/data/siteConfig';

interface CircleLogoProps {
  size?: number;
  className?: string;
}

/**
 * Circle brand mark: a #FF0000 circle with a white lowercase "c" and a black dot.
 * If BRAND_LOGO_URL is configured in src/data/siteConfig.ts, renders the exact
 * uploaded image asset untouched without redrawing or distorting it.
 */
export function CircleLogo({ size = 34, className = '' }: CircleLogoProps) {
  if (BRAND_LOGO_URL) {
    return (
      <img
        src={BRAND_LOGO_URL}
        alt="Circle logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`object-contain shrink-0 select-none ${className}`}
      />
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
