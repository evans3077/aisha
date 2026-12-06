import { ReactNode, useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReveal(
  threshold = 0.01,
  rootMargin = '200px 0px 350px 0px'
) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (visible || typeof window === 'undefined') {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      // Reveal if in viewport, within 350px below viewport, or already scrolled above
      if (rect.top <= window.innerHeight + 350) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkPosition();
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 350) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [threshold, rootMargin, visible]);

  return { ref, visible };
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, visible } = useReveal(0.01, '200px 0px 350px 0px');

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '180ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${Math.min(delay, 60)}ms`,
      }}
      className={`${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  range?: number;
  className?: string;
}

export function ParallaxFrame({
  children,
  range = 18,
  className = '',
}: ParallaxFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (window.innerWidth < 768) {
        setOffsetY(0);
        return;
      }

      const el = frameRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elCenter = rect.top + rect.height / 2;
      const normalized = Math.max(
        -1,
        Math.min(1, (elCenter - viewportCenter) / (window.innerHeight * 0.75))
      );
      setOffsetY(Number((normalized * range).toFixed(2)));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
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
      <div
        style={{
          transform: offsetY === 0 ? undefined : `translate3d(0, ${offsetY}px, 0)`,
          willChange: offsetY === 0 ? undefined : 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
