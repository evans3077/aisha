import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Quote, X } from 'lucide-react';
import { HERO_PORTRAIT } from '../data/biographyData';
import { copyTextToClipboard } from '../utils/clipboard';
import { ModalPortal } from './ModalPortal';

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

  const formattedShareText = quote
    ? `“${quote.text}”\n— ${quote.attribution} (${quote.context})${
        quote.sourceUrl ? `\n${quote.sourceUrl}` : ''
      }`
    : '';
  const encodedShareText = encodeURIComponent(formattedShareText);

  const handleCopy = async () => {
    if (!formattedShareText) return;
    const ok = await copyTextToClipboard(formattedShareText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <ModalPortal
      open={Boolean(quote)}
      onClose={onClose}
      zIndexClass="z-[80]"
      ariaLabel="Shareable Leadership Quote Card"
    >
      {quote && (
        <div
          className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden border border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Pinned Header */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E4E0D8] bg-[#FAF9F6] px-5 py-4 sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                Shareable Quote Card
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
                Preview &amp; Share Remarks
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close share quote modal"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
            <div className="border border-[#D99B26]/60 bg-[#5C1319] p-5 text-white sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-20 shrink-0 overflow-hidden rounded-sm border border-[#D99B26]/70 bg-[#161618]">
                    <img
                      src={HERO_PORTRAIT.src}
                      alt={HERO_PORTRAIT.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[center_18%]"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-base font-bold tracking-wide text-white">
                      {quote.attribution}
                    </p>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.12em] text-[#EAB34B]">
                      {quote.context}
                    </p>
                  </div>
                </div>
                <Quote
                  className="hidden h-7 w-7 shrink-0 text-[#EAB34B]/85 sm:block"
                  aria-hidden="true"
                />
              </div>

              <blockquote className="mt-5 font-serif text-[clamp(1.2rem,2.4vw,1.6rem)] italic leading-[1.45] text-[#FAF9F6]">
                “{quote.text}”
              </blockquote>

              <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
                <span>HON. AISHA JUMWA</span>
                <span>KILIFI COUNTY · KENYA</span>
              </div>
            </div>
          </div>

          {/* Pinned Share Footer */}
          <div className="grid shrink-0 grid-cols-1 gap-2.5 border-t border-[#E4E0D8] bg-[#F3EFEA] px-5 py-4 sm:grid-cols-3 sm:px-7">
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
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#D8D2C7] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
              <span>Share WhatsApp</span>
            </a>

            <a
              href={`https://x.com/intent/tweet?text=${encodedShareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#D8D2C7] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319] whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
              <span>Share to X</span>
            </a>
          </div>
        </div>
      )}
    </ModalPortal>
  );
}
