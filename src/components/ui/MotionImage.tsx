import { useState } from 'react';

interface MotionImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fallbackTitle?: string;
}

/**
 * Lazy-loaded image wrapper with async decoding, referrerPolicy protection,
 * and a styled architectural fallback if an asset ever fails to load.
 */
export function MotionImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  loading = 'lazy',
  decoding = 'async',
  fallbackTitle,
}: MotionImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#1C1C1C] via-[#3A0C0C] to-[#0D0D0D] flex items-end p-6 ${wrapperClassName}`}
      >
        <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#FF0000]/90" />
        <span className="text-white/90 text-sm font-medium">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-elevated ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]`}
      />
    </div>
  );
}
