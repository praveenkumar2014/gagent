import { ArrowUpRight } from 'lucide-react';
import { ROSTER_TOTAL } from '../data/roster';
import { Container } from '@/components/ui';
import { GuidesoftLogo } from './GuidesoftLogo';

interface FooterProps {
  onDownloadClick: () => void;
  onViewAll: () => void;
}

const linkClass = 'cursor-pointer transition-colors hover:text-brand-orange';

export function Footer({ onDownloadClick, onViewAll }: FooterProps) {
  return (
    <footer className="relative w-full border-t border-border bg-surface/40">
      <div aria-hidden="true" className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-orange/60 to-transparent" />
      <Container className="grid grid-cols-1 items-end gap-10 py-12 md:grid-cols-12 md:py-14">
        <div className="md:col-span-6">
          <a
            href="https://guideitsol.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GUIDESOFT — guideitsol.com"
            className="inline-block rounded-md text-white outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <GuidesoftLogo showTagline className="h-14 w-auto sm:h-16" />
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Professional AI agents, built and trained by GUIDESOFT — an IT solutions and training centre.{' '}
            {ROSTER_TOTAL} specialists, one calm crew.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-5 md:col-span-6 md:items-end">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-foreground/90">
            <li>
              <a href="#roster" className={linkClass}>
                Agent roster
              </a>
            </li>
            <li>
              <button type="button" onClick={onViewAll} className={linkClass}>
                View all agents
              </button>
            </li>
            <li>
              <button type="button" onClick={onDownloadClick} className={linkClass}>
                Download
              </button>
            </li>
            <li>
              <a href="https://guideitsol.com" target="_blank" rel="noreferrer" className={`${linkClass} inline-flex items-center gap-1`}>
                guideitsol.com <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <p className="text-xs text-subtle">© {new Date().getFullYear()} GUIDESOFT · IT Solutions and Training Center</p>
        </nav>
      </Container>
      <div aria-hidden="true" className="h-1 w-full bg-brand-gradient" />
    </footer>
  );
}
