import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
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

/**
 * Radix-powered modal shell: focus trap, scroll lock, Escape handling, focus
 * restore and ARIA wiring come from @radix-ui/react-dialog.
 */
export function Dialog({
  open,
  onClose,
  children,
  className,
  labelledBy,
  zIndexClass = 'z-[60]',
  beam = false,
}: DialogProps) {
  // Radix locks scroll in browsers; this keeps the guarantee in jsdom too.
  React.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            'fixed inset-0 bg-black/70 backdrop-blur-sm data-[state=open]:animate-[gs-fade-in_200ms_ease-out]',
            zIndexClass
          )}
        />
        <DialogPrimitive.Content
          aria-modal="true"
          aria-labelledby={labelledBy}
          aria-describedby={undefined}
          className={cn(
            'fixed inset-0 flex items-center justify-center p-4 outline-none sm:p-6',
            zIndexClass
          )}
        >
          <div
            className={cn(
              'relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto rounded-2xl border border-border bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] data-[state=open]:animate-[gs-dialog-in_260ms_cubic-bezier(0.22,1,0.36,1)]',
              className
            )}
            data-state="open"
          >
            <div className="h-1 w-full bg-brand-gradient" aria-hidden="true" />
            <DialogPrimitive.Close
              aria-label="Close dialog"
              className="absolute right-4 top-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-strong text-foreground transition-colors hover:bg-white hover:text-black"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
            {children}
            {beam && <BorderBeam size={140} duration={9} />}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
