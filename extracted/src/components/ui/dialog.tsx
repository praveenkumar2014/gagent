import * as React from 'react';
import { useEffect } from 'react';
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

/** Animated modal shell: dim backdrop, brand top bar, close button, Esc to close. */
export function Dialog({
  open,
  onClose,
  children,
  className,
  labelledBy,
  zIndexClass = 'z-[60]',
  beam = false,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'relative z-10 w-full max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-border bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]',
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
