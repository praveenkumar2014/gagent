import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, Download, Terminal } from 'lucide-react';
import { ROSTER_TOTAL } from '../data/roster';
import { Button, Dialog } from '@/components/ui';
import { AppleIcon } from './AppleIcon';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) setTarget(null);
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onClose={onClose} labelledBy="download-title" className="max-w-[480px]" zIndexClass="z-[70]" beam>
      <div className="p-6 sm:p-8">
        <p className="mb-1 text-xs font-medium italic">
          <span className="text-brand-gradient pr-1">GUIDESOFT Desktop · v3.0</span>
        </p>
        <h2 id="download-title" className="mb-2 pr-8 text-2xl font-bold tracking-tight text-foreground">
          Bring your Agent Crew aboard.
        </h2>
        <p className="mb-6 text-sm leading-relaxed text-muted">
          Install the native client to orchestrate all {ROSTER_TOTAL} specialized AI agents privately and locally.
        </p>

        {target ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl border border-border bg-white/[0.03] p-5 text-center"
          >
            <CheckCircle2 className="mx-auto mb-2.5 h-9 w-9 text-brand-orange" />
            <h3 className="mb-1 text-base font-bold text-foreground">Installer prepared</h3>
            <p className="mb-4 text-xs leading-relaxed text-muted">
              Your <strong className="text-foreground">{target}</strong> package from guideitsol.com is ready.
            </p>
            <Button size="sm" onClick={onClose}>
              Return to crew
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setTarget('macOS (Apple Silicon M1–M4)')}
              className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl bg-brand-gradient px-4 py-3.5 text-white shadow-[0_12px_30px_-12px_rgba(255,64,40,0.8)] transition hover:brightness-110"
            >
              <div className="flex items-center gap-3 text-left">
                <AppleIcon className="h-5 w-5" />
                <div>
                  <p className="text-sm font-semibold leading-tight">macOS — Apple Silicon</p>
                  <p className="mt-0.5 text-[11px] text-white/80">M1, M2, M3 & M4 Macs · macOS 13+</p>
                </div>
              </div>
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setTarget('macOS (Intel x86_64)')}
              className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-foreground transition-colors hover:border-border-strong hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-3 text-left">
                <Cpu className="h-5 w-5 text-brand-orange" />
                <div>
                  <p className="text-sm font-semibold leading-tight">macOS — Intel Universal</p>
                  <p className="mt-0.5 text-[11px] text-muted">x86_64 Macs · Signed & notarized</p>
                </div>
              </div>
              <Download className="h-4 w-4 text-muted transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setTarget('GUIDESOFT CLI bundle')}
              className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-white/15 px-4 py-3 text-foreground transition-colors hover:border-white/30"
            >
              <div className="flex items-center gap-3 text-left">
                <Terminal className="h-4 w-4 text-brand-red" />
                <div>
                  <p className="font-mono text-xs font-bold leading-tight">brew install guidesoft/tap/crew</p>
                  <p className="mt-0.5 text-[11px] text-muted">CLI & team workspace runner</p>
                </div>
              </div>
              <Download className="h-4 w-4 text-subtle" />
            </button>
          </div>
        )}

        <p className="mt-5 text-center text-[11px] text-subtle">
          Published by{' '}
          <a
            href="https://guideitsol.com"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-foreground underline decoration-brand-orange underline-offset-2"
          >
            guideitsol.com
          </a>{' '}
          · SHA-256 verified
        </p>
      </div>
    </Dialog>
  );
}
