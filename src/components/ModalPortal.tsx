import { ReactNode, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface ModalPortalProps {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  align?: 'center' | 'right';
  zIndexClass?: string;
  children: ReactNode;
}

let activeModalCount = 0;
let previousBodyOverflow = '';
const escapeHandlers: Array<() => void> = [];

function handleGlobalKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && escapeHandlers.length > 0) {
    const topHandler = escapeHandlers[escapeHandlers.length - 1];
    topHandler();
  }
}

export function ModalPortal({
  open,
  onClose,
  ariaLabel,
  align = 'center',
  zIndexClass = 'z-[70]',
  children,
}: ModalPortalProps) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    if (activeModalCount === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleGlobalKeyDown);
    }
    activeModalCount += 1;

    const handler = () => onCloseRef.current();
    escapeHandlers.push(handler);

    return () => {
      const idx = escapeHandlers.lastIndexOf(handler);
      if (idx !== -1) {
        escapeHandlers.splice(idx, 1);
      }

      activeModalCount = Math.max(0, activeModalCount - 1);
      if (activeModalCount === 0) {
        document.body.style.overflow = previousBodyOverflow;
        window.removeEventListener('keydown', handleGlobalKeyDown);
      }
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  const layoutClasses =
    align === 'right'
      ? 'flex justify-end bg-[#161618]/65 backdrop-blur-[2px]'
      : 'flex items-center justify-center bg-[#161618]/70 p-3 sm:p-5 backdrop-blur-[2px]';

  return createPortal(
    <div
      className={`fixed inset-0 ${zIndexClass} ${layoutClasses}`}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={onClose}
    >
      {children}
    </div>,
    document.body
  );
}
