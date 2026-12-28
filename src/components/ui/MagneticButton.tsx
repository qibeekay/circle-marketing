import { useRef, ReactNode } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  cursorLabel?: string;
  disabled?: boolean;
}

/**
 * Magnetic button wrapper powered by GSAP. Smoothly settles back on leave.
 * Automatically stays still on touch screens and reduced motion preferences.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  onClick,
  type = 'button',
  ariaLabel,
  cursorLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);

  const canMagnetize = () => {
    if (typeof window === 'undefined' || disabled) return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!canMagnetize() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    gsap.to(ref.current, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.3,
      ease: 'power3.out',
    });
  };

  const handleLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.45)',
    });
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0000] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}
