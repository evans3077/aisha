import { RefObject } from 'react';
import { ArrowRight } from 'lucide-react';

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

/**
 * Calm editorial continuation block for navigating sequentially through
 * chapters, work records, and press briefs without disruptive auto-advance timers.
 */
export function NextStepCountdown({
  eyebrow = 'Up Next',
  targetTitle,
  onContinue,
  variant = 'banner',
}: NextStepCountdownProps) {
  if (variant === 'compact') {
    return (
      <div className="border border-[#D99B26]/50 border-t-[3px] border-t-[#D99B26] bg-[#5C1319] p-4 text-white sm:p-5">
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EAB34B]">
              {eyebrow}
            </p>
            <p className="mt-0.5 line-clamp-2 font-serif text-base font-bold leading-snug text-white">
              {targetTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 bg-[#D99B26] px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#161618] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
          >
            <span>Open Next</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="border-y border-[#D99B26]/40 bg-[#5C1319] text-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
              {eyebrow}
            </p>
            <p className="mt-0.5 font-serif text-lg font-bold leading-snug text-white sm:text-xl">
              {targetTitle}
            </p>
            <p className="mt-1 text-xs text-[#FAF9F6]/75">
              Continue to the next section at your own pace.
            </p>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 bg-[#D99B26] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#161618] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
