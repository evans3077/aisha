import { useEffect } from 'react';
import { X } from 'lucide-react';
import { RepositoryExplorer } from './RepositoryExplorer';

interface RepositoryModalProps {
  open: boolean;
  onClose: () => void;
}

export function RepositoryModal({ open, onClose }: RepositoryModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161618]/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Biographical Research and Dossier Explorer"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-[1200px] overflow-y-auto rounded-[20px] border border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E4E0D8] bg-[#FAF9F6]/95 px-5 py-3 backdrop-blur-sm sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
            Archive &amp; Research Repository
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Dossier Explorer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#7A1C24] hover:text-[#7A1C24]"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <RepositoryExplorer />
      </div>
    </div>
  );
}
