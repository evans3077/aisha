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
const TICK_INTERVAL_MS = 100;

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
  const onContinueRef = useRef(onContinue);
  onContinueRef.current = onContinue;

  const durationMs = durationSeconds * 1000;
  const graceMs = graceSeconds * 1000;

  const [inView, setInView] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  // Reader-aware automatic pause states
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const [scrollingPaused, setScrollingPaused] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [footerInteracting, setFooterInteracting] = useState(false);
  const [formInputActive, setFormInputActive] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden
  );

  const [graceElapsedMs, setGraceElapsedMs] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);

  const hasBeenSeenRef = useRef(false);
  const triggeredRef = useRef(false);
  const touchTimerRef = useRef<number | undefined>(undefined);
  const scrollTimerRef = useRef<number | undefined>(undefined);

  // Reset countdown whenever target chapter/article/page changes
  useEffect(() => {
    setInView(false);
    setGraceElapsedMs(0);
    setElapsedMs(0);
    setManualPaused(false);
    setHoverPaused(false);
    setFocusPaused(false);
    setTouchPaused(false);
    hasBeenSeenRef.current = false;
    triggeredRef.current = false;
  }, [resetKey, targetTitle]);

  // Observe countdown container visibility; pause if visitor scrolls back up away from it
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
          // Reset arrival grace period whenever visitor leaves and later returns
          setGraceElapsedMs(0);
          if (hasBeenSeenRef.current) {
            setManualPaused(true);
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

  // Observe page footer (when in main page flow) so visitors reading/exploring footer are never pulled away
  useEffect(() => {
    if (scrollContainerRef || typeof document === 'undefined') {
      setFooterInView(false);
      setFooterInteracting(false);
      return;
    }

    const footerEl = document.querySelector('footer');
    if (!footerEl) return;

    const checkFooterVisibility = () => {
      const rect = footerEl.getBoundingClientRect();
      const visible = rect.top < window.innerHeight - 20 && rect.bottom > 0;
      setFooterInView(visible);
    };

    let footerObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      footerObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          setFooterInView(entry.isIntersecting);
        },
        { threshold: 0.02 }
      );
      footerObserver.observe(footerEl);
    }

    const onFooterEnter = () => setFooterInteracting(true);
    const onFooterLeave = () => setFooterInteracting(false);
    const onFooterFocusIn = () => setFooterInteracting(true);
    const onFooterFocusOut = (e: FocusEvent) => {
      if (!footerEl.contains(e.relatedTarget as Node | null)) {
        setFooterInteracting(false);
      }
    };
    const onFooterTouch = () => {
      setFooterInteracting(true);
      if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
      touchTimerRef.current = window.setTimeout(() => {
        setFooterInteracting(false);
      }, 4000);
    };

    checkFooterVisibility();
    footerEl.addEventListener('mouseenter', onFooterEnter);
    footerEl.addEventListener('mouseleave', onFooterLeave);
    footerEl.addEventListener('focusin', onFooterFocusIn);
    footerEl.addEventListener('focusout', onFooterFocusOut);
    footerEl.addEventListener('touchstart', onFooterTouch, { passive: true });
    window.addEventListener('scroll', checkFooterVisibility, { passive: true });

    return () => {
      footerObserver?.disconnect();
      footerEl.removeEventListener('mouseenter', onFooterEnter);
      footerEl.removeEventListener('mouseleave', onFooterLeave);
      footerEl.removeEventListener('focusin', onFooterFocusIn);
      footerEl.removeEventListener('focusout', onFooterFocusOut);
      footerEl.removeEventListener('touchstart', onFooterTouch);
      window.removeEventListener('scroll', checkFooterVisibility);
    };
  }, [scrollContainerRef, resetKey]);

  // Pause during active scrolling, touch interaction, form input focus, modals, or hidden tab
  useEffect(() => {
    const scrollTarget: HTMLElement | Window =
      scrollContainerRef?.current ?? window;

    const handleScrollActivity = () => {
      setScrollingPaused(true);
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setScrollingPaused(false);
      }, 1200);
    };

    const handleTouchActivity = () => {
      setTouchPaused(true);
      if (touchTimerRef.current) {
        window.clearTimeout(touchTimerRef.current);
      }
      touchTimerRef.current = window.setTimeout(() => {
        setTouchPaused(false);
      }, 2200);
    };

    const handleVisibility = () => {
      setTabHidden(document.hidden);
    };

    const syncInputAndModal = () => {
      const activeTag = document.activeElement?.tagName;
      setFormInputActive(
        activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT'
      );
      if (!scrollContainerRef) {
        setModalOpen(Boolean(document.querySelector('[aria-modal="true"]')));
      }
    };

    syncInputAndModal();

    scrollTarget.addEventListener('scroll', handleScrollActivity, { passive: true });
    scrollTarget.addEventListener('touchmove', handleTouchActivity, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('focusin', syncInputAndModal);
    document.addEventListener('focusout', syncInputAndModal);

    let observer: MutationObserver | undefined;
    if (!scrollContainerRef && typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(syncInputAndModal);
      observer.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      scrollTarget.removeEventListener('scroll', handleScrollActivity);
      scrollTarget.removeEventListener('touchmove', handleTouchActivity);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('focusin', syncInputAndModal);
      document.removeEventListener('focusout', syncInputAndModal);
      observer?.disconnect();
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    };
  }, [scrollContainerRef]);

  const isFooterPaused = footerInView || footerInteracting;
  const isInteractionPaused =
    hoverPaused || focusPaused || touchPaused || scrollingPaused || formInputActive || modalOpen;
  const isPaused = manualPaused || isFooterPaused || isInteractionPaused || tabHidden;
  const isInGracePeriod = inView && !isPaused && graceElapsedMs < graceMs;

  // Smart reader-aware countdown ticker (respects arrival grace period + all auto-pauses)
  useEffect(() => {
    if (!inView || isPaused || triggeredRef.current) return;

    let lastTime = performance.now();
    const intervalId = window.setInterval(() => {
      const now = performance.now();
      const delta = now - lastTime;
      lastTime = now;

      if (graceElapsedMs < graceMs) {
        setGraceElapsedMs((prev) => Math.min(graceMs, prev + delta));
        return;
      }

      setElapsedMs((prev) => {
        const next = Math.min(durationMs, prev + delta);
        if (next >= durationMs && !triggeredRef.current) {
          triggeredRef.current = true;
          onContinueRef.current();
        }
        return next;
      });
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [inView, isPaused, graceElapsedMs < graceMs, graceMs, durationMs, resetKey]);

  const progress = Math.max(0, Math.min(1, elapsedMs / durationMs));
  const secondsLeft = Math.max(0, Math.ceil((durationMs - elapsedMs) / 1000));
  const graceSecondsLeft = Math.max(1, Math.ceil((graceMs - graceElapsedMs) / 1000));
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  const handleContinueNow = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    onContinueRef.current();
  };

  const handleTouchBanner = () => {
    setTouchPaused(true);
    if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    touchTimerRef.current = window.setTimeout(() => {
      setTouchPaused(false);
    }, 3500);
  };

  const getStatusHeadline = (isCompact: boolean) => {
    if (manualPaused) {
      return isCompact ? `Paused · ${targetTitle}` : `Paused · Next: ${targetTitle}`;
    }
    if (isFooterPaused) {
      return isCompact ? `Paused · ${targetTitle}` : 'Paused while browsing footer';
    }
    if (isInteractionPaused || tabHidden) {
      return isCompact ? `Paused · ${targetTitle}` : `Paused · Reading (${targetTitle})`;
    }
    if (isInGracePeriod) {
      return isCompact
        ? `Next: ${targetTitle} (${graceSecondsLeft}s)`
        : `Next · ${targetTitle} in ${secondsLeft}s`;
    }
    return isCompact
      ? `Opening ${targetTitle} in ${secondsLeft}s`
      : `Next · ${targetTitle} in ${secondsLeft}s`;
  };

  const containerInteractionProps = {
    onMouseEnter: () => setHoverPaused(true),
    onMouseLeave: () => setHoverPaused(false),
    onFocusCapture: () => setFocusPaused(true),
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
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-[stroke-dashoffset] duration-150 ease-linear"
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
              onClick={() => setManualPaused((p) => !p)}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 border border-[#FAF9F6]/40 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:border-[#D99B26] hover:text-[#EAB34B] whitespace-nowrap"
            >
              {manualPaused ? (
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
            style={{ transform: `scaleX(${progress})` }}
            className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-150 ease-linear will-change-transform"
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
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#D99B26"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-[stroke-dashoffset] duration-150 ease-linear"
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
              onClick={() => setManualPaused((p) => !p)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#FAF9F6]/40 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:border-[#D99B26] hover:text-[#EAB34B] whitespace-nowrap sm:px-5"
            >
              {manualPaused ? (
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
          style={{ transform: `scaleX(${progress})` }}
          className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-150 ease-linear will-change-transform"
        />
      </div>
    </div>
  );
}
