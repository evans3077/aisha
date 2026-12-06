import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Quote, X } from 'lucide-react';
import { HERO_PORTRAIT } from '../data/biographyData';
import { copyTextToClipboard } from '../utils/clipboard';

export interface ShareableQuote {
  text: string;
  attribution: string;
  context: string;
  sourceUrl?: string;
}

interface ShareQuoteModalProps {
  quote: ShareableQuote | null;
  onClose: () => void;
}

export function ShareQuoteModal({ quote, onClose }: ShareQuoteModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [quote]);

  useEffect(() => {
    if (!quote) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quote, onClose]);

  if (!quote) return null;

  const formattedShareText = `“${quote.text}”\n— ${quote.attribution} (${quote.context})${
    quote.sourceUrl ? `\n${quote.sourceUrl}` : ''
  }`;
  const encodedShareText = encodeURIComponent(formattedShareText);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(formattedShareText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161618]/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shareable Leadership Quote Card"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto border border-[#E4E0D8] bg-[#FAF9F6] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              1-Click Shareable Quote Card
            </p>
            <h3 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
              Preview &amp; Share Remarks
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share quote modal"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Branded Burgundy & Gold Visual Quote Card Preview */}
        <div className="mt-6 border border-[#D99B26]/60 bg-[#5C1319] p-6 text-white sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-sm border border-[#D99B26]/70 bg-[#161618]">
                <img
                  src={HERO_PORTRAIT.src}
                  alt={HERO_PORTRAIT.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="font-serif text-base font-bold tracking-wide text-white">
                  {quote.attribution}
                </p>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.12em] text-[#D99B26]">
                  {quote.context}
                </p>
              </div>
            </div>
            <Quote className="hidden h-7 w-7 shrink-0 text-[#D99B26]/80 sm:block" aria-hidden="true" />
          </div>

          <blockquote className="mt-6 font-serif text-[clamp(1.25rem,2.4vw,1.65rem)] italic leading-[1.45] text-[#FAF9F6]">
            “{quote.text}”
          </blockquote>

          <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D99B26]">
            <span>HON. AISHA JUMWA</span>
            <span>KILIFI COUNTY · KENYA</span>
          </div>
        </div>

        {/* 1-Click Share Actions */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#161618] whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                <span>Copied Text</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                <span>Copy Text</span>
              </>
            )}
          </button>

          <a
            href={`https://wa.me/?text=${encodedShareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#E4E0D8] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
            <span>Share WhatsApp</span>
          </a>

          <a
            href={`https://x.com/intent/tweet?text=${encodedShareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#E4E0D8] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319] whitespace-nowrap"
          >
            <ExternalLink className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
            <span>Share to X</span>
          </a>
        </div>
      </div>
    </div>
  );
}
