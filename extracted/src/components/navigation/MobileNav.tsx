import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, LayoutGrid, Search, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { DEPARTMENTS, DEPT_COUNTS, ROSTER_TOTAL } from '@/data/roster';
import {
  COMPANY_URL,
  SOLUTIONS_BY_GOAL,
  SOLUTIONS_BY_TEAM,
  TRAINING_TRACKS,
  type NavAction,
} from '@/data/navigation';
import { Button, MenuItem } from '@/components/ui';
import { GuidesoftLogo } from '@/components/GuidesoftLogo';
import { AppleIcon } from '@/components/AppleIcon';

type SectionId = 'agents' | 'solutions' | 'training';

interface NavSectionProps {
  id: SectionId;
  label: string;
  open: boolean;
  onToggle: (id: SectionId) => void;
  children: React.ReactNode;
}

function NavSection({ id, label, open, onToggle, children }: NavSectionProps) {
  return (
    <div className="border-b border-border">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => onToggle(id)}
        className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-base font-semibold text-foreground"
      >
        {label}
        <ChevronDown className={cn('h-4 w-4 text-muted transition-transform duration-200', open && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (action: NavAction) => void;
  onSearch: () => void;
  onDownload: () => void;
}

const groupLabel = 'px-2.5 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-subtle';

export function MobileNav({ open, onClose, onNavigate, onSearch, onDownload }: MobileNavProps) {
  const [section, setSection] = useState<SectionId | null>('agents');
  const toggle = (id: SectionId) => setSection((s) => (s === id ? null : id));

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const go = (action: NavAction) => {
    onClose();
    onNavigate(action);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
          <motion.aside
            key="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-background lg:hidden"
          >
            <div className="h-1 w-full bg-brand-gradient" />
            <div className="flex items-center justify-between px-5 py-4">
              <GuidesoftLogo className="h-[22px] w-auto text-white" />
              <Button variant="outline" size="icon-sm" aria-label="Close menu" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSearch();
                }}
                className="mb-2 flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-full border border-border bg-white/[0.03] px-4 text-sm text-muted"
              >
                <Search className="h-4 w-4" /> Search {ROSTER_TOTAL} agents…
              </button>

              <NavSection id="agents" label="Agents" open={section === 'agents'} onToggle={toggle}>
                <MenuItem
                  icon={LayoutGrid}
                  label="All departments"
                  meta={ROSTER_TOTAL}
                  onClick={() => go({ type: 'directory' })}
                  className="items-center py-1.5"
                />
                {DEPARTMENTS.map((dept) => (
                  <MenuItem
                    key={dept.id}
                    icon={dept.icon}
                    label={dept.name}
                    meta={DEPT_COUNTS[dept.id] ?? 0}
                    onClick={() => go({ type: 'directory', department: dept.id })}
                    className="items-center py-1.5"
                  />
                ))}
              </NavSection>

              <NavSection id="solutions" label="Solutions" open={section === 'solutions'} onToggle={toggle}>
                <p className={groupLabel}>By team</p>
                {SOLUTIONS_BY_TEAM.map((item) => (
                  <MenuItem key={item.label} icon={item.icon} label={item.label} description={item.description} onClick={() => go(item.action)} />
                ))}
                <p className={cn(groupLabel, 'pt-3')}>By goal</p>
                {SOLUTIONS_BY_GOAL.map((item) => (
                  <MenuItem key={item.label} icon={item.icon} label={item.label} description={item.description} onClick={() => go(item.action)} />
                ))}
              </NavSection>

              <NavSection id="training" label="Training" open={section === 'training'} onToggle={toggle}>
                {TRAINING_TRACKS.map((item) => (
                  <MenuItem key={item.label} icon={item.icon} label={item.label} description={item.description} onClick={() => go(item.action)} />
                ))}
              </NavSection>

              <a
                href={COMPANY_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border-b border-border py-4 text-base font-semibold text-foreground"
              >
                Company <ArrowUpRight className="h-4 w-4 text-muted" />
              </a>
            </div>

            <div className="border-t border-border p-5">
              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  onClose();
                  onDownload();
                }}
              >
                <AppleIcon className="-mt-px h-4 w-4" /> Download GUIDESOFT
              </Button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
