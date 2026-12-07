import { RefObject, useEffect, useState } from 'react';

interface SectionReadingProgressProps {
  targetRef: RefObject<HTMLElement | null>;
  label?: string;
  resetKey?: string | number;
  className?: string;
}

/**
 * Minimal, rAF-throttled reading depth bar + tabular % indicator
 * designed for sticky left-column editorial rails.
 */
export function SectionReadingProgress({
  targetRef,
  label = 'Reading Progress',
  resetKey,
  className = 'mt-5',
}: SectionReadingProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const computeProgress = () => {
      rafId = 0;
      const el = targetRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight * 0.65);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.25);
      const next = Math.max(0, Math.min(100, Math.round((passed / totalScrollable) * 100)));
      setProgress((prev) => (prev === next ? prev : next));
    };

    const scheduleCompute = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeProgress);
      }
    };

    rafId = window.requestAnimationFrame(computeProgress);
    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [targetRef, resetKey]);

  const fillScale = Math.max(0.04, progress / 100);

  return (
    <div className={className}>
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]">
        <span>{label}</span>
        <span className="tabular-nums text-[#5C1319]">{progress}%</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-[#E4E0D8]" aria-hidden="true">
        <div
          style={{ transform: `scaleX(${fillScale})` }}
          className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}

/**
 * Tracks scroll depth inside slide-over article & speech reader drawers
 * with a single rAF-throttled scroll listener.
 */
export function useContainerScrollProgress(
  scrollContainerRef: RefObject<HTMLElement | null>,
  resetKey?: string | number
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const el = scrollContainerRef.current;
    if (!el) return;

    let rafId = 0;

    const computeScroll = () => {
      rafId = 0;
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      if (maxScroll <= 4) {
        setProgress((prev) => (prev === 100 ? prev : 100));
        return;
      }
      const next = Math.max(0, Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
      setProgress((prev) => (prev === next ? prev : next));
    };

    const scheduleCompute = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeScroll);
      }
    };

    rafId = window.requestAnimationFrame(computeScroll);
    el.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });

    return () => {
      el.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [scrollContainerRef, resetKey]);

  return progress;
}

export function DrawerProgressHairline({ progress }: { progress: number }) {
  const fillScale = Math.max(0.04, progress / 100);
  return (
    <div aria-hidden="true" className="h-[3px] w-full overflow-hidden bg-[#E4E0D8]">
      <div
        style={{ transform: `scaleX(${fillScale})` }}
        className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
      />
    </div>
  );
}
