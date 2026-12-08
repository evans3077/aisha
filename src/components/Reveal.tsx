import { ReactNode, useEffect, useRef } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReveal(
  _threshold = 0.01,
  _rootMargin = '250px 0px 400px 0px'
) {
  const ref = useRef<HTMLDivElement | null>(null);
  return { ref, visible: true };
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>;
}

interface ParallaxFrameProps {
  children: ReactNode;
  range?: number;
  className?: string;
}

export function ParallaxFrame({
  children,
  range = 14,
  className = '',
}: ParallaxFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Skip scroll listeners completely on mobile viewports (< 768px) or reduced motion
    if (prefersReducedMotion() || typeof window === 'undefined' || window.innerWidth < 768) {
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const inner = innerRef.current;
      const outer = frameRef.current;
      if (!inner || !outer || window.innerWidth < 768) return;

      const rect = outer.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) {
        return;
      }

      const viewportCenter = window.innerHeight / 2;
      const elCenter = rect.top + rect.height / 2;
      const normalized = Math.max(
        -1,
        Math.min(1, (elCenter - viewportCenter) / (window.innerHeight * 0.75))
      );
      const offsetY = Number((normalized * range).toFixed(1));
      inner.style.willChange = 'transform';
      inner.style.transform = `translate3d(0, ${offsetY}px, 0)`;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [range]);

  return (
    <div ref={frameRef} className={className}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
