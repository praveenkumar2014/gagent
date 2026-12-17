import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { BorderBeam } from '@/components/magicui/border-beam';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  labelledBy?: string;
  /** Stacking layer, e.g. 'z-[60]' */
  zIndexClass?: string;
  /** Animated red→orange beam around the border */
  beam?: boolean;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Stack of open dialogs: only the top one reacts to Escape and owns the scroll lock. */
const dialogStack: symbol[] = [];

/** Animated modal shell: dim backdrop, brand top bar, close button, Esc to close.
 *  Traps focus, restores it to the trigger on close, and locks background scroll. */
export function Dialog({
  open,
  onClose,
  children,
  className,
  labelledBy,
  zIndexClass = 'z-[60]',
  beam = false,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(Symbol('dialog'));

  useEffect(() => {
    if (!open) return;
    const id = idRef.current;
    const panel = panelRef.current;
    const restoreTo = document.activeElement as HTMLElement | null;

    dialogStack.push(id);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (node) => node.offsetParent !== null || node === document.activeElement
      );

    (focusables()[0] ?? panel)?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (dialogStack[dialogStack.length - 1] !== id) return;

      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;

      const nodes = focusables();
      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      const index = dialogStack.lastIndexOf(id);
      if (index !== -1) dialogStack.splice(index, 1);
      if (dialogStack.length === 0) document.body.style.overflow = previousOverflow;
      restoreTo?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className={cn('fixed inset-0 flex items-center justify-center p-4 sm:p-6', zIndexClass)}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'relative z-10 w-full max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-border bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] outline-none',
              className
            )}
          >
            <div className="h-1 w-full bg-brand-gradient" aria-hidden="true" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-4 top-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-strong text-foreground transition-colors hover:bg-white hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
            {children}
            {beam && <BorderBeam size={140} duration={9} />}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
