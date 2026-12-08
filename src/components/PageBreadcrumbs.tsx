import { ArrowUp, ChevronRight } from 'lucide-react';
import { MouseEvent, useEffect, useMemo, useState } from 'react';
import { PAGE_TO_PATH } from '../config/platformConfig';
import { PageId, WorkPillarFilter } from '../data/biographyData';

export interface BreadcrumbSubNavItem {
  id: string;
  label: string;
  sectionId?: string;
  href?: string;
  isActive?: boolean;
  onSelect?: () => void;
}

interface HeroBreadcrumbTrailProps {
  pageLabel: string;
  pageId: Exclude<PageId, 'home'>;
  subCategoryLabel?: string;
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
  onResetSubCategory?: () => void;
  tone?: 'dark' | 'light';
}

export function HeroBreadcrumbTrail({
  pageLabel,
  pageId,
  subCategoryLabel,
  onNavigate,
  onResetSubCategory,
  tone = 'light',
}: HeroBreadcrumbTrailProps) {
  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate('home');
  };

  const handlePageClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (onResetSubCategory) {
      onResetSubCategory();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const baseLinkClass =
    tone === 'dark'
      ? 'inline-flex min-h-[44px] items-center transition-colors hover:text-[#EAB34B] hover:underline'
      : 'inline-flex min-h-[44px] items-center transition-colors hover:text-[#5C1319] hover:underline';

  const chevronClass =
    tone === 'dark' ? 'h-3.5 w-3.5 shrink-0 text-[#D99B26]' : 'h-3.5 w-3.5 shrink-0 text-[#9A6B12]';

  const activeTextClass =
    tone === 'dark' ? 'font-semibold text-[#EAB34B]' : 'font-semibold text-[#5C1319]';

  const containerTextClass =
    tone === 'dark' ? 'text-[#FAF9F6]/80' : 'text-[#3F3F46]';

  return (
    <nav aria-label="Breadcrumb" className={`text-xs font-medium ${containerTextClass}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <li className="inline-flex items-center">
          <a href={PAGE_TO_PATH.home} onClick={handleHomeClick} className={baseLinkClass}>
            Home
          </a>
        </li>

        <li aria-hidden="true" className="inline-flex items-center">
          <ChevronRight className={chevronClass} />
        </li>

        <li className="inline-flex items-center">
          {subCategoryLabel ? (
            <a href={PAGE_TO_PATH[pageId]} onClick={handlePageClick} className={baseLinkClass}>
              {pageLabel}
            </a>
          ) : (
            <span aria-current="page" className={activeTextClass}>
              {pageLabel}
            </span>
          )}
        </li>

        {subCategoryLabel && (
          <>
            <li aria-hidden="true" className="inline-flex items-center">
              <ChevronRight className={chevronClass} />
            </li>
            <li className="inline-flex min-w-0 items-center">
              <span aria-current="page" className={`truncate max-w-[260px] sm:max-w-none ${activeTextClass}`}>
                {subCategoryLabel}
              </span>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}

interface StickySubNavBreadcrumbsProps {
  pageLabel: string;
  pageId: Exclude<PageId, 'home'>;
  items: BreadcrumbSubNavItem[];
  activeSubCategoryLabel?: string;
  onNavigateHome: () => void;
}

export function StickySubNavBreadcrumbs({
  pageLabel,
  pageId,
  items,
  activeSubCategoryLabel,
  onNavigateHome,
}: StickySubNavBreadcrumbsProps) {
  const observableIds = useMemo(
    () => items.map((item) => item.sectionId).filter((id): id is string => Boolean(id)),
    [items]
  );

  const [observedSectionId, setObservedSectionId] = useState<string | null>(
    observableIds[0] ?? null
  );

  useEffect(() => {
    if (observableIds.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = observableIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio + 0.01 : 0
          );
        }

        let bestId: string | null = null;
        let bestScore = 0;

        for (const id of observableIds) {
          const score = visibleRatios.get(id) ?? 0;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }

        if (bestId) {
          setObservedSectionId((prev) => (prev === bestId ? prev : bestId));
        }
      },
      {
        rootMargin: '-22% 0px -60% 0px',
        threshold: [0, 0.15, 0.4, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [observableIds]);

  const hasExplicitActiveItem = items.some((item) => item.isActive);

  const currentTrailItem =
    items.find((item) => item.isActive) ??
    items.find((item) => item.sectionId && item.sectionId === observedSectionId) ??
    items[0];

  const displayTrailSection = activeSubCategoryLabel ?? currentTrailItem?.label;

  const handleAnchorActivate = (
    e: MouseEvent<HTMLAnchorElement>,
    item: BreadcrumbSubNavItem
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (item.onSelect) {
      item.onSelect();
      return;
    }
    if (item.sectionId) {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div
      style={{ top: 'var(--subnav-top, 61px)' }}
      className="sticky z-30 border-b border-[#E4E0D8] bg-[#FAF9F6]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Desktop Breadcrumb Hierarchy Trail */}
        <nav
          aria-label="Section breadcrumb position"
          className="hidden shrink-0 items-center gap-1.5 text-xs text-[#3F3F46] lg:flex"
        >
          <a
            href={PAGE_TO_PATH.home}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex min-h-[44px] items-center font-medium hover:text-[#5C1319] hover:underline"
          >
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#9A6B12]" aria-hidden="true" />
          <a
            href={PAGE_TO_PATH[pageId]}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex min-h-[44px] items-center font-medium hover:text-[#5C1319] hover:underline"
          >
            {pageLabel}
          </a>
          {displayTrailSection && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-[#9A6B12]" aria-hidden="true" />
              <span className="max-w-[200px] truncate font-semibold text-[#5C1319]">
                {displayTrailSection}
              </span>
            </>
          )}
        </nav>

        {/* Scrollable Sub-Category & Section Quick-Jump Bar */}
        <nav
          aria-label="In-page section and sub-category navigation"
          className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto no-scrollbar sm:gap-5 lg:justify-end"
        >
          {items.map((item) => {
            const isActive = hasExplicitActiveItem
              ? Boolean(item.isActive)
              : Boolean(item.sectionId && item.sectionId === observedSectionId);

            const resolvedHref =
              item.href ??
              (item.sectionId
                ? `${PAGE_TO_PATH[pageId]}#${item.sectionId}`
                : item.id.startsWith('chapter-')
                ? `${PAGE_TO_PATH.biography}?chapter=${item.id}`
                : `${PAGE_TO_PATH[pageId]}#${item.id}`);

            return (
              <a
                key={item.id}
                href={resolvedHref}
                onClick={(e) => handleAnchorActivate(e, item)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.11em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] sm:text-xs ${
                  isActive
                    ? 'text-[#5C1319]'
                    : 'text-[#3F3F46] hover:text-[#1A1A1A]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Quick Top Jump */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={`Jump to top of ${pageLabel}`}
          className="hidden min-h-[44px] shrink-0 items-center gap-1 border-l border-[#E4E0D8] pl-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:text-[#1A1A1A] sm:inline-flex"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
