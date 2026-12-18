import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, Download, Terminal } from 'lucide-react';
import { ROSTER_TOTAL } from '../data/roster';
import { DOWNLOAD_TARGETS, isPublished, type DownloadTarget } from '@/config/downloads';
import { Button, Dialog } from '@/components/ui';
import { AppleIcon } from './AppleIcon';

const ICONS = { 'mac-arm': AppleIcon, 'mac-intel': Cpu, cli: Terminal } as const;
const ANY_PUBLISHED = DOWNLOAD_TARGETS.some(isPublished);

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
  const [target, setTarget] = useState<DownloadTarget | null>(null);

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
              Your <strong className="text-foreground">{target.title}</strong> package is ready to download.
            </p>
            <a
              href={target.url}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <Download className="h-4 w-4" /> Start download
            </a>
            <div className="mt-3">
              <Button size="sm" variant="ghost" onClick={onClose}>
                Return to crew
              </Button>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {DOWNLOAD_TARGETS.map((item, index) => {
              const Icon = ICONS[item.id as keyof typeof ICONS] ?? Download;
              const published = isPublished(item);
              const primary = index === 0;

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!published}
                  aria-describedby={published ? undefined : 'download-unpublished'}
                  onClick={() => setTarget(item)}
                  className={
                    primary
                      ? 'group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl bg-brand-gradient px-4 py-3.5 text-white shadow-[0_12px_30px_-12px_rgba(255,64,40,0.8)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:brightness-100'
                      : 'group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-foreground transition-colors hover:border-border-strong hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border disabled:hover:bg-white/[0.03]'
                  }
                >
                  <div className="flex items-center gap-3 text-left">
                    <Icon className={primary ? 'h-5 w-5' : 'h-4 w-4 text-brand-orange'} />
                    <div>
                      <p className={primary ? 'text-sm font-semibold leading-tight' : 'text-sm font-semibold leading-tight'}>
                        {item.title}
                      </p>
                      <p className={primary ? 'mt-0.5 text-[11px] text-white/80' : 'mt-0.5 text-[11px] text-muted'}>
                        {item.detail}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">
                    {published ? 'Download' : 'Soon'}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {!ANY_PUBLISHED && (
          <p id="download-unpublished" className="mt-4 text-center text-[11px] leading-relaxed text-subtle">
            Builds are not published yet, so the installers are disabled. Nothing is downloaded.
          </p>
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
