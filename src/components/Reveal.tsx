import { ReactNode, useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReveal(
  threshold = 0.01,
  rootMargin = '250px 0px 400px 0px'
) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (visible || typeof window === 'undefined') {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 400) {
      setVisible(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 400) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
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
  const { ref, visible } = useReveal(0.01, '250px 0px 400px 0px');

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
  range = 14,
  className = '',
}: ParallaxFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const inner = innerRef.current;
      const outer = frameRef.current;
      if (!inner || !outer) return;

      if (window.innerWidth < 768) {
        if (inner.style.transform) {
          inner.style.transform = '';
          inner.style.willChange = '';
        }
        return;
      }

      const rect = outer.getBoundingClientRect();
      // Skip DOM transform writes when far outside viewport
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
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
