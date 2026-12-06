import { X } from 'lucide-react';
import { ModalPortal } from './ModalPortal';
import { RepositoryExplorer } from './RepositoryExplorer';

interface RepositoryModalProps {
  open: boolean;
  onClose: () => void;
}

export function RepositoryModal({ open, onClose }: RepositoryModalProps) {
  return (
    <ModalPortal
      open={open}
      onClose={onClose}
      ariaLabel="Biographical Research and Dossier Explorer"
    >
      <div
        className="flex max-h-[90dvh] w-full max-w-[1200px] flex-col overflow-hidden border border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E4E0D8] bg-[#FAF9F6] px-5 py-3 sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C1319]">
            Archive &amp; Research Repository
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Dossier Explorer"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#E4E0D8] bg-white px-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
          >
            <span>Close</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <RepositoryExplorer />
        </div>
      </div>
    </ModalPortal>
  );
}
