import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
  useCallback,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { drawHalftoneWave } from '@/utils/halftoneWave';

gsap.registerPlugin(ScrollTrigger);

export interface RouteState {
  path: string;
  preselectedService?: string;
}

interface RouterContextValue {
  path: string;
  preselectedService: string | null;
  navigate: (to: string, options?: { service?: string; origin?: { x: number; y: number } }) => void;
  clearPreselectedService: () => void;
  isTransitioning: boolean;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizeHashPath(hash: string): string {
  if (!hash || hash === '#' || hash === '#/') return '/';
  const cleaned = hash.replace(/^#/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizeHashPath(window.location.hash) : '/'
  );
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const nextPath = normalizeHashPath(window.location.hash);
      setPath(nextPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keep transition canvas sized to viewport
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext('2d');
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { service?: string; origin?: { x: number; y: number } }) => {
      const targetPath = to.startsWith('/') ? to : `/${to}`;
      if (options?.service) {
        setPreselectedService(options.service);
      }

      if (targetPath === path && !options?.service) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');

      if (prefersReduced || !canvas || !ctx) {
        window.location.hash = `#${targetPath}`;
        setPath(targetPath);
        window.scrollTo({ top: 0, behavior: 'auto' });
        requestAnimationFrame(() => ScrollTrigger.refresh());
        return;
      }

      activeTlRef.current?.kill();
      setIsTransitioning(true);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      gsap.set(canvas, { display: 'block', pointerEvents: 'all' });

      const coverState = { p: 0 };
      const revealState = { p: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          ctx.clearRect(0, 0, w, h);
          gsap.set(canvas, { display: 'none', pointerEvents: 'none' });
          setIsTransitioning(false);
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        },
      });

      // Phase 1: Halftone dot-wave sweeps down to cover the current page
      tl.to(coverState, {
        p: 1,
        duration: 0.56,
        ease: 'power3.inOut',
        onUpdate: () => {
          drawHalftoneWave(ctx, w, h, coverState.p, {
            bgColor: '#0D0D0D',
            accentColor: '#FF0000',
            rimColor: '#F5F4F2',
            revealOut: false,
          });
        },
      })
        // Swap route cleanly while screen is fully covered
        .add(() => {
          window.location.hash = `#${targetPath}`;
          setPath(targetPath);
          window.scrollTo({ top: 0, behavior: 'auto' });
        })
        .to({}, { duration: 0.08 })
        // Phase 2: Halftone dot-wave clears downward to unveil the new page
        .to(revealState, {
          p: 1,
          duration: 0.54,
          ease: 'power3.inOut',
          onUpdate: () => {
            drawHalftoneWave(ctx, w, h, revealState.p, {
              bgColor: '#0D0D0D',
              accentColor: '#FF0000',
              rimColor: '#F5F4F2',
              revealOut: true,
            });
          },
        });

      activeTlRef.current = tl;
    },
    [path]
  );

  const clearPreselectedService = useCallback(() => {
    setPreselectedService(null);
  }, []);

  return (
    <RouterContext.Provider
      value={{ path, preselectedService, navigate, clearPreselectedService, isTransitioning }}
    >
      {children}
      {/* Full-screen halftone dot-wave page transition canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ display: 'none' }}
        className="fixed inset-0 z-[150] w-full h-full pointer-events-none"
      />
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within RouterProvider');
  return ctx;
}

interface CircleLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  service?: string;
}

export function CircleLink({ to, service, onClick, children, ...rest }: CircleLinkProps) {
  const { navigate } = useRouter();
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.(e);
        navigate(to, { service, origin: { x: e.clientX, y: e.clientY } });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
