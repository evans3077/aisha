import { RefObject, useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';

interface NextStepCountdownProps {
  eyebrow?: string;
  targetTitle: string;
  onContinue: () => void;
  resetKey?: string | number;
  durationSeconds?: number;
  graceSeconds?: number;
  variant?: 'banner' | 'compact';
  scrollContainerRef?: RefObject<HTMLElement | null>;
}

const RING_RADIUS = 16;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const TICK_INTERVAL_MS = 200;

export function NextStepCountdown({
  eyebrow = 'Up Next',
  targetTitle,
  onContinue,
  resetKey,
  durationSeconds = 18,
  graceSeconds = 3.5,
  variant = 'banner',
  scrollContainerRef,
}: NextStepCountdownProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const onContinueRef = useRef(onContinue);
  onContinueRef.current = onContinue;

  const durationMs = durationSeconds * 1000;
  const graceMs = graceSeconds * 1000;

  const [inView, setInView] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  // Explicit override when user clicks "Resume" so pointer hover/focus/footer proximity doesn't block resuming
  const [userResumedActive, setUserResumedActive] = useState(false);

  // Reader-aware automatic pause states
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const [scrollingPaused, setScrollingPaused] = useState(false);
  const [footerPaused, setFooterPaused] = useState(false);
  const [formInputActive, setFormInputActive] = useState(false);
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden
  );

  // Display seconds in state (updates at most once per second instead of 10x/sec)
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [inGracePeriod, setInGracePeriod] = useState(true);

  const graceElapsedRef = useRef(0);
  const elapsedRef = useRef(0);
  const triggeredRef = useRef(false);
  const touchTimerRef = useRef<number | undefined>(undefined);
  const scrollTimerRef = useRef<number | undefined>(undefined);

  const syncVisualProgress = (currentElapsedMs: number) => {
    const progress = Math.max(0, Math.min(1, currentElapsedMs / durationMs));
    if (ringCircleRef.current) {
      ringCircleRef.current.style.strokeDashoffset = String(
        RING_CIRCUMFERENCE * (1 - progress)
      );
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress})`;
    }
  };

  // Reset countdown cleanly whenever target page/chapter changes
  useEffect(() => {
    graceElapsedRef.current = 0;
    elapsedRef.current = 0;
    triggeredRef.current = false;
    setSecondsLeft(durationSeconds);
    setInGracePeriod(true);
    setManualPaused(false);
    setUserResumedActive(false);
    setHoverPaused(false);
    setFocusPaused(false);
    setTouchPaused(false);
    setFooterPaused(false);
    syncVisualProgress(0);
  }, [resetKey, targetTitle, durationSeconds]);

  // Observe whether banner is visible in viewport without hijacking manualPaused
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          graceElapsedRef.current = 0;
          setInGracePeriod(true);
          setUserResumedActive(false);
        }
      },
      {
        root: scrollContainerRef?.current ?? null,
        threshold: 0.1,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [scrollContainerRef, resetKey]);

  // Observe page footer: pause only when user is actively browsing inside footer or scrolled well into it
  useEffect(() => {
    if (scrollContainerRef || typeof document === 'undefined') {
      setFooterPaused(false);
      return;
    }

    const footerEl = document.querySelector('footer');
    if (!footerEl) return;

    let rafId = 0;
    let pointerInsideFooter = false;

    const evaluateFooter = () => {
      rafId = 0;
      const rect = footerEl.getBoundingClientRect();
      // Only pause from scroll position when footer covers a substantial lower portion of viewport (>35%)
      const scrolledDeepIntoFooter =
        rect.top < window.innerHeight * 0.65 && rect.bottom > 0;
      setFooterPaused(pointerInsideFooter || scrolledDeepIntoFooter);
    };

    const scheduleEval = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateFooter);
      }
    };

    const onFooterEnter = () => {
      pointerInsideFooter = true;
      setUserResumedActive(false);
      setFooterPaused(true);
    };
    const onFooterLeave = () => {
      pointerInsideFooter = false;
      scheduleEval();
    };
    const onFooterFocusIn = () => {
      pointerInsideFooter = true;
      setUserResumedActive(false);
      setFooterPaused(true);
    };
    const onFooterFocusOut = (e: FocusEvent) => {
      if (!footerEl.contains(e.relatedTarget as Node | null)) {
        pointerInsideFooter = false;
        scheduleEval();
      }
    };

    evaluateFooter();
    footerEl.addEventListener('mouseenter', onFooterEnter);
    footerEl.addEventListener('mouseleave', onFooterLeave);
    footerEl.addEventListener('focusin', onFooterFocusIn);
    footerEl.addEventListener('focusout', onFooterFocusOut);
    window.addEventListener('scroll', scheduleEval, { passive: true });
    window.addEventListener('resize', scheduleEval, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      footerEl.removeEventListener('mouseenter', onFooterEnter);
      footerEl.removeEventListener('mouseleave', onFooterLeave);
      footerEl.removeEventListener('focusin', onFooterFocusIn);
      footerEl.removeEventListener('focusout', onFooterFocusOut);
      window.removeEventListener('scroll', scheduleEval);
      window.removeEventListener('resize', scheduleEval);
    };
  }, [scrollContainerRef, resetKey]);

  // Pause during active scrolling, touch move, form input focus, or hidden tab (zero MutationObserver!)
  useEffect(() => {
    const scrollTarget: HTMLElement | Window =
      scrollContainerRef?.current ?? window;

    let scrollRaf = 0;
    const handleScrollActivity = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(() => {
          scrollRaf = 0;
          setScrollingPaused((prev) => (prev ? prev : true));
        });
      }
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setScrollingPaused(false);
      }, 900);
    };

    const handleTouchActivity = () => {
      setTouchPaused(true);
      if (touchTimerRef.current) {
        window.clearTimeout(touchTimerRef.current);
      }
      touchTimerRef.current = window.setTimeout(() => {
        setTouchPaused(false);
      }, 2000);
    };

    const handleVisibility = () => {
      setTabHidden(document.hidden);
    };

    const syncInputFocus = () => {
      const activeTag = document.activeElement?.tagName;
      setFormInputActive(
        activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT'
      );
    };

    syncInputFocus();
    scrollTarget.addEventListener('scroll', handleScrollActivity, { passive: true });
    scrollTarget.addEventListener('touchmove', handleTouchActivity, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('focusin', syncInputFocus);
    document.addEventListener('focusout', syncInputFocus);

    return () => {
      scrollTarget.removeEventListener('scroll', handleScrollActivity);
      scrollTarget.removeEventListener('touchmove', handleTouchActivity);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('focusin', syncInputFocus);
      document.removeEventListener('focusout', syncInputFocus);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    };
  }, [scrollContainerRef]);

  const modalPresentNow =
    !scrollContainerRef &&
    typeof document !== 'undefined' &&
    Boolean(document.querySelector('[aria-modal="true"]'));

  const isAmbientPaused =
    !userResumedActive &&
    (hoverPaused || focusPaused || touchPaused || scrollingPaused || footerPaused);

  const isPaused =
    manualPaused || isAmbientPaused || formInputActive || modalPresentNow || tabHidden;

  // Smart reader-aware countdown ticker: smooth ref-based bar/ring + 1Hz integer React updates
  useEffect(() => {
    if (!inView || isPaused || triggeredRef.current) return;

    let lastTime = performance.now();
    const intervalId = window.setInterval(() => {
      // Bail safely if a modal opened while banner is mounted
      if (
        !scrollContainerRef &&
        typeof document !== 'undefined' &&
        document.querySelector('[aria-modal="true"]')
      ) {
        return;
      }

      const now = performance.now();
      const delta = now - lastTime;
      lastTime = now;

      if (graceElapsedRef.current < graceMs) {
        graceElapsedRef.current = Math.min(graceMs, graceElapsedRef.current + delta);
        if (graceElapsedRef.current >= graceMs) {
          setInGracePeriod(false);
        }
        return;
      }

      const nextElapsed = Math.min(durationMs, elapsedRef.current + delta);
      elapsedRef.current = nextElapsed;
      syncVisualProgress(nextElapsed);

      const nextSeconds = Math.max(0, Math.ceil((durationMs - nextElapsed) / 1000));
      setSecondsLeft((prev) => (prev === nextSeconds ? prev : nextSeconds));

      if (nextElapsed >= durationMs && !triggeredRef.current) {
        triggeredRef.current = true;
        onContinueRef.current();
      }
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [inView, isPaused, graceMs, durationMs, scrollContainerRef, resetKey]);

  const handleTogglePause = () => {
    if (manualPaused || isAmbientPaused) {
      // User explicitly wants to resume right now: skip grace period and override hover/focus/footer edge pauses
      graceElapsedRef.current = graceMs;
      setInGracePeriod(false);
      setManualPaused(false);
      setHoverPaused(false);
      setFocusPaused(false);
      setTouchPaused(false);
      setFooterPaused(false);
      setUserResumedActive(true);
    } else {
      setUserResumedActive(false);
      setManualPaused(true);
    }
  };

  const handleContinueNow = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    onContinueRef.current();
  };

  const handleTouchBanner = () => {
    if (userResumedActive) return;
    setTouchPaused(true);
    if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    touchTimerRef.current = window.setTimeout(() => {
      setTouchPaused(false);
    }, 3000);
  };

  const showResumeControl = manualPaused || isAmbientPaused;

  const getStatusHeadline = (isCompact: boolean) => {
    if (manualPaused) {
      return isCompact ? `Paused · ${targetTitle}` : `Paused · Next: ${targetTitle}`;
    }
    if (footerPaused && !userResumedActive) {
      return isCompact ? `Paused · ${targetTitle}` : 'Paused while browsing footer';
    }
    if (isAmbientPaused || formInputActive || tabHidden) {
      return isCompact ? `Paused · ${targetTitle}` : `Auto-advance paused · Next: ${targetTitle}`;
    }
    if (inGracePeriod && !userResumedActive) {
      return isCompact
        ? `Next: ${targetTitle} (${secondsLeft}s)`
        : `Next · ${targetTitle} in ${secondsLeft}s`;
    }
    return isCompact
      ? `Opening ${targetTitle} in ${secondsLeft}s`
      : `Next · ${targetTitle} in ${secondsLeft}s`;
  };

  const containerInteractionProps = {
    onMouseEnter: () => {
      if (!userResumedActive) setHoverPaused(true);
    },
    onMouseLeave: () => {
      setHoverPaused(false);
      setUserResumedActive(false);
    },
    onFocusCapture: () => {
      if (!userResumedActive) setFocusPaused(true);
    },
    onBlurCapture: (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        setFocusPaused(false);
      }
    },
    onTouchStart: handleTouchBanner,
  };

  if (variant === 'compact') {
    return (
      <div
        ref={containerRef}
        {...containerInteractionProps}
        className="relative overflow-hidden border border-[#D99B26]/50 bg-[#5C1319] p-4 text-white sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5">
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
                  ref={ringCircleRef}
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                  className="transition-[stroke-dashoffset] duration-200 ease-linear"
                />
              </svg>
              <span className="absolute text-[11px] font-bold tabular-nums text-[#EAB34B]">
                {secondsLeft}s
              </span>
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EAB34B]">
                {eyebrow}
              </p>
              <p className="line-clamp-2 font-serif text-base font-bold leading-snug text-white">
                {getStatusHeadline(true)}
              </p>
            </div>
          </div>

          <div
            className="grid shrink-0 grid-cols-2 gap-2.5 sm:flex sm:items-center"
            onTouchStart={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleTogglePause}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 border border-[#FAF9F6]/40 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:border-[#D99B26] hover:text-[#EAB34B] whitespace-nowrap"
            >
              {showResumeControl ? (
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
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 bg-[#D99B26] px-4 text-xs font-bold uppercase tracking-[0.12em] text-[#161618] transition-colors hover:bg-white whitespace-nowrap"
            >
              <span>Open Next</span>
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
            ref={progressBarRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-200 ease-linear will-change-transform"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      {...containerInteractionProps}
      className="relative overflow-hidden border-y border-[#D99B26]/40 bg-[#5C1319] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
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
                  ref={ringCircleRef}
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                  className="transition-[stroke-dashoffset] duration-200 ease-linear"
                />
              </svg>
              <span className="absolute text-xs font-bold tabular-nums text-[#EAB34B]">
                {secondsLeft}s
              </span>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
                {eyebrow}
              </p>
              <p className="mt-0.5 font-serif text-lg font-bold leading-snug text-white sm:text-xl">
                {getStatusHeadline(false)}
              </p>
            </div>
          </div>

          <div
            className="grid shrink-0 grid-cols-2 gap-3 sm:flex sm:items-center"
            onTouchStart={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleTogglePause}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#FAF9F6]/40 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:border-[#D99B26] hover:text-[#EAB34B] whitespace-nowrap sm:px-5"
            >
              {showResumeControl ? (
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
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#D99B26] px-4 text-xs font-bold uppercase tracking-[0.14em] text-[#161618] transition-colors hover:bg-white whitespace-nowrap sm:px-6"
            >
              <span>Continue</span>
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
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-200 ease-linear will-change-transform"
        />
      </div>
    </div>
  );
}
