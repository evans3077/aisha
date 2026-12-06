import { RefObject, useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';

interface NextStepCountdownProps {
  eyebrow?: string;
  targetTitle: string;
  onContinue: () => void;
  resetKey?: string | number;
  durationSeconds?: number;
  variant?: 'banner' | 'compact';
  scrollContainerRef?: RefObject<HTMLElement | null>;
}

const RING_RADIUS = 16;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function NextStepCountdown({
  eyebrow = 'Up Next',
  targetTitle,
  onContinue,
  resetKey,
  durationSeconds = 10,
  variant = 'banner',
  scrollContainerRef,
}: NextStepCountdownProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onContinueRef = useRef(onContinue);
  onContinueRef.current = onContinue;

  const durationMs = durationSeconds * 1000;
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const hasBeenSeenRef = useRef(false);
  const triggeredRef = useRef(false);

  // Reset countdown whenever target chapter/article/page changes
  useEffect(() => {
    setInView(false);
    setElapsedMs(0);
    setPaused(false);
    hasBeenSeenRef.current = false;
    triggeredRef.current = false;
  }, [resetKey, targetTitle]);

  // Activate only when scrolled into view; automatically pause if user scrolls back up
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          hasBeenSeenRef.current = true;
          setInView(true);
        } else {
          setInView(false);
          if (hasBeenSeenRef.current) {
            setPaused(true);
          }
        }
      },
      {
        root: scrollContainerRef?.current ?? null,
        threshold: 0.15,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [scrollContainerRef, resetKey]);

  // Smooth 60fps countdown ticker while inView && !paused
  useEffect(() => {
    if (!inView || paused || triggeredRef.current) return;

    let rafId = 0;
    let lastTime = performance.now();
    let localElapsed = elapsedMs;

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      localElapsed = Math.min(durationMs, localElapsed + delta);
      setElapsedMs(localElapsed);

      if (localElapsed >= durationMs) {
        if (!triggeredRef.current) {
          triggeredRef.current = true;
          onContinueRef.current();
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [inView, paused, durationMs, resetKey]);

  const progress = Math.max(0, Math.min(1, elapsedMs / durationMs));
  const secondsLeft = Math.max(0, Math.ceil((durationMs - elapsedMs) / 1000));
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  const handleContinueNow = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    onContinueRef.current();
  };

  if (variant === 'compact') {
    return (
      <div
        ref={containerRef}
        onPointerDown={() => setPaused(true)}
        className="relative overflow-hidden border border-[#D99B26]/50 bg-[#5C1319] p-4 text-white sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
              <svg
                className="h-10 w-10 -rotate-90"
                viewBox="0 0 40 40"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(250,249,246,0.2)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <span className="absolute text-[11px] font-bold tabular-nums text-[#D99B26]">
                {secondsLeft}s
              </span>
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D99B26]">
                {eyebrow}
              </p>
              <p className="truncate font-serif text-base font-bold text-white">
                {paused
                  ? `Paused · ${targetTitle}`
                  : `Continuing to ${targetTitle} in ${secondsLeft}s...`}
              </p>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5 shrink-0"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#FAF9F6]/35 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:border-[#D99B26] hover:text-[#D99B26] whitespace-nowrap"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleContinueNow}
              className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#D99B26] px-4 text-xs font-bold uppercase tracking-[0.12em] text-[#161618] transition-colors hover:bg-white whitespace-nowrap"
            >
              <span>Continue Now</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Coastal Gold Bottom Progress Hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15"
        >
          <div
            style={{ transform: `scaleX(${progress})` }}
            className="h-full w-full origin-left bg-[#D99B26] will-change-transform"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={() => setPaused(true)}
      className="relative overflow-hidden border-y border-[#D99B26]/40 bg-[#5C1319] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4 min-w-0">
            {/* Live Countdown Ring */}
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <svg
                className="h-12 w-12 -rotate-90"
                viewBox="0 0 40 40"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(250,249,246,0.22)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <span className="absolute text-xs font-bold tabular-nums text-[#D99B26]">
                {secondsLeft}s
              </span>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]">
                {eyebrow}
              </p>
              <p className="mt-0.5 font-serif text-lg font-bold leading-snug text-white sm:text-xl">
                {paused
                  ? `Paused · Next: ${targetTitle}`
                  : `Continuing to ${targetTitle} in ${secondsLeft}s...`}
              </p>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-3 shrink-0"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#FAF9F6]/40 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:border-[#D99B26] hover:text-[#D99B26] whitespace-nowrap"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleContinueNow}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#D99B26] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#161618] transition-colors hover:bg-white whitespace-nowrap"
            >
              <span>Continue Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Animated Gold Progress Bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15"
      >
        <div
          style={{ transform: `scaleX(${progress})` }}
          className="h-full w-full origin-left bg-[#D99B26] will-change-transform"
        />
      </div>
    </div>
  );
}
